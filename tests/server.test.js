"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { createPartyServer, cleanText, encodeFrame } = require("../apps/server/server.js");

test("cleanText strips control characters and enforces a length limit", () => {
  assert.equal(cleanText("  毛球派对啦\u0000  ", 4), "毛球派对");
  assert.equal(cleanText("毛球<>队长"), "毛球队长");
  assert.equal(cleanText(null), "");
});

test("WebSocket text frames encode short and extended payloads", () => {
  const shortFrame = encodeFrame("hello");
  assert.equal(shortFrame[0], 0x81);
  assert.equal(shortFrame[1], 5);

  const longFrame = encodeFrame("x".repeat(200));
  assert.equal(longFrame[0], 0x81);
  assert.equal(longFrame[1], 126);
  assert.equal(longFrame.readUInt16BE(2), 200);
  assert.equal(longFrame.length, 204);
});

test("health endpoint reports an empty party hub", async (context) => {
  const server = createPartyServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  context.after(() => new Promise((resolve) => server.close(resolve)));

  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, rooms: 0, players: 0 });
});

test("static server blocks path traversal", async (context) => {
  const server = createPartyServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  context.after(() => new Promise((resolve) => server.close(resolve)));

  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/..%2Fserver.js`);
  assert.equal(response.status, 403);
});
