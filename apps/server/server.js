"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const PUBLIC_DIR = path.join(__dirname, "..", "web");
const ROOM_LIMIT = 3;
const MAX_MESSAGE_BYTES = 64 * 1024;
const WS_MAGIC = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

const CONTENT_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".apk": "application/vnd.android.package-archive",
};

function secureEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function cleanText(value, maxLength = 16) {
  return String(value || "")
    .replace(/[\u0000-\u001f<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

function makeRoomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  do {
    code = Array.from({ length: 5 }, () =>
      alphabet.charAt(crypto.randomInt(0, alphabet.length)),
    ).join("");
  } while (globalRooms.has(code));
  return code;
}

const globalRooms = new Map();

function encodeFrame(payload, opcode = 0x1) {
  const body = Buffer.isBuffer(payload) ? payload : Buffer.from(payload);
  let header;

  if (body.length < 126) {
    header = Buffer.from([0x80 | opcode, body.length]);
  } else if (body.length < 65536) {
    header = Buffer.alloc(4);
    header[0] = 0x80 | opcode;
    header[1] = 126;
    header.writeUInt16BE(body.length, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x80 | opcode;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(body.length), 2);
  }

  return Buffer.concat([header, body]);
}

function send(client, message) {
  if (!client || client.closed || !client.socket.writable) return;
  const payload = typeof message === "string" ? message : JSON.stringify(message);
  client.socket.write(encodeFrame(payload));
}

function sendError(client, code, message) {
  send(client, { type: "error", code, message });
}

function roomSnapshot(room) {
  return {
    type: "room_update",
    code: room.code,
    hostId: room.hostId,
    status: room.status,
    level: room.level,
    startedAt: room.startedAt,
    players: Array.from(room.players.values()).map((player) => ({
      id: player.id,
      name: player.name,
      character: player.character,
      ready: player.ready,
      connected: player.connected,
      finished: player.finished,
      finishPosition: player.finishPosition,
      finishTime: player.finishTime,
      isHost: player.id === room.hostId,
    })),
  };
}

function broadcast(room, message, excludeId = null) {
  const payload = typeof message === "string" ? message : JSON.stringify(message);
  Array.from(room.players.values()).forEach((player) => {
    if (player.id !== excludeId && player.client) {
      send(player.client, payload);
    }
  });
}

function broadcastRoom(room) {
  broadcast(room, roomSnapshot(room));
}

function leaveRoom(client, notify = true) {
  if (!client.roomCode) return;
  const room = globalRooms.get(client.roomCode);
  client.roomCode = null;
  if (!room) return;

  room.players.delete(client.id);
  if (room.players.size === 0) {
    globalRooms.delete(room.code);
    return;
  }

  if (room.hostId === client.id) {
    room.hostId = room.players.keys().next().value;
  }

  if (notify) {
    broadcastRoom(room);
    broadcast(room, {
      type: "system",
      message: `${client.name || "一位玩家"} 离开了派对`,
    });
  }
}

function publicPlayer(client, character = "mochi") {
  return {
    client,
    id: client.id,
    name: client.name,
    character,
    ready: false,
    connected: true,
    finished: false,
    finishPosition: null,
    finishTime: null,
  };
}

function handleMessage(client, message) {
  if (!message || typeof message !== "object" || !message.type) return;

  if (message.type === "create") {
    leaveRoom(client);
    const code = makeRoomCode();
    const character = cleanText(message.character, 20) || "mochi";
    client.name = cleanText(message.name, 12) || "毛球队长";
    const room = {
      code,
      hostId: client.id,
      status: "lobby",
      level: Math.max(0, Math.min(4, Number(message.level) || 0)),
      startedAt: null,
      finishCounter: 0,
      players: new Map(),
    };
    const player = publicPlayer(client, character);
    room.players.set(client.id, player);
    globalRooms.set(code, room);
    client.roomCode = code;
    send(client, { type: "joined", roomCode: code, id: client.id, name: client.name });
    broadcastRoom(room);
    return;
  }

  if (message.type === "join") {
    const code = cleanText(message.code, 5).toUpperCase();
    const room = globalRooms.get(code);
    if (!room) {
      sendError(client, "ROOM_NOT_FOUND", "没有找到这个派对房间");
      return;
    }
    if (room.status !== "lobby") {
      sendError(client, "ROOM_STARTED", "这场派对已经出发啦");
      return;
    }
    if (room.players.size >= ROOM_LIMIT) {
      sendError(client, "ROOM_FULL", "房间已满，最多三位毛球");
      return;
    }

    leaveRoom(client);
    client.roomCode = code;
    client.name = cleanText(message.name, 12) || "毛球队员";
    const player = publicPlayer(
      client,
      cleanText(message.character, 20) || "mochi",
    );
    room.players.set(client.id, player);
    send(client, { type: "joined", roomCode: code, id: client.id, name: client.name });
    broadcastRoom(room);
    return;
  }

  const room = client.roomCode ? globalRooms.get(client.roomCode) : null;
  if (!room) {
    sendError(client, "NOT_IN_ROOM", "请先创建或加入一个派对房间");
    return;
  }
  const player = room.players.get(client.id);
  if (!player) return;

  if (message.type === "ready") {
    if (room.status !== "lobby") return;
    player.ready = Boolean(message.ready);
    if (message.character) {
      player.character = cleanText(message.character, 20) || player.character;
    }
    broadcastRoom(room);
    return;
  }

  if (message.type === "start") {
    if (room.hostId !== client.id) {
      sendError(client, "HOST_ONLY", "只有房主可以开始派对");
      return;
    }
    const players = Array.from(room.players.values());
    if (!players.length || players.some((entry) => !entry.ready)) {
      sendError(client, "NOT_READY", "等所有毛球都准备好再出发");
      return;
    }
    room.status = "playing";
    room.startedAt = Date.now() + 2400;
    room.finishCounter = 0;
    room.players.forEach((entry) => {
      entry.finished = false;
      entry.finishPosition = null;
      entry.finishTime = null;
    });
    broadcast(room, {
      type: "room_start",
      startedAt: room.startedAt,
      level: room.level,
      players: roomSnapshot(room).players,
    });
    broadcastRoom(room);
    return;
  }

  if (message.type === "state") {
    if (room.status !== "playing" || player.finished) return;
    const state = message.state || {};
    const number = (value, min, max, fallback = 0) => {
      const parsed = Number(value);
      return Number.isFinite(parsed)
        ? Math.max(min, Math.min(max, parsed))
        : fallback;
    };
    broadcast(
      room,
      {
        type: "player_state",
        state: {
          id: client.id,
          x: number(state.x, 0, 5000),
          y: number(state.y, 0, 900),
          vx: number(state.vx, -1200, 1200),
          vy: number(state.vy, -1800, 1800),
          facing: state.facing === -1 ? -1 : 1,
          crouching: Boolean(state.crouching),
          doubleJumping: Boolean(state.doubleJumping),
          character: cleanText(state.character, 20) || player.character,
          hearts: Math.max(0, Math.min(3, Number(state.hearts) || 0)),
          progress: number(state.progress, 0, 1, 0),
        },
      },
      client.id,
    );
    return;
  }

  if (message.type === "finish") {
    if (room.status !== "playing" || player.finished) return;
    player.finished = true;
    player.finishPosition = ++room.finishCounter;
    player.finishTime = Math.max(0, Date.now() - room.startedAt);
    broadcast(room, {
      type: "player_finished",
      id: client.id,
      name: player.name,
      position: player.finishPosition,
      time: player.finishTime,
    });
    broadcastRoom(room);
    const players = Array.from(room.players.values());
    if (players.every((entry) => entry.finished)) {
      room.status = "finished";
      broadcastRoom(room);
    }
    return;
  }

  if (message.type === "restart") {
    if (room.hostId !== client.id) {
      sendError(client, "HOST_ONLY", "只有房主可以重新集合");
      return;
    }
    room.status = "lobby";
    room.startedAt = null;
    room.finishCounter = 0;
    room.players.forEach((entry) => {
      entry.ready = false;
      entry.finished = false;
      entry.finishPosition = null;
      entry.finishTime = null;
    });
    broadcast(room, { type: "room_reset" });
    broadcastRoom(room);
    return;
  }

  if (message.type === "leave") {
    leaveRoom(client);
  }
}

function consumeFrames(client, chunk) {
  client.buffer = Buffer.concat([client.buffer, chunk]);
  if (client.buffer.length > MAX_MESSAGE_BYTES * 2) {
    client.socket.destroy();
    return;
  }

  while (client.buffer.length >= 2) {
    const first = client.buffer[0];
    const second = client.buffer[1];
    const fin = Boolean(first & 0x80);
    const opcode = first & 0x0f;
    const masked = Boolean(second & 0x80);
    let payloadLength = second & 0x7f;
    let offset = 2;

    if (!masked) {
      client.socket.destroy();
      return;
    }

    if (payloadLength === 126) {
      if (client.buffer.length < 4) return;
      payloadLength = client.buffer.readUInt16BE(2);
      offset = 4;
    } else if (payloadLength === 127) {
      if (client.buffer.length < 10) return;
      const length64 = client.buffer.readBigUInt64BE(2);
      if (length64 > BigInt(MAX_MESSAGE_BYTES)) {
        client.socket.destroy();
        return;
      }
      payloadLength = Number(length64);
      offset = 10;
    }

    if (payloadLength > MAX_MESSAGE_BYTES) {
      client.socket.destroy();
      return;
    }
    if (client.buffer.length < offset + 4 + payloadLength) return;

    const mask = client.buffer.subarray(offset, offset + 4);
    offset += 4;
    const payload = Buffer.from(
      client.buffer.subarray(offset, offset + payloadLength),
    );
    for (let index = 0; index < payload.length; index += 1) {
      payload[index] ^= mask[index % 4];
    }
    client.buffer = client.buffer.subarray(offset + payloadLength);

    if (opcode === 0x8) {
      client.closed = true;
      client.socket.end(encodeFrame(Buffer.alloc(0), 0x8));
      leaveRoom(client);
      return;
    }
    if (opcode === 0x9) {
      client.socket.write(encodeFrame(payload, 0xa));
      continue;
    }
    if (opcode === 0xa || !fin) continue;
    if (opcode !== 0x1) continue;

    try {
      const parsed = JSON.parse(payload.toString("utf8"));
      handleMessage(client, parsed);
    } catch {
      sendError(client, "BAD_MESSAGE", "消息格式不正确");
    }
  }
}

function serveStatic(request, response) {
  const requestUrl = new URL(request.url, "http://localhost");
  if (requestUrl.pathname === "/health") {
    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    response.end(
      JSON.stringify({
        ok: true,
        rooms: globalRooms.size,
        players: Array.from(globalRooms.values()).reduce(
          (sum, room) => sum + room.players.size,
          0,
        ),
      }),
    );
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(requestUrl.pathname);
  } catch {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }
  if (pathname === "/") pathname = "/index.html";
  const filePath = path.resolve(PUBLIC_DIR, `.${pathname}`);
  if (!filePath.startsWith(`${PUBLIC_DIR}${path.sep}`)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.stat(filePath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }

    const extension = path.extname(filePath);
    const noCache =
      [".html", ".js", ".css"].includes(extension) ||
      path.basename(filePath) === "sw.js";
    const headers = {
      "Content-Type": CONTENT_TYPES[extension] || "application/octet-stream",
      "Cache-Control": noCache
        ? "no-cache"
        : "public, max-age=3600, must-revalidate",
      "Content-Security-Policy":
        "default-src 'self'; connect-src 'self' ws: wss:; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self';",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "SAMEORIGIN",
    };
    if (extension === ".apk") {
      headers["Content-Disposition"] =
        'attachment; filename="FluffParty-Android.apk"';
    }
    response.writeHead(200, headers);
    const stream = fs.createReadStream(filePath);
    stream.on("error", () => response.end());
    stream.pipe(response);
  });
}

function handleUpgrade(request, socket) {
  const key = request.headers["sec-websocket-key"];
  const upgrade = String(request.headers.upgrade || "").toLowerCase();
  if (upgrade !== "websocket" || !key || !secureEqual(request.headers["sec-websocket-version"], "13")) {
    socket.end("HTTP/1.1 400 Bad Request\r\n\r\n");
    return;
  }

  const accept = crypto
    .createHash("sha1")
    .update(`${key}${WS_MAGIC}`)
    .digest("base64");
  socket.write(
    [
      "HTTP/1.1 101 Switching Protocols",
      "Upgrade: websocket",
      "Connection: Upgrade",
      `Sec-WebSocket-Accept: ${accept}`,
      "\r\n",
    ].join("\r\n"),
  );
  socket.setNoDelay(true);

  const client = {
    id: crypto.randomUUID(),
    name: "",
    socket,
    buffer: Buffer.alloc(0),
    roomCode: null,
    closed: false,
  };

  socket.on("data", (chunk) => consumeFrames(client, chunk));
  socket.on("error", () => {});
  socket.on("close", () => {
    client.closed = true;
    leaveRoom(client);
  });
}

function createPartyServer() {
  const server = http.createServer(serveStatic);
  server.on("upgrade", handleUpgrade);
  return server;
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || "0.0.0.0";
  const server = createPartyServer();
  server.listen(port, host, () => {
    console.log(`毛球派对：绒绒冲冲冲已启动 → http://localhost:${port}`);
  });
}

module.exports = {
  createPartyServer,
  encodeFrame,
  cleanText,
  ROOM_LIMIT,
};
