"use strict";

(() => {
  const VIEW_WIDTH = 1280;
  const VIEW_HEIGHT = 720;
  const USERS_KEY = "fluff-party-dash-users-v2";
  const SESSION_KEY = "fluff-party-dash-session-v2";
  const NAME_KEY = "fluff-party-dash-player-name";
  const ONLINE_SERVER_KEY = "fluff-party-dash-online-server";
  const DEMO_ACCOUNT = "1457978987";
  const DEMO_PASSWORD_HASH = "1759093a6c3f3a39";
  const GROUND_Y = 580;

  const CHARACTERS = [
    {
      id: "mochi",
      name: "糯米团",
      emoji: "●",
      cost: 0,
      ability: "none",
      skillName: "稳稳出发",
      skillDescription: "没有特殊技能，最适合熟悉左右移动、跳跃和下蹲。",
      description: "最可靠的毛球新手，软乎乎但从不掉队。",
      fur: "#ffd3c2",
      furLight: "#fff6ef",
      accent: "#f77e8e",
      tint: "#ffe4d8",
      ears: "round",
    },
    {
      id: "mint",
      name: "薄荷兔",
      emoji: "✿",
      cost: 10,
      ability: "doubleJump",
      skillName: "云朵二段跳",
      skillDescription: "离开地面后再次点击跳跃，可以在空中再弹一次。",
      description: "踩着薄荷云长大的小兔，最喜欢在天上多停一会儿。",
      fur: "#c8f0df",
      furLight: "#f4fffa",
      accent: "#45b997",
      tint: "#d9f7eb",
      ears: "rabbit",
    },
    {
      id: "nova",
      name: "晚霞猫",
      emoji: "✦",
      cost: 20,
      ability: "blink",
      skillName: "星光闪现",
      skillDescription: "点击技能向前闪现约一个身位，冷却 5 秒。",
      description: "尾巴里藏着一小片晚霞，冲刺时快得只剩紫色残影。",
      fur: "#d9cffc",
      furLight: "#faf7ff",
      accent: "#7768d6",
      tint: "#e4ddff",
      ears: "cat",
    },
    {
      id: "astra",
      name: "星糖龙",
      emoji: "★",
      cost: 30,
      ability: "shatter",
      skillName: "碎星魔法",
      skillDescription: "点击技能消除前方最近的一个机关，冷却 7 秒。",
      description: "派对里最闪亮的小龙，能把挡路的机关变成闪闪糖屑。",
      fur: "#ffe7ac",
      furLight: "#fffdf1",
      accent: "#e9a33f",
      tint: "#fff0c5",
      ears: "dragon",
    },
  ];

  const LEVELS = [
    {
      id: "berry-meadow",
      name: "草莓草甸",
      subtitle: "第一次冲刺，小心脚下的尖尖！",
      reward: 10,
      length: 3420,
      skyTop: "#bde8f8",
      skyBottom: "#fff0d3",
      sun: "#ffe079",
      hillBack: "#b5dfc4",
      hillFront: "#84ceaa",
      ground: "#e7bd83",
      groundDark: "#c98d68",
      grass: "#6fc38d",
      accent: "#ff7d8c",
      obstacles: [
        { type: "spikes", x: 640, w: 105 },
        { type: "laser", x: 1070, w: 205, yOffset: 63, onTime: 1350, cycle: 2700, phase: 200 },
        { type: "spikes", x: 1520, w: 115 },
        { type: "saw", x: 1900, yOffset: 28, travel: 92, speed: 1.1, phase: 0.4 },
        { type: "spikes", x: 2240, w: 92 },
        { type: "blocker", x: 2580 },
        { type: "laser", x: 2830, w: 178, yOffset: 63, onTime: 1150, cycle: 2550, phase: 900 },
      ],
      platforms: [
        { x: 1320, y: 470, w: 145, h: 18 },
        { x: 2360, y: 455, w: 150, h: 18 },
      ],
      stars: [
        { x: 500, y: 505 },
        { x: 930, y: 430 },
        { x: 1375, y: 414 },
        { x: 2040, y: 440 },
        { x: 2670, y: 495 },
      ],
    },
    {
      id: "candy-cloud",
      name: "棉花糖云桥",
      subtitle: "激光会暂停，找准节奏再钻过去。",
      reward: 10,
      length: 3700,
      skyTop: "#ffd2dd",
      skyBottom: "#fff1ce",
      sun: "#fff0a4",
      hillBack: "#f2bed1",
      hillFront: "#dc98ba",
      ground: "#eeb9a4",
      groundDark: "#c88479",
      grass: "#f48da4",
      accent: "#f0699c",
      obstacles: [
        { type: "saw", x: 560, yOffset: 25, travel: 74, speed: 1.25, phase: 1.1 },
        { type: "verticalLaser", x: 955, width: 30, onTime: 1050, cycle: 2550, phase: 200 },
        { type: "spikes", x: 1260, w: 150 },
        { type: "laser", x: 1570, w: 220, yOffset: 63, onTime: 1600, cycle: 3150, phase: 50 },
        { type: "blocker", x: 2030 },
        { type: "spikes", x: 2290, w: 112 },
        { type: "verticalLaser", x: 2650, width: 32, onTime: 1250, cycle: 2700, phase: 950 },
        { type: "saw", x: 3010, yOffset: 28, travel: 105, speed: 1.4, phase: 2.3 },
        { type: "spikes", x: 3290, w: 100 },
      ],
      platforms: [
        { x: 1090, y: 478, w: 135, h: 18 },
        { x: 1810, y: 442, w: 150, h: 18, moving: { range: 55, speed: 0.85, phase: 0.7 } },
        { x: 3090, y: 458, w: 130, h: 18 },
      ],
      stars: [
        { x: 430, y: 435 },
        { x: 1145, y: 420 },
        { x: 1665, y: 440 },
        { x: 2110, y: 495 },
        { x: 2760, y: 420 },
        { x: 3150, y: 402 },
      ],
    },
    {
      id: "starlight-factory",
      name: "星光工厂",
      subtitle: "最后一程！终极毛球可以打碎挡路机关。",
      reward: 10,
      length: 3950,
      skyTop: "#9ea9e9",
      skyBottom: "#f2cbd4",
      sun: "#ffe48c",
      hillBack: "#8d8bc6",
      hillFront: "#706ba6",
      ground: "#aa869d",
      groundDark: "#775e7f",
      grass: "#ac7fbc",
      accent: "#f4b95b",
      obstacles: [
        { type: "verticalLaser", x: 620, width: 32, onTime: 850, cycle: 2200, phase: 500 },
        { type: "blocker", x: 900 },
        { type: "spikes", x: 1140, w: 132 },
        { type: "saw", x: 1470, yOffset: 32, travel: 120, speed: 1.5, phase: 1.5 },
        { type: "laser", x: 1790, w: 235, yOffset: 63, onTime: 1750, cycle: 2900, phase: 550 },
        { type: "blocker", x: 2170 },
        { type: "verticalLaser", x: 2430, width: 34, onTime: 1350, cycle: 2450, phase: 20 },
        { type: "spikes", x: 2680, w: 165 },
        { type: "saw", x: 3010, yOffset: 28, travel: 135, speed: 1.7, phase: 2.7 },
        { type: "blocker", x: 3310 },
        { type: "laser", x: 3460, w: 160, yOffset: 63, onTime: 900, cycle: 2100, phase: 0 },
      ],
      platforms: [
        { x: 760, y: 455, w: 120, h: 18 },
        { x: 1640, y: 430, w: 125, h: 18, moving: { range: 58, speed: 1.05, phase: 0.2 } },
        { x: 2860, y: 445, w: 155, h: 18 },
      ],
      stars: [
        { x: 480, y: 445 },
        { x: 982, y: 400 },
        { x: 1570, y: 415 },
        { x: 2245, y: 515 },
        { x: 2885, y: 390 },
        { x: 3370, y: 430 },
      ],
    },
    {
      id: "peach-bubble-garden",
      name: "蜜桃泡泡谷",
      subtitle: "泡泡与激光交错，踩准云朵平台向前冲。",
      reward: 10,
      length: 4200,
      skyTop: "#ffd9d2",
      skyBottom: "#fff0bc",
      sun: "#ffd36d",
      hillBack: "#f2c4b8",
      hillFront: "#daa48f",
      ground: "#e5b18d",
      groundDark: "#bb7e67",
      grass: "#7fcaa0",
      accent: "#f08a84",
      obstacles: [
        { type: "spikes", x: 590, w: 118 },
        { type: "laser", x: 900, w: 190, yOffset: 63, onTime: 1250, cycle: 2500, phase: 260 },
        { type: "saw", x: 1320, yOffset: 30, travel: 96, speed: 1.3, phase: 0.8 },
        { type: "blocker", x: 1620 },
        { type: "verticalLaser", x: 1960, width: 32, onTime: 1100, cycle: 2400, phase: 500 },
        { type: "spikes", x: 2260, w: 145 },
        { type: "laser", x: 2590, w: 220, yOffset: 63, onTime: 1500, cycle: 2900, phase: 700 },
        { type: "blocker", x: 2920 },
        { type: "saw", x: 3260, yOffset: 28, travel: 128, speed: 1.55, phase: 2.1 },
        { type: "verticalLaser", x: 3580, width: 34, onTime: 900, cycle: 2300, phase: 100 },
        { type: "spikes", x: 3820, w: 120 },
      ],
      platforms: [
        { x: 720, y: 462, w: 135, h: 18 },
        { x: 1450, y: 430, w: 135, h: 18, moving: { range: 62, speed: 1.05, phase: 0.4 } },
        { x: 3050, y: 446, w: 145, h: 18 },
      ],
      stars: [
        { x: 450, y: 438 },
        { x: 980, y: 405 },
        { x: 1665, y: 505 },
        { x: 2350, y: 420 },
        { x: 2980, y: 382 },
        { x: 3650, y: 430 },
      ],
    },
    {
      id: "rainbow-summit",
      name: "彩虹终点站",
      subtitle: "最后一关！穿过星光机关，抵达彩虹终点。",
      reward: 10,
      length: 4650,
      skyTop: "#a8d9f2",
      skyBottom: "#ffe1bd",
      sun: "#ffe178",
      hillBack: "#aca8de",
      hillFront: "#8782c7",
      ground: "#c79aa9",
      groundDark: "#906f86",
      grass: "#80c6a3",
      accent: "#f2a54f",
      obstacles: [
        { type: "verticalLaser", x: 570, width: 31, onTime: 880, cycle: 2250, phase: 160 },
        { type: "laser", x: 850, w: 205, yOffset: 63, onTime: 1400, cycle: 2850, phase: 500 },
        { type: "saw", x: 1220, yOffset: 30, travel: 112, speed: 1.45, phase: 2.2 },
        { type: "spikes", x: 1500, w: 150 },
        { type: "blocker", x: 1810 },
        { type: "verticalLaser", x: 2120, width: 34, onTime: 1200, cycle: 2450, phase: 680 },
        { type: "laser", x: 2420, w: 230, yOffset: 63, onTime: 1550, cycle: 3000, phase: 100 },
        { type: "saw", x: 2830, yOffset: 28, travel: 142, speed: 1.7, phase: 0.5 },
        { type: "spikes", x: 3140, w: 170 },
        { type: "blocker", x: 3440 },
        { type: "verticalLaser", x: 3710, width: 34, onTime: 950, cycle: 2300, phase: 900 },
        { type: "laser", x: 3980, w: 210, yOffset: 63, onTime: 1250, cycle: 2600, phase: 200 },
        { type: "saw", x: 4260, yOffset: 32, travel: 95, speed: 1.6, phase: 1.8 },
      ],
      platforms: [
        { x: 680, y: 455, w: 130, h: 18 },
        { x: 1640, y: 426, w: 140, h: 18, moving: { range: 68, speed: 1.1, phase: 0.3 } },
        { x: 2710, y: 448, w: 145, h: 18 },
        { x: 3860, y: 428, w: 130, h: 18, moving: { range: 48, speed: 1.2, phase: 2.1 } },
      ],
      stars: [
        { x: 430, y: 432 },
        { x: 915, y: 400 },
        { x: 1570, y: 515 },
        { x: 2200, y: 392 },
        { x: 2880, y: 430 },
        { x: 3510, y: 405 },
        { x: 4140, y: 438 },
      ],
    },
  ];

  const $ = (id) => document.getElementById(id);
  const ui = {
    canvas: $("gameCanvas"),
    loginScreen: $("loginScreen"),
    loginTab: $("loginTab"),
    registerTab: $("registerTab"),
    authForm: $("authForm"),
    loginAccount: $("loginAccount"),
    loginPassword: $("loginPassword"),
    confirmPasswordField: $("confirmPasswordField"),
    confirmPassword: $("confirmPassword"),
    authMessage: $("authMessage"),
    authSubmitButton: $("authSubmitButton"),
    settingsAccountName: $("settingsAccountName"),
    logoutButton: $("logoutButton"),
    homeScreen: $("homeScreen"),
    settingsScreen: $("settingsScreen"),
    wardrobeScreen: $("wardrobeScreen"),
    onlineScreen: $("onlineScreen"),
    gameHud: $("gameHud"),
    touchControls: $("touchControls"),
    homeCoinCount: $("homeCoinCount"),
    wardrobeCoinCount: $("wardrobeCoinCount"),
    gameCoinCount: $("gameCoinCount"),
    levelNumber: $("levelNumber"),
    homeCharacterName: $("homeCharacterName"),
    homeCharacterEmoji: $("homeCharacterEmoji"),
    homeCharacterSkill: $("homeCharacterSkill"),
    characterGrid: $("characterGrid"),
    detailCharacterName: $("detailCharacterName"),
    detailCharacterDescription: $("detailCharacterDescription"),
    detailSkillIcon: $("detailSkillIcon"),
    detailSkillName: $("detailSkillName"),
    detailSkillDescription: $("detailSkillDescription"),
    characterActionButton: $("characterActionButton"),
    homeSoundButton: $("homeSoundButton"),
    homeSettingsButton: $("homeSettingsButton"),
    closeSettingsButton: $("closeSettingsButton"),
    settingsDoneButton: $("settingsDoneButton"),
    controlLayoutPreview: $("controlLayoutPreview"),
    resetLayoutButton: $("resetLayoutButton"),
    swapLayoutButton: $("swapLayoutButton"),
    fpsCurrentBadge: $("fpsCurrentBadge"),
    connectionBadge: $("connectionBadge"),
    onlineJoinPanel: $("onlineJoinPanel"),
    lobbyPanel: $("lobbyPanel"),
    playerNameInput: $("playerNameInput"),
    onlineServerInput: $("onlineServerInput"),
    roomCodeInput: $("roomCodeInput"),
    createRoomButton: $("createRoomButton"),
    joinRoomButton: $("joinRoomButton"),
    lobbyRoomCode: $("lobbyRoomCode"),
    lobbyPlayerCount: $("lobbyPlayerCount"),
    lobbyPlayers: $("lobbyPlayers"),
    leaveRoomButton: $("leaveRoomButton"),
    readyButton: $("readyButton"),
    hostStartButton: $("hostStartButton"),
    lobbyHint: $("lobbyHint"),
    hudLevelName: $("hudLevelName"),
    heartsDisplay: $("heartsDisplay"),
    mainProgressFill: $("mainProgressFill"),
    mainProgressFluff: $("mainProgressFluff"),
    levelProgressText: $("levelProgressText"),
    raceRanking: $("raceRanking"),
    skillButton: $("skillButton"),
    skillButtonIcon: $("skillButtonIcon"),
    skillButtonLabel: $("skillButtonLabel"),
    countdownOverlay: $("countdownOverlay"),
    countdownText: $("countdownText"),
    pausePanel: $("pausePanel"),
    resultPanel: $("resultPanel"),
    resultRibbon: $("resultRibbon"),
    resultTitle: $("resultTitle"),
    resultSubtitle: $("resultSubtitle"),
    resultCoinAmount: $("resultCoinAmount"),
    resultStats: $("resultStats"),
    retryButton: $("retryButton"),
    nextLevelButton: $("nextLevelButton"),
    resultHomeButton: $("resultHomeButton"),
    toast: $("toast"),
    loadingScreen: $("loadingScreen"),
  };

  const ctx = ui.canvas.getContext("2d", { alpha: false });
  const view = { width: window.innerWidth, height: window.innerHeight, dpr: 1, scale: 1, x: 0, y: 0 };
  const keys = { left: false, right: false, down: false };
  const particles = [];
  const input = { jumpPressed: false, skillPressed: false };

  let mode = "login";
  let viewedCharacterId = "mochi";
  let currentLevel = null;
  let currentGame = null;
  let lastFrame = performance.now();
  let lastRenderedFrame = 0;
  let sceneTime = 0;
  let toastTimer = 0;
  let audioContext = null;

  const online = {
    socket: null,
    connecting: false,
    connected: false,
    roomCode: null,
    selfId: null,
    room: null,
    remoteStates: new Map(),
    remoteVisuals: new Map(),
    selfFinishPosition: null,
    intentionallyClosing: false,
  };

  let currentUser = null;
  let authMode = "login";
  let save = createDefaultSave();

  function createDefaultSave(fullAccess = false) {
    return {
      coins: 0,
      selected: fullAccess ? "astra" : "mochi",
      unlocked: fullAccess ? CHARACTERS.map((character) => character.id) : ["mochi"],
      level: 0,
      clears: {},
      bestTimes: {},
      sound: true,
      quality: "high",
      fps: 60,
      controls: {
        moveX: 13,
        moveY: 14,
        actionX: 86,
        actionY: 14,
      },
    };
  }

  function normalizeSave(raw, fullAccess = false) {
    const fallback = createDefaultSave(fullAccess);
    if (!raw || typeof raw !== "object") return fallback;
    const allowedIds = CHARACTERS.map((character) => character.id);
    const unlocked = fullAccess
      ? [...allowedIds]
      : Array.isArray(raw.unlocked)
        ? raw.unlocked.filter((id) => allowedIds.includes(id))
        : ["mochi"];
    if (!unlocked.includes("mochi")) unlocked.unshift("mochi");
    return {
      ...fallback,
      ...raw,
      coins: Math.max(0, Math.floor(Number(raw.coins) || 0)),
      level: Math.max(0, Math.min(LEVELS.length - 1, Number(raw.level) || 0)),
      unlocked,
      selected: unlocked.includes(raw.selected) ? raw.selected : fallback.selected,
      clears: raw.clears && typeof raw.clears === "object" ? raw.clears : {},
      bestTimes: raw.bestTimes && typeof raw.bestTimes === "object" ? raw.bestTimes : {},
      quality: ["low", "medium", "high"].includes(raw.quality) ? raw.quality : "high",
      fps: [30, 60, 90].includes(Number(raw.fps)) ? Number(raw.fps) : 60,
      controls: {
        moveX: clamp(Number(raw.controls?.moveX) || 13, 8, 92),
        moveY: clamp(Number(raw.controls?.moveY) || 14, 9, 91),
        actionX: clamp(Number(raw.controls?.actionX) || 86, 8, 92),
        actionY: clamp(Number(raw.controls?.actionY) || 14, 9, 91),
      },
    };
  }

  function simplePasswordHash(username, password) {
    let hash = 0xcbf29ce484222325n;
    const bytes = new TextEncoder().encode(`fluff-party-v1|${username}|${password}`);
    for (const byte of bytes) {
      hash ^= BigInt(byte);
      hash = BigInt.asUintN(64, hash * 0x100000001b3n);
    }
    return hash.toString(16).padStart(16, "0");
  }

  function readUserStore() {
    let store;
    try {
      store = JSON.parse(localStorage.getItem(USERS_KEY) || "null");
    } catch {
      store = null;
    }
    if (!store || typeof store !== "object" || !store.users || typeof store.users !== "object") {
      store = { version: 2, users: {} };
    }
    const demo = store.users[DEMO_ACCOUNT];
    store.users[DEMO_ACCOUNT] = {
      passwordHash: DEMO_PASSWORD_HASH,
      save: normalizeSave(demo?.save, true),
      createdAt: demo?.createdAt || Date.now(),
      fullAccess: true,
    };
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(store));
    } catch {
      // The current session still works when storage is unavailable.
    }
    return store;
  }

  function writeUserStore(store) {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(store));
    } catch {
      // The current session still works when storage is unavailable.
    }
  }

  function persistSave() {
    if (!currentUser) return;
    const store = readUserStore();
    const user = store.users[currentUser];
    if (!user) return;
    user.save = normalizeSave(save, Boolean(user.fullAccess));
    writeUserStore(store);
  }

  function beginUserSession(account) {
    const store = readUserStore();
    const user = store.users[account];
    if (!user) return false;
    currentUser = account;
    save = normalizeSave(user.save, Boolean(user.fullAccess));
    try {
      localStorage.setItem(SESSION_KEY, account);
    } catch {
      // Session persistence is optional.
    }
    setText(ui.settingsAccountName, account);
    return true;
  }

  function restoreSession() {
    let account = "";
    try {
      account = localStorage.getItem(SESSION_KEY) || "";
    } catch {
      account = "";
    }
    if (!account) return false;
    return beginUserSession(account);
  }

  function getCharacter(id = save.selected) {
    return CHARACTERS.find((character) => character.id === id) || CHARACTERS[0];
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function lerp(from, to, amount) {
    return from + (to - from) * amount;
  }

  function easeOutCubic(value) {
    return 1 - (1 - value) ** 3;
  }

  function formatTime(milliseconds) {
    const seconds = Math.max(0, milliseconds) / 1000;
    return `${seconds.toFixed(seconds >= 100 ? 0 : 1)}s`;
  }

  function coinsForLevel(levelIndex) {
    const tenLevelTier = Math.floor(Math.max(0, Number(levelIndex) || 0) / 10) + 1;
    return Math.min(50, tenLevelTier * 10);
  }

  function setText(element, text) {
    if (element) element.textContent = text;
  }

  function qualityProfile() {
    if (save.quality === "low") {
      return { dprCap: 1, particles: 0.42, decoration: 0.35 };
    }
    if (save.quality === "medium") {
      return { dprCap: 1.5, particles: 0.7, decoration: 0.7 };
    }
    return { dprCap: 2, particles: 1, decoration: 1 };
  }

  function applyGraphicsSettings() {
    document.body.classList.toggle("quality-low", save.quality === "low");
    document.body.classList.toggle("quality-medium", save.quality === "medium");
    document.body.classList.toggle("quality-high", save.quality === "high");
    resizeCanvas();
  }

  function applyTouchLayout() {
    const controls = save.controls;
    document.documentElement.style.setProperty("--move-x", `${controls.moveX}%`);
    document.documentElement.style.setProperty("--move-y", `${controls.moveY}%`);
    document.documentElement.style.setProperty("--action-x", `${controls.actionX}%`);
    document.documentElement.style.setProperty("--action-y", `${controls.actionY}%`);

    document.querySelectorAll("[data-layout-group]").forEach((group) => {
      const prefix = group.dataset.layoutGroup;
      group.style.left = `${controls[`${prefix}X`]}%`;
      group.style.bottom = `${controls[`${prefix}Y`]}%`;
    });
  }

  function resizeCanvas() {
    view.width = window.innerWidth;
    view.height = window.innerHeight;
    view.dpr = Math.min(window.devicePixelRatio || 1, qualityProfile().dprCap);
    ui.canvas.width = Math.round(view.width * view.dpr);
    ui.canvas.height = Math.round(view.height * view.dpr);
    view.scale = Math.max(view.width / VIEW_WIDTH, view.height / VIEW_HEIGHT);
    view.x = (view.width - VIEW_WIDTH * view.scale) / 2;
    view.y = (view.height - VIEW_HEIGHT * view.scale) / 2;
    ctx.imageSmoothingEnabled = save.quality !== "low";
  }

  function beginLogicalFrame() {
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.fillStyle = "#f9dfc9";
    ctx.fillRect(0, 0, view.width, view.height);
    ctx.setTransform(
      view.dpr * view.scale,
      0,
      0,
      view.dpr * view.scale,
      view.dpr * view.x,
      view.dpr * view.y,
    );
  }

  function roundedRectPath(context, x, y, width, height, radius) {
    const r = Math.min(radius, Math.abs(width) / 2, Math.abs(height) / 2);
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + width, y, x + width, y + height, r);
    context.arcTo(x + width, y + height, x, y + height, r);
    context.arcTo(x, y + height, x, y, r);
    context.arcTo(x, y, x + width, y, r);
    context.closePath();
  }

  function showToast(message, duration = 2200) {
    clearTimeout(toastTimer);
    setText(ui.toast, message);
    ui.toast.classList.remove("hidden");
    ui.toast.style.animation = "none";
    void ui.toast.offsetWidth;
    ui.toast.style.animation = "";
    toastTimer = window.setTimeout(() => ui.toast.classList.add("hidden"), duration);
  }

  function playSound(kind) {
    if (!save.sound) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === "suspended") audioContext.resume();
      const now = audioContext.currentTime;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      const settings = {
        jump: [410, 620, 0.13, "sine", 0.045],
        doubleJump: [560, 900, 0.18, "sine", 0.045],
        pickup: [880, 1240, 0.14, "triangle", 0.035],
        hurt: [190, 88, 0.24, "sawtooth", 0.035],
        skill: [300, 980, 0.35, "triangle", 0.04],
        unlock: [480, 1120, 0.45, "sine", 0.05],
        finish: [420, 1260, 0.65, "triangle", 0.045],
        click: [540, 680, 0.055, "sine", 0.018],
      }[kind] || [440, 440, 0.08, "sine", 0.02];

      oscillator.type = settings[3];
      oscillator.frequency.setValueAtTime(settings[0], now);
      oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, settings[1]), now + settings[2]);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(settings[4], now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + settings[2]);
      oscillator.start(now);
      oscillator.stop(now + settings[2] + 0.02);
    } catch {
      // Audio is an enhancement only.
    }
  }

  function updateSoundButton() {
    ui.homeSoundButton.classList.toggle("muted", !save.sound);
    ui.homeSoundButton.setAttribute("aria-label", save.sound ? "关闭声音" : "打开声音");
    setText(ui.homeSoundButton.firstElementChild, save.sound ? "♪" : "×");
  }

  function setAuthMessage(message, kind = "") {
    setText(ui.authMessage, message);
    ui.authMessage.className = `auth-message${kind ? ` ${kind}` : ""}`;
  }

  function setAuthMode(nextMode) {
    authMode = nextMode === "register" ? "register" : "login";
    const registering = authMode === "register";
    ui.loginTab.classList.toggle("active", !registering);
    ui.registerTab.classList.toggle("active", registering);
    ui.loginTab.setAttribute("aria-selected", String(!registering));
    ui.registerTab.setAttribute("aria-selected", String(registering));
    ui.confirmPasswordField.classList.toggle("hidden", !registering);
    ui.confirmPassword.required = registering;
    ui.loginPassword.autocomplete = registering ? "new-password" : "current-password";
    setText(ui.authSubmitButton, registering ? "创建并进入" : "进入派对");
    setAuthMessage("");
  }

  function handleAuthSubmit(event) {
    event.preventDefault();
    const account = ui.loginAccount.value.trim();
    const password = ui.loginPassword.value;
    if (!account) {
      setAuthMessage("请输入账号", "error");
      ui.loginAccount.focus();
      return;
    }
    if (password.length < 6) {
      setAuthMessage("密码至少需要 6 位", "error");
      ui.loginPassword.focus();
      return;
    }

    const store = readUserStore();
    if (authMode === "register") {
      if (store.users[account]) {
        setAuthMessage("这个账号已经存在，请直接登录", "error");
        return;
      }
      if (ui.confirmPassword.value !== password) {
        setAuthMessage("两次输入的密码不一致", "error");
        ui.confirmPassword.focus();
        return;
      }
      store.users[account] = {
        passwordHash: simplePasswordHash(account, password),
        save: createDefaultSave(),
        createdAt: Date.now(),
        fullAccess: false,
      };
      writeUserStore(store);
      beginUserSession(account);
      playSound("unlock");
      navigate("home");
      updateHome();
      setAuthMessage("");
      ui.authForm.reset();
      showToast("账号创建成功，初始铂金币为 0");
      return;
    }

    const user = store.users[account];
    if (!user || user.passwordHash !== simplePasswordHash(account, password)) {
      setAuthMessage("账号或密码不正确", "error");
      playSound("hurt");
      return;
    }
    beginUserSession(account);
    applyGraphicsSettings();
    applyTouchLayout();
    updateHome();
    navigate("home");
    playSound("click");
    ui.loginPassword.value = "";
  }

  function logoutAccount() {
    if (online.roomCode) leaveOnlineRoom(true);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage restrictions.
    }
    currentUser = null;
    currentGame = null;
    currentLevel = null;
    save = createDefaultSave();
    setText(ui.settingsAccountName, "未登录");
    ui.authForm.reset();
    setAuthMode("login");
    navigate("login");
    window.setTimeout(() => ui.loginAccount.focus(), 120);
  }

  function updateCoinDisplays() {
    const coins = String(save.coins);
    setText(ui.homeCoinCount, coins);
    setText(ui.wardrobeCoinCount, coins);
    setText(ui.gameCoinCount, coins);
  }

  function updateHome() {
    const character = getCharacter();
    setText(ui.homeCharacterName, character.name);
    setText(ui.homeCharacterEmoji, character.emoji);
    setText(ui.homeCharacterSkill, character.skillName);
    setText(ui.levelNumber, String(Math.min(save.level + 1, LEVELS.length)));
    setText(ui.settingsAccountName, currentUser || "未登录");
    updateCoinDisplays();
    updateSoundButton();
  }

  function hideAllScreens() {
    ui.loginScreen.classList.add("hidden");
    ui.homeScreen.classList.add("hidden");
    ui.settingsScreen.classList.add("hidden");
    ui.wardrobeScreen.classList.add("hidden");
    ui.onlineScreen.classList.add("hidden");
  }

  function navigate(screen) {
    mode = screen;
    hideAllScreens();
    ui.gameHud.classList.add("hidden");
    ui.touchControls.classList.add("hidden");
    ui.pausePanel.classList.add("hidden");
    ui.resultPanel.classList.add("hidden");
    ui.countdownOverlay.classList.add("hidden");

    if (screen === "login") {
      ui.loginScreen.classList.remove("hidden");
      setAuthMode(authMode);
    } else if (screen === "home") {
      ui.homeScreen.classList.remove("hidden");
      updateHome();
    } else if (screen === "settings") {
      ui.settingsScreen.classList.remove("hidden");
      renderSettings();
    } else if (screen === "wardrobe") {
      ui.wardrobeScreen.classList.remove("hidden");
      viewedCharacterId = save.selected;
      renderWardrobe();
    } else if (screen === "online") {
      ui.onlineScreen.classList.remove("hidden");
      if (online.roomCode) {
        ui.onlineJoinPanel.classList.add("hidden");
        ui.lobbyPanel.classList.remove("hidden");
        renderLobby();
      } else {
        ui.onlineJoinPanel.classList.remove("hidden");
        ui.lobbyPanel.classList.add("hidden");
      }
      connectOnline();
    }
  }

  let settingsReturnTarget = "home";

  function openSettings(returnTarget = "home") {
    settingsReturnTarget = returnTarget;
    ui.pausePanel.classList.add("hidden");
    navigate("settings");
  }

  function closeSettings() {
    if (settingsReturnTarget === "pause" && currentGame && !currentGame.completed) {
      mode = "paused";
      hideAllScreens();
      ui.gameHud.classList.remove("hidden");
      ui.touchControls.classList.remove("hidden");
      ui.pausePanel.classList.remove("hidden");
      lastFrame = performance.now();
      return;
    }
    navigate("home");
  }

  function renderSettings() {
    document.querySelectorAll("[data-quality]").forEach((button) => {
      button.classList.toggle("active", button.dataset.quality === save.quality);
    });
    document.querySelectorAll("[data-fps]").forEach((button) => {
      button.classList.toggle("active", Number(button.dataset.fps) === save.fps);
    });
    setText(ui.fpsCurrentBadge, `${save.fps} FPS`);
    applyTouchLayout();
  }

  function setQuality(quality) {
    if (!["low", "medium", "high"].includes(quality)) return;
    save.quality = quality;
    persistSave();
    applyGraphicsSettings();
    renderSettings();
    const labels = { low: "低画质", medium: "中画质", high: "高画质" };
    showToast(`已切换为${labels[quality]}`);
    playSound("click");
  }

  function setFrameRate(fps) {
    if (![30, 60, 90].includes(fps)) return;
    save.fps = fps;
    persistSave();
    renderSettings();
    lastFrame = performance.now();
    lastRenderedFrame = 0;
    showToast(`帧率上限已设为 ${fps} FPS`);
    playSound("click");
  }

  function resetTouchLayout() {
    save.controls = {
      moveX: 13,
      moveY: 14,
      actionX: 86,
      actionY: 14,
    };
    persistSave();
    applyTouchLayout();
    showToast("触控按键已恢复标准位置");
    playSound("click");
  }

  function swapTouchLayout() {
    const previous = { ...save.controls };
    save.controls.moveX = previous.actionX;
    save.controls.moveY = previous.actionY;
    save.controls.actionX = previous.moveX;
    save.controls.actionY = previous.moveY;
    persistSave();
    applyTouchLayout();
    showToast("移动与动作按键已左右互换");
    playSound("click");
  }

  function initializeLayoutEditor() {
    let dragging = null;

    document.querySelectorAll("[data-layout-group]").forEach((group) => {
      const nudge = (dx, dy) => {
        const prefix = group.dataset.layoutGroup;
        save.controls[`${prefix}X`] = clamp(save.controls[`${prefix}X`] + dx, 8, 92);
        save.controls[`${prefix}Y`] = clamp(save.controls[`${prefix}Y`] + dy, 9, 91);
        applyTouchLayout();
      };

      group.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        dragging = group;
        group.setPointerCapture?.(event.pointerId);
        group.focus({ preventScroll: true });
      });
      group.addEventListener("pointermove", (event) => {
        if (dragging !== group) return;
        const rect = ui.controlLayoutPreview.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = 100 - ((event.clientY - rect.top) / rect.height) * 100;
        const prefix = group.dataset.layoutGroup;
        save.controls[`${prefix}X`] = clamp(x, 8, 92);
        save.controls[`${prefix}Y`] = clamp(y, 9, 91);
        applyTouchLayout();
      });
      const finishDrag = (event) => {
        if (dragging !== group) return;
        dragging = null;
        group.releasePointerCapture?.(event.pointerId);
        persistSave();
      };
      group.addEventListener("pointerup", finishDrag);
      group.addEventListener("pointercancel", finishDrag);
      group.addEventListener("keydown", (event) => {
        const directions = {
          ArrowLeft: [-2, 0],
          ArrowRight: [2, 0],
          ArrowUp: [0, 2],
          ArrowDown: [0, -2],
        };
        if (!directions[event.key]) return;
        event.preventDefault();
        nudge(...directions[event.key]);
        persistSave();
      });
    });
  }

  function renderWardrobe() {
    ui.characterGrid.replaceChildren();
    updateCoinDisplays();

    CHARACTERS.forEach((character) => {
      const unlocked = save.unlocked.includes(character.id);
      const selected = save.selected === character.id;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "character-card";
      card.style.setProperty("--card-tint", character.tint);
      card.setAttribute("aria-label", `${character.name}${unlocked ? "，已解锁" : `，需要 ${character.cost} 铂金币`}`);
      if (viewedCharacterId === character.id) card.classList.add("selected");

      const status = document.createElement("span");
      status.className = "character-status";
      if (selected) {
        status.classList.add("selected");
        status.textContent = "使用中";
      } else if (unlocked) {
        status.textContent = "已解锁";
      } else {
        status.classList.add("locked");
        status.textContent = "待解锁";
      }

      const art = document.createElement("span");
      art.className = "character-art";
      art.setAttribute("aria-hidden", "true");
      art.textContent = character.emoji;

      const copy = document.createElement("span");
      copy.className = "character-card-copy";
      const name = document.createElement("h3");
      name.textContent = character.name;
      const skill = document.createElement("p");
      skill.textContent = character.skillName;
      copy.append(name, skill);

      if (!unlocked) {
        const cost = document.createElement("span");
        cost.className = "character-cost";
        const coin = document.createElement("span");
        coin.className = "coin-icon";
        coin.setAttribute("aria-hidden", "true");
        coin.textContent = "P";
        const amount = document.createElement("span");
        amount.textContent = String(character.cost);
        cost.append(coin, amount);
        copy.append(cost);
      }

      card.append(status, art, copy);
      card.addEventListener("click", () => {
        viewedCharacterId = character.id;
        playSound("click");
        renderWardrobe();
      });
      ui.characterGrid.append(card);
    });

    const detail = getCharacter(viewedCharacterId);
    const unlocked = save.unlocked.includes(detail.id);
    const selected = save.selected === detail.id;
    setText(ui.detailCharacterName, detail.name);
    setText(ui.detailCharacterDescription, detail.description);
    setText(ui.detailSkillIcon, detail.emoji);
    setText(ui.detailSkillName, detail.skillName);
    setText(ui.detailSkillDescription, detail.skillDescription);

    if (selected) {
      setText(ui.characterActionButton, "正在使用");
      ui.characterActionButton.disabled = true;
    } else if (unlocked) {
      setText(ui.characterActionButton, "使用这个伙伴");
      ui.characterActionButton.disabled = false;
    } else if (save.coins >= detail.cost) {
      setText(ui.characterActionButton, `解锁 · ${detail.cost} 铂金币`);
      ui.characterActionButton.disabled = false;
    } else {
      setText(ui.characterActionButton, `还差 ${detail.cost - save.coins} 铂金币`);
      ui.characterActionButton.disabled = true;
    }
  }

  function handleCharacterAction() {
    const character = getCharacter(viewedCharacterId);
    if (save.unlocked.includes(character.id)) {
      save.selected = character.id;
      persistSave();
      updateHome();
      renderWardrobe();
      playSound("click");
      showToast(`${character.name} 加入队伍啦`);
      return;
    }
    if (save.coins < character.cost) {
      showToast(`还需要 ${character.cost - save.coins} 枚铂金币`);
      return;
    }
    save.coins -= character.cost;
    save.unlocked.push(character.id);
    save.selected = character.id;
    persistSave();
    updateHome();
    renderWardrobe();
    playSound("unlock");
    showToast(`成功解锁 ${character.name}！`);
  }

  function selectedCharacterCard(character, size = "normal") {
    const shell = document.createElement("div");
    shell.className = "lobby-player";
    shell.style.setProperty("--tint", character.tint);
    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.textContent = character.emoji;
    avatar.setAttribute("aria-hidden", "true");
    const name = document.createElement("strong");
    name.textContent = character.name;
    const skill = document.createElement("small");
    skill.textContent = size === "normal" ? character.skillName : "";
    shell.append(avatar, name, skill);
    return shell;
  }

  function defaultPlayerName() {
    try {
      const stored = localStorage.getItem(NAME_KEY);
      if (stored) return stored;
    } catch {
      // Ignore storage restrictions.
    }
    return `毛球${Math.floor(10 + Math.random() * 90)}`;
  }

  function playerName() {
    const value = ui.playerNameInput.value.trim().slice(0, 12);
    return value || defaultPlayerName();
  }

  function setConnectionState(status) {
    ui.connectionBadge.className = `connection-badge ${status}`;
    const label = status === "online" ? "已连接" : status === "connecting" ? "连接中" : "未连接";
    setText(ui.connectionBadge.querySelector("b"), label);
  }

  function updateLobbyCharacter() {
    if (!online.socket || online.socket.readyState !== WebSocket.OPEN) return;
    const me = online.room?.players?.find((player) => player.id === online.selfId);
    sendOnline({
      type: "ready",
      ready: Boolean(me?.ready),
      character: save.selected,
    });
  }

  function renderLobby() {
    const room = online.room;
    if (!room) return;
    setText(ui.lobbyRoomCode, room.code || online.roomCode || "-----");
    setText(ui.lobbyPlayerCount, `${room.players.length} / 3`);
    ui.lobbyPlayers.replaceChildren();

    for (let index = 0; index < 3; index += 1) {
      const player = room.players[index];
      if (!player) {
        const slot = document.createElement("div");
        slot.className = "lobby-player empty";
        const plus = document.createElement("span");
        plus.className = "avatar";
        plus.textContent = "+";
        const copy = document.createElement("strong");
        copy.textContent = "等待好友";
        const small = document.createElement("small");
        small.textContent = "分享房间码";
        slot.append(plus, copy, small);
        ui.lobbyPlayers.append(slot);
        continue;
      }

      const character = getCharacter(player.character);
      const card = document.createElement("div");
      card.className = "lobby-player";
      card.style.setProperty("--tint", character.tint);
      if (player.isHost) {
        const host = document.createElement("span");
        host.className = "host-tag";
        host.textContent = "房主";
        card.append(host);
      }
      if (player.ready) {
        const ready = document.createElement("span");
        ready.className = "ready-tag";
        ready.textContent = "已准备";
        card.append(ready);
      }
      const avatar = document.createElement("span");
      avatar.className = "avatar";
      avatar.textContent = character.emoji;
      avatar.setAttribute("aria-hidden", "true");
      const name = document.createElement("strong");
      name.textContent = `${player.name}${player.id === online.selfId ? "（你）" : ""}`;
      const skill = document.createElement("small");
      skill.textContent = `${character.name} · ${character.skillName}`;
      card.append(avatar, name, skill);
      ui.lobbyPlayers.append(card);
    }

    const me = room.players.find((player) => player.id === online.selfId);
    const isHost = room.hostId === online.selfId;
    const allReady = room.players.length > 0 && room.players.every((player) => player.ready);
    setText(ui.readyButton, me?.ready ? "取消准备" : "准备好了");
    ui.hostStartButton.classList.toggle("hidden", !isHost);
    ui.hostStartButton.disabled = !allReady;
    setText(
      ui.lobbyHint,
      allReady
        ? isHost
          ? "全员准备完成，可以出发！"
          : "等待房主发起冲锋"
        : "等待所有毛球准备完成",
    );
  }

  function navigateHomeFromGame() {
    currentGame = null;
    currentLevel = null;
    if (online.roomCode) leaveOnlineRoom(true);
    navigate("home");
  }

  function initializeEventListeners() {
    ui.loginTab.addEventListener("click", () => setAuthMode("login"));
    ui.registerTab.addEventListener("click", () => setAuthMode("register"));
    ui.authForm.addEventListener("submit", handleAuthSubmit);
    ui.logoutButton.addEventListener("click", logoutAccount);

    $("startButton").addEventListener("click", () => {
      playSound("click");
      beginLevel(save.level, { onlineMode: false });
    });
    $("onlineButton").addEventListener("click", () => {
      playSound("click");
      navigate("online");
    });
    $("wardrobeButton").addEventListener("click", () => {
      playSound("click");
      navigate("wardrobe");
    });
    $("heroWardrobeButton").addEventListener("click", () => {
      playSound("click");
      navigate("wardrobe");
    });
    ui.homeSettingsButton.addEventListener("click", () => {
      playSound("click");
      openSettings("home");
    });
    ui.closeSettingsButton.addEventListener("click", closeSettings);
    ui.settingsDoneButton.addEventListener("click", closeSettings);
    ui.resetLayoutButton.addEventListener("click", resetTouchLayout);
    ui.swapLayoutButton.addEventListener("click", swapTouchLayout);
    document.querySelectorAll("[data-quality]").forEach((button) => {
      button.addEventListener("click", () => setQuality(button.dataset.quality));
    });
    document.querySelectorAll("[data-fps]").forEach((button) => {
      button.addEventListener("click", () => setFrameRate(Number(button.dataset.fps)));
    });
    $("homeBrand").addEventListener("click", () => navigate("home"));
    $("homeSoundButton").addEventListener("click", () => {
      save.sound = !save.sound;
      persistSave();
      updateSoundButton();
      if (save.sound) playSound("click");
    });

    document.querySelectorAll("[data-back='home']").forEach((button) => {
      button.addEventListener("click", () => {
        if (online.roomCode) leaveOnlineRoom(true);
        navigate("home");
      });
    });

    ui.characterActionButton.addEventListener("click", handleCharacterAction);

    ui.playerNameInput.value = defaultPlayerName();
    try {
      ui.onlineServerInput.value = localStorage.getItem(ONLINE_SERVER_KEY) || "";
    } catch {
      ui.onlineServerInput.value = "";
    }
    ui.onlineServerInput.addEventListener("change", () => {
      try {
        localStorage.setItem(ONLINE_SERVER_KEY, ui.onlineServerInput.value.trim());
      } catch {
        // Ignore storage restrictions.
      }
      if (online.socket && online.socket.readyState < WebSocket.CLOSING) {
        online.intentionallyClosing = true;
        online.socket.close();
      }
      setConnectionState("offline");
    });
    ui.createRoomButton.addEventListener("click", createOnlineRoom);
    ui.joinRoomButton.addEventListener("click", joinOnlineRoom);
    ui.roomCodeInput.addEventListener("input", () => {
      ui.roomCodeInput.value = ui.roomCodeInput.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    });
    ui.roomCodeInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") joinOnlineRoom();
    });

    ui.readyButton.addEventListener("click", () => {
      const me = online.room?.players?.find((player) => player.id === online.selfId);
      playSound("click");
      sendOnline({
        type: "ready",
        ready: !me?.ready,
        character: save.selected,
      });
    });
    ui.hostStartButton.addEventListener("click", () => {
      playSound("click");
      sendOnline({ type: "start" });
    });
    ui.leaveRoomButton.addEventListener("click", () => {
      leaveOnlineRoom(true);
      ui.onlineJoinPanel.classList.remove("hidden");
      ui.lobbyPanel.classList.add("hidden");
    });
    $("copyRoomButton").addEventListener("click", copyRoomCode);

    $("pauseButton").addEventListener("click", pauseGame);
    $("resumeButton").addEventListener("click", resumeGame);
    $("pauseSettingsButton").addEventListener("click", () => {
      playSound("click");
      openSettings("pause");
    });
    $("restartLevelButton").addEventListener("click", () => {
      if (!currentGame) return;
      beginLevel(currentGame.levelIndex, { onlineMode: currentGame.onlineMode });
    });
    $("quitLevelButton").addEventListener("click", () => {
      ui.pausePanel.classList.add("hidden");
      navigateHomeFromGame();
    });
    ui.retryButton.addEventListener("click", () => {
      if (!currentGame) return;
      beginLevel(currentGame.levelIndex, { onlineMode: currentGame.onlineMode });
    });
    ui.nextLevelButton.addEventListener("click", () => {
      beginLevel(save.level, { onlineMode: false });
    });
    ui.resultHomeButton.addEventListener("click", navigateHomeFromGame);

    document.querySelectorAll(".touch-button").forEach((button) => {
      const control = button.dataset.control;
      const press = (event) => {
        event.preventDefault();
        if (!currentGame || currentGame.completed) return;
        button.classList.add("pressed");
        if (control === "left" || control === "right" || control === "down") {
          keys[control] = true;
        } else if (control === "jump") {
          input.jumpPressed = true;
        } else if (control === "skill") {
          input.skillPressed = true;
        }
      };
      const release = (event) => {
        event.preventDefault();
        button.classList.remove("pressed");
        if (control === "left" || control === "right" || control === "down") {
          keys[control] = false;
        }
      };
      button.addEventListener("pointerdown", (event) => {
        button.setPointerCapture?.(event.pointerId);
        press(event);
      });
      button.addEventListener("pointerup", release);
      button.addEventListener("pointercancel", release);
      button.addEventListener("pointerleave", (event) => {
        if (event.buttons === 0) release(event);
      });
    });

    window.addEventListener("keydown", (event) => {
      if (event.code === "Escape") {
        if (mode === "playing") pauseGame();
        else if (mode === "paused") resumeGame();
        else if (mode === "settings") closeSettings();
        return;
      }
      if (mode !== "playing") return;
      if (["ArrowLeft", "KeyA"].includes(event.code)) keys.left = true;
      if (["ArrowRight", "KeyD"].includes(event.code)) keys.right = true;
      if (["ArrowDown", "KeyS"].includes(event.code)) keys.down = true;
      if (!event.repeat && ["Space", "ArrowUp", "KeyW"].includes(event.code)) {
        input.jumpPressed = true;
      }
      if (!event.repeat && event.code === "KeyF") input.skillPressed = true;
      if (
        ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(event.code)
      ) {
        event.preventDefault();
      }
    });
    window.addEventListener("keyup", (event) => {
      if (["ArrowLeft", "KeyA"].includes(event.code)) keys.left = false;
      if (["ArrowRight", "KeyD"].includes(event.code)) keys.right = false;
      if (["ArrowDown", "KeyS"].includes(event.code)) keys.down = false;
    });
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("orientationchange", () => {
      window.setTimeout(resizeCanvas, 120);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && mode === "playing") pauseGame();
    });
  }

  function createLevelRuntime(levelIndex) {
    const source = LEVELS[levelIndex] || LEVELS[0];
    const runtime = {
      ...source,
      obstacles: source.obstacles.map((obstacle) => ({ ...obstacle, destroyed: false })),
      platforms: source.platforms.map((platform, index) => ({
        ...platform,
        index,
        currentX: platform.x,
      })),
      stars: source.stars.map((star, index) => ({
        ...star,
        index,
        collected: false,
        phase: index * 0.8,
      })),
    };
    runtime.diamonds = generateLevelDiamonds(runtime, levelIndex);
    return runtime;
  }

  function diamondChanceForLevel(levelIndex) {
    return Math.min(0.3, 0.02 + Math.max(0, levelIndex) * 0.01);
  }

  function generateLevelDiamonds(level, levelIndex) {
    const chance = diamondChanceForLevel(levelIndex);
    const guaranteedCount = (levelIndex + 1) % 5 === 0 ? 1 : 0;
    const diamonds = [];
    const minX = 360;
    const maxX = level.length - 280;
    const safePlatforms = level.platforms.filter(
      (platform) =>
        !level.obstacles.some(
          (obstacle) =>
            obstacle.type === "verticalLaser" &&
            Math.abs(obstacle.x - platform.currentX) < 130,
        ),
    );

    function tooCloseToHazard(x, margin = 145) {
      return level.obstacles.some((obstacle) => {
        const obstacleCenter =
          obstacle.type === "laser" ? obstacle.x + obstacle.w / 2 : obstacle.x;
        return Math.abs(obstacleCenter - x) < margin;
      });
    }

    function findReachablePoint(preferPlatform) {
      for (let attempt = 0; attempt < 48; attempt += 1) {
        const usePlatform =
          safePlatforms.length > 0 &&
          (preferPlatform || Math.random() < 0.46);
        let candidate;

        if (usePlatform) {
          const platform = safePlatforms[Math.floor(Math.random() * safePlatforms.length)];
          if (Math.random() < 0.52) {
            candidate = {
              x:
                platform.currentX -
                platform.w * 0.32 +
                Math.random() * platform.w * 0.64,
              y: platform.y - 58 - Math.random() * 48,
            };
          } else {
            candidate = {
              x: platform.currentX + platform.w / 2 + 64 + Math.random() * 66,
              y: platform.y - 72 - Math.random() * 34,
            };
          }
        } else {
          candidate = {
            x: minX + Math.random() * Math.max(1, maxX - minX),
            y: GROUND_Y - 62 - Math.random() * 72,
          };
        }

        if (candidate.x < minX || candidate.x > maxX) continue;
        if (!usePlatform && tooCloseToHazard(candidate.x)) continue;
        if (usePlatform && tooCloseToHazard(candidate.x, 105)) continue;
        if (diamonds.some((diamond) => Math.abs(diamond.x - candidate.x) < 300)) {
          continue;
        }
        return {
          ...candidate,
          placement: usePlatform ? "platform-jump" : "ground-jump",
          phase: Math.random() * Math.PI * 2,
          collected: false,
        };
      }
      return null;
    }

    for (let slot = 0; slot < 2; slot += 1) {
      if (slot >= guaranteedCount && Math.random() >= chance) continue;
      const placed = findReachablePoint(slot === 1 && Math.random() < 0.55);
      if (placed) diamonds.push(placed);
    }
    return diamonds;
  }

  function beginLevel(levelIndex, options = {}) {
    const safeLevel = clamp(Number(levelIndex) || 0, 0, LEVELS.length - 1);
    currentLevel = createLevelRuntime(safeLevel);
    const now = performance.now();
    const serverDelay = options.onlineMode && options.startedAt
      ? Math.max(0, Number(options.startedAt) - Date.now())
      : 2400;
    const goAt = now + serverDelay;
    const character = getCharacter();

    currentGame = {
      levelIndex: safeLevel,
      level: currentLevel,
      onlineMode: Boolean(options.onlineMode),
      character,
      player: {
        x: 92,
        y: GROUND_Y,
        previousY: GROUND_Y,
        vx: 0,
        vy: 0,
        width: 48,
        height: 84,
        facing: 1,
        grounded: true,
        crouching: false,
        jumpsUsed: 0,
        coyote: 0.1,
        jumpBuffer: 0,
        health: 3,
        invulnerable: 0,
        stars: 0,
        diamonds: 0,
        cooldownUntil: 0,
        skillFlash: 0,
        runDustTimer: 0,
      },
      cameraX: 0,
      goAt,
      startedAt: goAt,
      elapsed: 0,
      completed: false,
      countdownLabel: "",
      lastNetSend: 0,
      result: null,
    };

    setText(ui.hudLevelName, currentLevel.name);
    ui.levelProgressText.textContent = "0%";
    ui.gameCoinCount.textContent = String(save.coins);
    renderHearts();
    configureSkillButton(character);
    ui.raceRanking.replaceChildren();
    updateOnlineRaceRanking();

    hideAllScreens();
    ui.gameHud.classList.remove("hidden");
    ui.touchControls.classList.remove("hidden");
    ui.pausePanel.classList.add("hidden");
    ui.resultPanel.classList.add("hidden");
    ui.countdownOverlay.classList.remove("hidden");
    ui.countdownText.textContent = String(Math.max(1, Math.ceil(serverDelay / 1000)));
    mode = "playing";
    lastFrame = performance.now();
    keys.left = false;
    keys.right = false;
    keys.down = false;
    input.jumpPressed = false;
    input.skillPressed = false;
    if (online.roomCode) {
      online.remoteStates.clear();
      online.remoteVisuals.clear();
      online.selfFinishPosition = null;
      (online.room?.players || []).forEach((player) => {
        if (player.id !== online.selfId) {
          online.remoteVisuals.set(player.id, {
            x: 70,
            y: GROUND_Y,
            vx: 0,
            vy: 0,
            facing: 1,
            crouching: false,
            character: player.character,
            name: player.name,
            hearts: 3,
            progress: 0,
          });
        }
      });
    }
  }

  function configureSkillButton(character) {
    const active = character.ability === "blink" || character.ability === "shatter";
    const passive = character.ability === "doubleJump";
    ui.skillButton.classList.toggle("disabled", !active && !passive);
    ui.skillButton.classList.remove("cooling");
    ui.skillButton.setAttribute(
      "aria-label",
      active ? `使用技能：${character.skillName}` : `${character.skillName}${passive ? "，再次跳跃触发" : ""}`,
    );
    ui.skillButtonIcon.textContent = character.emoji;
    ui.skillButtonLabel.textContent = active ? "技能" : passive ? "二段跳" : "被动";
  }

  function renderHearts() {
    ui.heartsDisplay.replaceChildren();
    const health = currentGame?.player.health ?? 3;
    for (let index = 0; index < 3; index += 1) {
      const heart = document.createElement("span");
      heart.className = `heart${index >= health ? " lost" : ""}`;
      heart.setAttribute("aria-hidden", "true");
      ui.heartsDisplay.append(heart);
    }
  }

  function pauseGame() {
    if (mode !== "playing" || !currentGame || currentGame.completed) return;
    mode = "paused";
    keys.left = false;
    keys.right = false;
    keys.down = false;
    ui.pausePanel.classList.remove("hidden");
  }

  function resumeGame() {
    if (mode !== "paused") return;
    mode = "playing";
    lastFrame = performance.now();
    ui.pausePanel.classList.add("hidden");
  }

  function playerBounds(player, crouching = player.crouching) {
    const height = crouching && player.grounded ? 42 : player.height;
    const width = crouching && player.grounded ? 55 : player.width;
    return {
      x: player.x - width / 2,
      y: player.y - height,
      w: width,
      h: height,
    };
  }

  function overlaps(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function circleHitsRect(cx, cy, radius, rect) {
    const nearestX = clamp(cx, rect.x, rect.x + rect.w);
    const nearestY = clamp(cy, rect.y, rect.y + rect.h);
    return (cx - nearestX) ** 2 + (cy - nearestY) ** 2 < radius ** 2;
  }

  function isLaserActive(obstacle, elapsed) {
    const local = (elapsed + (obstacle.phase || 0)) % obstacle.cycle;
    return local < obstacle.onTime;
  }

  function currentSawX(obstacle, elapsed) {
    return obstacle.x + Math.sin(elapsed * 0.001 * obstacle.speed + obstacle.phase) * obstacle.travel;
  }

  function updateMovingPlatforms(game, elapsed) {
    game.level.platforms.forEach((platform) => {
      if (!platform.moving) {
        platform.currentX = platform.x;
        return;
      }
      const offset =
        Math.sin(elapsed * 0.001 * platform.moving.speed + platform.moving.phase) *
        platform.moving.range;
      platform.currentX = platform.x + offset;
    });
  }

  function makeParticles(x, y, color, count = 10, speed = 180, size = 5) {
    const particleCount = Math.max(1, Math.round(count * qualityProfile().particles));
    for (let index = 0; index < particleCount; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = speed * (0.35 + Math.random() * 0.85);
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 50,
        life: 0.55 + Math.random() * 0.55,
        maxLife: 1.1,
        size: size * (0.5 + Math.random()),
        color,
        gravity: 380,
        shape: Math.random() > 0.65 ? "star" : "circle",
      });
    }
  }

  function updateParticles(delta) {
    for (let index = particles.length - 1; index >= 0; index -= 1) {
      const particle = particles[index];
      particle.life -= delta;
      if (particle.life <= 0) {
        particles.splice(index, 1);
        continue;
      }
      particle.vy += particle.gravity * delta;
      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;
      particle.vx *= 1 - delta * 1.4;
    }
  }

  function handleHazardHit(game) {
    const player = game.player;
    if (player.invulnerable > 0 || game.completed) return;
    player.health -= 1;
    player.invulnerable = 1.6;
    player.vx = -120;
    player.vy = -430;
    player.grounded = false;
    makeParticles(player.x, player.y - 45, "#ff7086", 17, 260, 7);
    playSound("hurt");
    renderHearts();
    if (player.health <= 0) {
      completeLevel(false);
      return;
    }
    showToast(`撞到机关啦，还剩 ${player.health} 颗爱心`, 1700);
    window.setTimeout(() => {
      if (!currentGame || currentGame !== game || game.completed) return;
      player.x = Math.max(88, player.x - 105);
      player.y = GROUND_Y;
      player.vx = 0;
      player.vy = 0;
      player.grounded = true;
      player.jumpsUsed = 0;
    }, 260);
  }

  function useCharacterSkill(game) {
    const player = game.player;
    const ability = game.character.ability;
    const now = performance.now();

    if (ability === "doubleJump") {
      showToast("落地前再按一次跳跃，就能触发二段跳");
      return;
    }
    if (ability === "none") {
      showToast(`${game.character.name}还没有主动技能`);
      return;
    }
    if (now < player.cooldownUntil) {
      showToast(`技能还要 ${Math.ceil((player.cooldownUntil - now) / 1000)} 秒`);
      return;
    }

    if (ability === "blink") {
      makeParticles(player.x, player.y - 42, game.character.accent, 24, 260, 6);
      player.x = Math.min(game.level.length - 100, player.x + 174);
      player.invulnerable = Math.max(player.invulnerable, 0.55);
      player.skillFlash = 0.5;
      player.cooldownUntil = now + 5000;
      makeParticles(player.x, player.y - 42, "#fff3ff", 24, 280, 7);
      playSound("skill");
      return;
    }

    if (ability === "shatter") {
      const target = game.level.obstacles
        .filter(
          (obstacle) =>
            !obstacle.destroyed &&
            obstacle.x > player.x - 15 &&
            obstacle.x <= player.x + 285,
        )
        .sort((left, right) => left.x - right.x)[0];
      if (!target) {
        showToast("前方暂时没有可以打碎的机关");
        return;
      }
      target.destroyed = true;
      const targetX = target.type === "laser" ? target.x + target.w / 2 : target.x;
      makeParticles(targetX, GROUND_Y - 52, "#ffd35b", 36, 350, 8);
      makeParticles(targetX, GROUND_Y - 52, "#ffffff", 20, 260, 5);
      player.cooldownUntil = now + 7000;
      player.skillFlash = 0.65;
      playSound("skill");
      showToast(`碎星魔法！${target.type === "laser" ? "激光" : "机关"}消失啦`);
    }
  }

  function collectDiamond(game, diamond) {
    if (!diamond || diamond.collected) return false;
    diamond.collected = true;
    game.player.diamonds += 1;
    save.coins += 25;
    persistSave();
    updateCoinDisplays();
    makeParticles(diamond.x, diamond.y, "#8ee8ff", 24, 240, 6);
    makeParticles(diamond.x, diamond.y, "#ffffff", 12, 170, 4);
    playSound("unlock");
    showToast("发现隐藏钻石！+25 铂金币", 1900);
    return true;
  }

  function updateGame(delta) {
    const game = currentGame;
    if (!game || game.completed) return;
    const now = performance.now();
    const player = game.player;

    if (now < game.goAt) {
      const remaining = game.goAt - now;
      const label = String(Math.max(1, Math.ceil(remaining / 1000)));
      if (label !== game.countdownLabel) {
        game.countdownLabel = label;
        ui.countdownText.textContent = label;
        ui.countdownText.style.animation = "none";
        void ui.countdownText.offsetWidth;
        ui.countdownText.style.animation = "";
        playSound("click");
      }
      updateParticles(delta);
      return;
    }
    if (!ui.countdownOverlay.classList.contains("hidden")) {
      ui.countdownOverlay.classList.add("hidden");
    }

    game.elapsed = Math.max(0, now - game.startedAt);
    updateMovingPlatforms(game, game.elapsed);
    updateParticles(delta);

    player.invulnerable = Math.max(0, player.invulnerable - delta);
    player.skillFlash = Math.max(0, player.skillFlash - delta);
    player.coyote = player.grounded ? 0.1 : Math.max(0, player.coyote - delta);
    player.jumpBuffer = Math.max(0, player.jumpBuffer - delta);
    if (input.jumpPressed) {
      player.jumpBuffer = 0.13;
      input.jumpPressed = false;
    }
    if (input.skillPressed) {
      input.skillPressed = false;
      useCharacterSkill(game);
    }

    player.crouching = keys.down && player.grounded;
    const direction = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (direction !== 0 && !player.crouching) {
      player.facing = direction;
      const acceleration = player.grounded ? 2900 : 1900;
      player.vx += direction * acceleration * delta;
    } else {
      player.vx *= Math.max(0, 1 - (player.grounded ? 13 : 3.8) * delta);
    }
    player.vx = clamp(player.vx, player.crouching ? -105 : -365, player.crouching ? 105 : 365);

    if (player.jumpBuffer > 0) {
      if (player.grounded || player.coyote > 0) {
        player.vy = -790;
        player.grounded = false;
        player.coyote = 0;
        player.jumpBuffer = 0;
        player.jumpsUsed = 1;
        makeParticles(player.x, player.y, "#fff7e2", 8, 110, 4);
        playSound("jump");
      } else if (game.character.ability === "doubleJump" && player.jumpsUsed < 2) {
        player.vy = -730;
        player.jumpBuffer = 0;
        player.jumpsUsed = 2;
        player.skillFlash = 0.4;
        makeParticles(player.x, player.y - 18, game.character.accent, 20, 190, 5);
        playSound("doubleJump");
      }
    }

    const gravity = keys.down && !player.grounded ? 3100 : 2180;
    player.vy = Math.min(1120, player.vy + gravity * delta);
    player.previousY = player.y;
    player.x += player.vx * delta;
    player.y += player.vy * delta;
    player.x = clamp(player.x, 54, game.level.length - 64);

    let landingPlatform = null;
    if (player.vy >= 0) {
      game.level.platforms.forEach((platform) => {
        const left = platform.currentX - platform.w / 2;
        const right = platform.currentX + platform.w / 2;
        const withinX = player.x + player.width * 0.34 > left && player.x - player.width * 0.34 < right;
        if (
          withinX &&
          player.previousY <= platform.y + 10 &&
          player.y >= platform.y
        ) {
          landingPlatform = platform;
        }
      });
    }

    if (landingPlatform) {
      player.y = landingPlatform.y;
      player.vy = 0;
      player.grounded = true;
      player.jumpsUsed = 0;
    } else if (player.y >= GROUND_Y) {
      player.y = GROUND_Y;
      player.vy = 0;
      player.grounded = true;
      player.jumpsUsed = 0;
    } else {
      player.grounded = false;
    }

    if (player.grounded && Math.abs(player.vx) > 80) {
      player.runDustTimer -= delta;
      if (player.runDustTimer <= 0) {
        player.runDustTimer = 0.12;
        makeParticles(player.x - player.facing * 19, player.y - 2, "#fff0d7", 1, 45, 3);
      }
    }

    game.level.platforms.forEach((platform) => {
      if (!platform.moving) return;
      const half = platform.w / 2;
      if (
        player.grounded &&
        Math.abs(player.y - platform.y) < 2 &&
        player.x > platform.currentX - half &&
        player.x < platform.currentX + half
      ) {
        const movement =
          Math.cos(game.elapsed * 0.001 * platform.moving.speed + platform.moving.phase) *
          platform.moving.range *
          platform.moving.speed *
          delta;
        player.x += movement;
      }
    });

    const bounds = playerBounds(player);
    let hit = false;

    game.level.obstacles.forEach((obstacle) => {
      if (obstacle.destroyed || hit) return;
      if (obstacle.type === "spikes") {
        if (overlaps(bounds, { x: obstacle.x, y: GROUND_Y - 31, w: obstacle.w, h: 26 })) {
          hit = true;
        }
      } else if (obstacle.type === "blocker") {
        if (overlaps(bounds, { x: obstacle.x - 25, y: GROUND_Y - 62, w: 50, h: 62 })) {
          hit = true;
        }
      } else if (obstacle.type === "laser") {
        if (
          isLaserActive(obstacle, game.elapsed) &&
          overlaps(bounds, {
            x: obstacle.x,
            y: GROUND_Y - obstacle.yOffset - 8,
            w: obstacle.w,
            h: 16,
          })
        ) {
          hit = true;
        }
      } else if (obstacle.type === "verticalLaser") {
        if (
          isLaserActive(obstacle, game.elapsed) &&
          overlaps(bounds, {
            x: obstacle.x - obstacle.width / 2,
            y: 150,
            w: obstacle.width,
            h: GROUND_Y - 150,
          })
        ) {
          hit = true;
        }
      } else if (obstacle.type === "saw") {
        const sawX = currentSawX(obstacle, game.elapsed);
        const sawY = GROUND_Y - obstacle.yOffset - 28;
        if (circleHitsRect(sawX, sawY, 30, bounds)) hit = true;
      }
    });
    if (hit) handleHazardHit(game);

    if (!game.completed) {
      game.level.stars.forEach((star) => {
        if (star.collected) return;
        const dx = player.x - star.x;
        const dy = player.y - 43 - star.y;
        if (dx * dx + dy * dy < 42 * 42) {
          star.collected = true;
          player.stars += 1;
          makeParticles(star.x, star.y, "#ffe37d", 17, 220, 6);
          playSound("pickup");
          ui.gameCoinCount.textContent = String(save.coins);
        }
      });
      game.level.diamonds.forEach((diamond) => {
        if (diamond.collected) return;
        const dx = player.x - diamond.x;
        const dy = player.y - 43 - diamond.y;
        if (dx * dx + dy * dy < 34 * 34) {
          collectDiamond(game, diamond);
        }
      });
    }

    const finishX = game.level.length - 115;
    if (!game.completed && player.x >= finishX) completeLevel(true);
    updateHud();
    updateOnlineRaceRanking();
    sendOnlineState(now);
  }

  function updateHud() {
    if (!currentGame) return;
    const player = currentGame.player;
    const finishX = currentGame.level.length - 115;
    const progress = clamp((player.x - 92) / (finishX - 92), 0, 1);
    const percent = Math.round(progress * 100);
    ui.mainProgressFill.style.width = `calc(${percent}% - 4px)`;
    ui.mainProgressFluff.style.left = `${percent}%`;
    ui.levelProgressText.textContent = `${percent}%`;

    const now = performance.now();
    const cooldown = Math.max(0, player.cooldownUntil - now);
    ui.skillButton.classList.toggle("cooling", cooldown > 0);
    ui.skillButton.classList.toggle(
      "disabled",
      currentGame.character.ability === "none",
    );
    if (currentGame.character.ability === "blink" && cooldown > 0) {
      ui.skillButtonLabel.textContent = `${Math.ceil(cooldown / 1000)}s`;
    } else if (currentGame.character.ability === "shatter" && cooldown > 0) {
      ui.skillButtonLabel.textContent = `${Math.ceil(cooldown / 1000)}s`;
    } else {
      configureSkillButtonLabelOnly(currentGame.character);
    }
  }

  function configureSkillButtonLabelOnly(character) {
    ui.skillButtonLabel.textContent =
      character.ability === "doubleJump"
        ? "二段跳"
        : character.ability === "none"
          ? "被动"
          : "技能";
  }

  function completeLevel(success) {
    if (!currentGame || currentGame.completed) return;
    const game = currentGame;
    game.completed = true;
    game.result = success ? "success" : "failure";
    mode = "result";
    keys.left = false;
    keys.right = false;
    keys.down = false;
    ui.touchControls.classList.add("hidden");
    ui.gameHud.classList.add("hidden");
    ui.pausePanel.classList.add("hidden");
    ui.countdownOverlay.classList.add("hidden");

    const elapsed = Math.max(1, game.elapsed);
    const collectedStars = game.player.stars;
    const totalStars = game.level.stars.length;
    let earned = 0;

    if (success) {
      const levelReward = coinsForLevel(game.levelIndex);
      const diamondReward = game.player.diamonds * 25;
      earned = levelReward + diamondReward;
      save.coins += levelReward;
      save.clears[game.level.id] = (Number(save.clears[game.level.id]) || 0) + 1;
      save.bestTimes[game.level.id] = Math.min(
        Number(save.bestTimes[game.level.id]) || Number.POSITIVE_INFINITY,
        Math.round(elapsed),
      );
      save.level = (game.levelIndex + 1) % LEVELS.length;
      persistSave();
      updateHome();
      if (game.onlineMode) sendOnline({ type: "finish" });
      makeParticles(game.player.x, GROUND_Y - 80, "#ffd75d", 65, 430, 8);
      makeParticles(game.player.x, GROUND_Y - 100, "#ff89a0", 45, 360, 7);
      playSound("finish");
    } else {
      playSound("hurt");
    }

    const rating =
      success
        ? clamp(
            1 +
              (game.player.health >= 2 ? 1 : 0) +
              (collectedStars >= Math.ceil(totalStars * 0.55) ? 1 : 0),
            1,
            3,
          )
        : 0;
    ui.resultRibbon.textContent = success ? "LEVEL CLEAR" : "TRY AGAIN";
    setText(
      ui.resultTitle,
      success
        ? game.onlineMode
          ? "冲线成功！"
          : "漂亮通关！"
        : "差一点就到啦",
    );
    setText(
      ui.resultSubtitle,
      success
        ? game.onlineMode
          ? "派对名次正在结算，好友们还在努力追赶。"
          : LEVELS[game.levelIndex].subtitle
        : "爱心用完了。再试一次，这次记住机关的节奏。",
    );
    setText(ui.resultCoinAmount, String(earned));
    const rewardRow = ui.resultPanel.querySelector(".reward-row");
    rewardRow.classList.toggle("hidden", !success);
    ui.resultPanel.querySelectorAll(".result-stars span").forEach((star, index) => {
      star.style.display = index < rating ? "" : "none";
    });

    renderResultStats(elapsed, collectedStars, totalStars);
    setText(ui.retryButton, success ? "再玩一次" : "重新挑战");
    ui.nextLevelButton.classList.toggle("hidden", !success || game.onlineMode);
    setText(
      ui.nextLevelButton,
      game.levelIndex === LEVELS.length - 1 ? "再闯一轮 →" : "下一关 →",
    );
    ui.resultPanel.classList.remove("hidden");
  }

  function renderResultStats(elapsed, collectedStars, totalStars) {
    if (!currentGame) return;
    ui.resultStats.replaceChildren();
    const addStat = (label, value) => {
      const wrapper = document.createElement("div");
      wrapper.className = "result-stat";
      const small = document.createElement("small");
      small.textContent = label;
      const strong = document.createElement("strong");
      strong.textContent = value;
      wrapper.append(small, strong);
      ui.resultStats.append(wrapper);
    };
    addStat("用时", formatTime(elapsed));
    addStat("收集", `${collectedStars} / ${totalStars}`);
    addStat("钻石", `${currentGame.player.diamonds} / 2`);
    if (currentGame.onlineMode) {
      addStat(
        "派对名次",
        online.selfFinishPosition ? `第 ${online.selfFinishPosition} 名` : "结算中",
      );
    }
  }

  function resolveOnlineServerUrl() {
    let configured = ui.onlineServerInput.value.trim();
    try {
      configured = configured || localStorage.getItem(ONLINE_SERVER_KEY) || "";
    } catch {
      // Ignore storage restrictions.
    }
    if (configured) {
      if (/^https?:\/\//i.test(configured)) {
        configured = configured.replace(/^http/i, "ws");
      } else if (!/^wss?:\/\//i.test(configured)) {
        configured = `ws://${configured}`;
      }
      return configured.replace(/\/+$/, "");
    }
    if (window.location.protocol === "file:") return "";
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    return `${protocol}//${window.location.host}`;
  }

  function connectOnline() {
    if (online.socket?.readyState === WebSocket.OPEN) {
      setConnectionState("online");
      return Promise.resolve();
    }
    const serverUrl = resolveOnlineServerUrl();
    if (!serverUrl) {
      setConnectionState("offline");
      showToast("安装版联机前请填写 Windows 主机的局域网地址");
      return Promise.reject(new Error("server URL missing"));
    }
    if (online.connecting && online.connectPromise) return online.connectPromise;
    online.connecting = true;
    setConnectionState("connecting");

    online.connectPromise = new Promise((resolve, reject) => {
      let settled = false;
      try {
        online.intentionallyClosing = false;
        const socket = new WebSocket(serverUrl);
        online.socket = socket;

        socket.addEventListener("open", () => {
          settled = true;
          online.connecting = false;
          online.connected = true;
          setConnectionState("online");
          resolve();
        });
        socket.addEventListener("message", (event) => {
          try {
            handleOnlineMessage(JSON.parse(event.data));
          } catch {
            showToast("收到了一条无法识别的联机消息");
          }
        });
        socket.addEventListener("error", () => {
          if (!settled) {
            settled = true;
            online.connecting = false;
            setConnectionState("offline");
            reject(new Error("connection failed"));
          }
        });
        socket.addEventListener("close", () => {
          const wasConnected = online.connected;
          online.connected = false;
          online.connecting = false;
          setConnectionState("offline");
          if (!settled) {
            settled = true;
            reject(new Error("connection closed"));
          }
          if (online.roomCode && !online.intentionallyClosing) {
            online.roomCode = null;
            online.selfId = null;
            online.room = null;
            online.remoteStates.clear();
            online.remoteVisuals.clear();
            if (mode === "online") {
              ui.lobbyPanel.classList.add("hidden");
              ui.onlineJoinPanel.classList.remove("hidden");
            }
            if (wasConnected) showToast("与派对的连接断开了，请重新加入");
          }
        });
        window.setTimeout(() => {
          if (!settled && socket.readyState !== WebSocket.OPEN) {
            socket.close();
          }
        }, 8000);
      } catch (error) {
        online.connecting = false;
        setConnectionState("offline");
        reject(error);
      }
    });
    return online.connectPromise;
  }

  function sendOnline(message) {
    if (!online.socket || online.socket.readyState !== WebSocket.OPEN) return false;
    online.socket.send(JSON.stringify(message));
    return true;
  }

  function handleOnlineMessage(message) {
    if (!message || typeof message !== "object") return;
    switch (message.type) {
      case "joined":
        online.roomCode = message.roomCode;
        online.selfId = message.id;
        ui.onlineJoinPanel.classList.add("hidden");
        ui.lobbyPanel.classList.remove("hidden");
        break;
      case "room_update":
        online.room = message;
        online.roomCode = message.code;
        if (mode === "online" && !currentGame) {
          ui.onlineJoinPanel.classList.add("hidden");
          ui.lobbyPanel.classList.remove("hidden");
          renderLobby();
        }
        if (mode === "playing" && message.status === "lobby") {
          beginLevel(message.level, { onlineMode: true });
        }
        break;
      case "room_start":
        if (currentGame?.onlineMode && mode !== "online") return;
        beginLevel(message.level, {
          onlineMode: true,
          startedAt: message.startedAt,
        });
        showToast("派对出发！好友们正在同步位置");
        break;
      case "player_state":
        if (message.state?.id && message.state.id !== online.selfId) {
          online.remoteStates.set(message.state.id, message.state);
          if (!online.remoteVisuals.has(message.state.id)) {
            const meta = online.room?.players?.find((player) => player.id === message.state.id);
            online.remoteVisuals.set(message.state.id, {
              ...message.state,
              name: meta?.name || "毛球",
            });
          }
        }
        break;
      case "player_finished":
        if (message.id === online.selfId) {
          online.selfFinishPosition = message.position;
          if (currentGame?.completed) {
            renderResultStats(
              currentGame.elapsed,
              currentGame.player.stars,
              currentGame.level.stars.length,
            );
          }
        } else {
          showToast(`${message.name} 第 ${message.position} 个冲线！`);
        }
        break;
      case "system":
        showToast(message.message);
        break;
      case "room_reset":
        online.remoteStates.clear();
        online.remoteVisuals.clear();
        break;
      case "error":
        showToast(message.message || "联机操作失败");
        ui.createRoomButton.disabled = false;
        ui.joinRoomButton.disabled = false;
        break;
      default:
        break;
    }
  }

  async function createOnlineRoom() {
    const name = playerName();
    ui.playerNameInput.value = name;
    try {
      localStorage.setItem(NAME_KEY, name);
    } catch {
      // Ignore storage restrictions.
    }
    ui.createRoomButton.disabled = true;
    try {
      await connectOnline();
      sendOnline({
        type: "create",
        name,
        character: save.selected,
        level: save.level,
      });
    } catch {
      showToast("无法连接联机服务，请检查网络后重试");
    } finally {
      ui.createRoomButton.disabled = false;
    }
  }

  async function joinOnlineRoom() {
    const code = ui.roomCodeInput.value.trim().toUpperCase();
    if (code.length !== 5) {
      showToast("请输入 5 位房间码");
      ui.roomCodeInput.focus();
      return;
    }
    const name = playerName();
    ui.playerNameInput.value = name;
    ui.joinRoomButton.disabled = true;
    try {
      await connectOnline();
      sendOnline({
        type: "join",
        code,
        name,
        character: save.selected,
      });
    } catch {
      showToast("无法连接联机服务，请检查网络后重试");
    } finally {
      ui.joinRoomButton.disabled = false;
    }
  }

  function leaveOnlineRoom(sendLeave = true) {
    if (sendLeave && online.roomCode) sendOnline({ type: "leave" });
    online.roomCode = null;
    online.selfId = null;
    online.room = null;
    online.remoteStates.clear();
    online.remoteVisuals.clear();
    online.selfFinishPosition = null;
    if (mode === "online") {
      ui.onlineJoinPanel.classList.remove("hidden");
      ui.lobbyPanel.classList.add("hidden");
    }
  }

  async function copyRoomCode() {
    const code = online.roomCode || ui.lobbyRoomCode.textContent;
    if (!code || code === "-----") return;
    try {
      await navigator.clipboard.writeText(code);
      showToast(`房间码 ${code} 已复制`);
    } catch {
      showToast(`房间码：${code}`);
    }
  }

  function sendOnlineState(now) {
    if (!currentGame?.onlineMode || !online.roomCode) return;
    if (now - currentGame.lastNetSend < 76) return;
    currentGame.lastNetSend = now;
    const player = currentGame.player;
    sendOnline({
      type: "state",
      state: {
        x: Math.round(player.x * 10) / 10,
        y: Math.round(player.y * 10) / 10,
        vx: Math.round(player.vx),
        vy: Math.round(player.vy),
        facing: player.facing,
        crouching: player.crouching,
        doubleJumping: player.jumpsUsed > 1,
        character: currentGame.character.id,
        hearts: player.health,
        progress: clamp(
          (player.x - 92) / (currentGame.level.length - 115 - 92),
          0,
          1,
        ),
      },
    });
  }

  function updateRemoteVisuals(delta) {
    const smoothing = Math.min(1, delta * 13);
    online.remoteStates.forEach((state, id) => {
      const visual = online.remoteVisuals.get(id) || {
        x: state.x,
        y: state.y,
        vx: 0,
        vy: 0,
        facing: 1,
        crouching: false,
        character: "mochi",
        name: "毛球",
        hearts: 3,
        progress: 0,
      };
      visual.x = lerp(visual.x, state.x, smoothing);
      visual.y = lerp(visual.y, state.y, smoothing);
      visual.vx = state.vx;
      visual.vy = state.vy;
      visual.facing = state.facing;
      visual.crouching = state.crouching;
      visual.character = state.character;
      visual.hearts = state.hearts;
      visual.progress = state.progress;
      const meta = online.room?.players?.find((player) => player.id === id);
      if (meta) visual.name = meta.name;
      online.remoteVisuals.set(id, visual);
    });

    online.remoteVisuals.forEach((visual, id) => {
      if (!online.remoteStates.has(id)) visual.x += visual.vx * delta;
    });
  }

  function updateOnlineRaceRanking() {
    const showRanking = Boolean(currentGame?.onlineMode && online.roomCode);
    ui.raceRanking.classList.toggle("hidden", !showRanking);
    if (!showRanking || !currentGame) return;

    const finishX = currentGame.level.length - 115;
    const racers = [
      {
        id: online.selfId,
        character: currentGame.character,
        name: "你",
        progress: clamp((currentGame.player.x - 92) / (finishX - 92), 0, 1),
      },
      ...Array.from(online.remoteVisuals.entries()).map(([id, visual]) => ({
        id,
        character: getCharacter(visual.character),
        name: visual.name,
        progress: visual.progress || 0,
      })),
    ].sort((left, right) => right.progress - left.progress);

    ui.raceRanking.replaceChildren();
    racers.forEach((racer, index) => {
      const badge = document.createElement("span");
      badge.className = "race-player";
      badge.style.setProperty("--tint", racer.character.tint);
      badge.dataset.rank = String(index + 1);
      badge.title = `${racer.name} · 第 ${index + 1} 名`;
      badge.textContent = racer.character.emoji;
      ui.raceRanking.append(badge);
    });
  }

  function drawCloud(x, y, scale, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, 42 * scale, 22 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 31 * scale, y + 5 * scale, 25 * scale, 17 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 31 * scale, y + 6 * scale, 30 * scale, 18 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 6 * scale, y - 16 * scale, 27 * scale, 24 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawHills(level, camera, time) {
    const backOffset = -((camera * 0.18) % 600);
    ctx.save();
    ctx.fillStyle = level.hillBack;
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.moveTo(-620 + backOffset, GROUND_Y + 15);
    for (let x = -620; x <= VIEW_WIDTH + 700; x += 50) {
      const worldX = x - backOffset;
      const y = 378 + Math.sin(worldX * 0.0041) * 48 + Math.sin(worldX * 0.008) * 18;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(VIEW_WIDTH + 700, GROUND_Y + 20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    const frontOffset = -((camera * 0.34 + 140) % 470);
    ctx.save();
    ctx.fillStyle = level.hillFront;
    ctx.globalAlpha = 0.58;
    ctx.beginPath();
    ctx.moveTo(-500 + frontOffset, GROUND_Y + 20);
    for (let x = -500; x <= VIEW_WIDTH + 600; x += 40) {
      const worldX = x - frontOffset;
      const y = 449 + Math.sin(worldX * 0.0063 + 1.4) * 35;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(VIEW_WIDTH + 600, GROUND_Y + 20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = "#fff";
    const drift = (time * 7 - camera * 0.45) % 1600;
    for (let index = -1; index < 5; index += 1) {
      const x = index * 390 + drift;
      drawCloud(x, 190 + (index % 3) * 83, 1.2 + (index % 2) * 0.3, "#ffffff", 0.6);
    }
    ctx.restore();
  }

  function drawBackground(level, camera, time) {
    const detail = qualityProfile().decoration;
    const gradient = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
    gradient.addColorStop(0, level.skyTop);
    gradient.addColorStop(0.74, level.skyBottom);
    gradient.addColorStop(1, level.skyBottom);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

    const sunX = 1050 - camera * 0.035;
    const sunY = 132;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 142);
    sunGlow.addColorStop(0, `${level.sun}ee`);
    sunGlow.addColorStop(0.45, `${level.sun}66`);
    sunGlow.addColorStop(1, `${level.sun}00`);
    ctx.fillStyle = sunGlow;
    ctx.fillRect(sunX - 150, sunY - 150, 300, 300);
    ctx.fillStyle = level.sun;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 53, 0, Math.PI * 2);
    ctx.fill();

    if (level.id === "starlight-factory") {
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,.72)";
      for (let index = 0; index < Math.round(40 * detail); index += 1) {
        const x = ((index * 173 - camera * 0.08) % 1400 + 1400) % 1400 - 60;
        const y = 38 + ((index * 97) % 300);
        const radius = 1.4 + (index % 3) * 0.7;
        ctx.globalAlpha = 0.38 + Math.sin(time * 2 + index) * 0.24;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawHills(level, camera, time);

    const cloudDrift = -((camera * 0.13 + time * 3) % 1450);
    drawCloud(cloudDrift + 110, 142, 1.35, "#ffffff", 0.72);
    drawCloud(cloudDrift + 540, 225, 0.8, "#ffffff", 0.55);
    if (save.quality !== "low") {
      drawCloud(cloudDrift + 960, 120, 1.05, "#ffffff", 0.68);
      drawCloud(cloudDrift + 1330, 260, 0.68, "#ffffff", 0.48);
    }

    ctx.save();
    ctx.translate(-camera, 0);
    ctx.fillStyle = level.ground;
    ctx.fillRect(camera - 50, GROUND_Y, VIEW_WIDTH + 100, VIEW_HEIGHT - GROUND_Y);

    ctx.fillStyle = level.grass;
    ctx.beginPath();
    ctx.moveTo(camera - 50, GROUND_Y + 2);
    for (let x = camera - 50; x < camera + VIEW_WIDTH + 80; x += 28) {
      const top = GROUND_Y - 5 - Math.sin(x * 0.035) * 4;
      ctx.lineTo(x, top);
      ctx.lineTo(x + 14, GROUND_Y + 2);
    }
    ctx.lineTo(camera + VIEW_WIDTH + 80, GROUND_Y + 20);
    ctx.lineTo(camera - 50, GROUND_Y + 20);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = level.groundDark;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 3;
    for (let x = camera - 70; x < camera + VIEW_WIDTH + 90; x += 112) {
      ctx.beginPath();
      ctx.moveTo(x, GROUND_Y + 44);
      ctx.lineTo(x + 25, GROUND_Y + 31);
      ctx.lineTo(x + 53, GROUND_Y + 49);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const flowerSpacing = save.quality === "low" ? 520 : 285;
    const firstFlower = Math.floor(camera / flowerSpacing) * flowerSpacing - flowerSpacing;
    for (let x = firstFlower; x < camera + VIEW_WIDTH + flowerSpacing; x += flowerSpacing) {
      const variant = Math.abs(Math.floor(x / flowerSpacing)) % 3;
      const color = [level.accent, "#fff5ba", "#ffffff"][variant];
      ctx.fillStyle = color;
      for (let petal = 0; petal < 5; petal += 1) {
        const angle = (petal / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(
          x + Math.cos(angle) * 8,
          GROUND_Y - 10 + Math.sin(angle) * 8,
          5,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.fillStyle = "#ffd55d";
      ctx.beginPath();
      ctx.arc(x, GROUND_Y - 10, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawStarShape(x, y, radius, points = 5) {
    ctx.beginPath();
    for (let index = 0; index < points * 2; index += 1) {
      const angle = (index * Math.PI) / points - Math.PI / 2;
      const length = index % 2 === 0 ? radius : radius * 0.45;
      const px = x + Math.cos(angle) * length;
      const py = y + Math.sin(angle) * length;
      if (index === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawPlatform(platform, level) {
    const half = platform.w / 2;
    const x = platform.currentX;
    ctx.save();
    ctx.shadowColor = "rgba(77, 44, 60, .16)";
    ctx.shadowBlur = 13;
    ctx.shadowOffsetY = 7;
    ctx.fillStyle =
      level.id === "starlight-factory"
        ? "#937fb2"
        : level.id === "candy-cloud"
          ? "#ffd8e3"
          : "#fff4dd";
    roundedRectPath(ctx, x - half, platform.y, platform.w, platform.h + 7, 9);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = level.grass;
    roundedRectPath(ctx, x - half + 3, platform.y + 2, platform.w - 6, 6, 4);
    ctx.fill();
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = "#fff";
    roundedRectPath(ctx, x - half + 10, platform.y + 9, platform.w - 20, 3, 3);
    ctx.fill();
    ctx.restore();
  }

  function drawCollectibleStar(star, time) {
    if (star.collected) return;
    const bob = Math.sin(time * 3 + star.phase) * 5;
    ctx.save();
    ctx.translate(star.x, star.y + bob);
    ctx.rotate(Math.sin(time * 1.4 + star.phase) * 0.11);
    ctx.shadowColor = "rgba(255, 211, 70, .75)";
    ctx.shadowBlur = 18;
    ctx.fillStyle = "#ffdc65";
    ctx.strokeStyle = "#fff7c6";
    ctx.lineWidth = 4;
    drawStarShape(0, 0, 18);
    ctx.fill();
    ctx.stroke();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "rgba(255,255,255,.75)";
    ctx.beginPath();
    ctx.arc(-5, -6, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawDiamond(diamond, time) {
    if (diamond.collected) return;
    const twinkle = 0.72 + Math.sin(time * 3.2 + diamond.phase) * 0.28;
    ctx.save();
    ctx.translate(diamond.x, diamond.y);
    ctx.rotate(Math.sin(time * 1.1 + diamond.phase) * 0.14);
    ctx.shadowColor = "rgba(110, 214, 255, .88)";
    ctx.shadowBlur = 14 * twinkle;
    ctx.fillStyle = "#80e4ff";
    ctx.strokeStyle = "#f5ffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(9, -3);
    ctx.lineTo(0, 12);
    ctx.lineTo(-9, -3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "rgba(255,255,255,.8)";
    ctx.beginPath();
    ctx.moveTo(-4, -5);
    ctx.lineTo(1, -7);
    ctx.lineTo(-1, 1);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.8)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-12, -10);
    ctx.lineTo(-8, -10);
    ctx.moveTo(-10, -12);
    ctx.lineTo(-10, -8);
    ctx.stroke();
    ctx.restore();
  }

  function drawSpikes(obstacle, level) {
    const count = Math.max(2, Math.ceil(obstacle.w / 30));
    const width = obstacle.w / count;
    ctx.save();
    ctx.fillStyle = level.groundDark;
    roundedRectPath(ctx, obstacle.x - 5, GROUND_Y - 9, obstacle.w + 10, 10, 4);
    ctx.fill();
    for (let index = 0; index < count; index += 1) {
      const left = obstacle.x + index * width;
      const gradient = ctx.createLinearGradient(left, GROUND_Y, left, GROUND_Y - 38);
      gradient.addColorStop(0, "#a76d76");
      gradient.addColorStop(0.55, "#e4a0a1");
      gradient.addColorStop(1, "#fff4ee");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(left + 2, GROUND_Y - 5);
      ctx.lineTo(left + width / 2, GROUND_Y - 34);
      ctx.lineTo(left + width - 2, GROUND_Y - 5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBlocker(obstacle, time) {
    if (obstacle.destroyed) return;
    const x = obstacle.x - 25;
    const y = GROUND_Y - 62;
    ctx.save();
    ctx.shadowColor = "rgba(77, 44, 60, .2)";
    ctx.shadowBlur = 13;
    ctx.shadowOffsetY = 8;
    const gradient = ctx.createLinearGradient(x, y, x + 50, y + 62);
    gradient.addColorStop(0, "#e6aa5f");
    gradient.addColorStop(1, "#b97742");
    ctx.fillStyle = gradient;
    roundedRectPath(ctx, x, y, 50, 62, 9);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(104, 58, 35, .35)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.14)";
    ctx.fillRect(x + 6, y + 8, 38, 3);
    ctx.fillStyle = "#fff0a8";
    drawStarShape(obstacle.x, y + 31 + Math.sin(time * 2) * 1.5, 12);
    ctx.fill();
    ctx.fillStyle = "#75513d";
    ctx.beginPath();
    ctx.arc(obstacle.x - 11, y + 45, 2.3, 0, Math.PI * 2);
    ctx.arc(obstacle.x + 11, y + 45, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawLaser(obstacle, elapsed, time) {
    const active = isLaserActive(obstacle, elapsed);
    const y = GROUND_Y - obstacle.yOffset;
    const startX = obstacle.x;
    const endX = obstacle.x + obstacle.w;
    ctx.save();
    [
      [startX, y],
      [endX, y],
    ].forEach(([x, baseY]) => {
      const gradient = ctx.createLinearGradient(0, baseY - 18, 0, baseY + 18);
      gradient.addColorStop(0, "#f7b9d7");
      gradient.addColorStop(0.5, "#a87fd7");
      gradient.addColorStop(1, "#795dae");
      ctx.fillStyle = gradient;
      roundedRectPath(ctx, x - 7, baseY - 18, 14, 36, 7);
      ctx.fill();
      ctx.fillStyle = "#fff4ff";
      ctx.beginPath();
      ctx.arc(x, baseY, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    if (active) {
      ctx.shadowColor = "#ff527f";
      ctx.shadowBlur = 24;
      ctx.strokeStyle = "rgba(255, 79, 123, .32)";
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(startX, y);
      ctx.lineTo(endX, y);
      ctx.stroke();
      ctx.strokeStyle = "#ff91a8";
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.shadowBlur = 8;
      ctx.strokeStyle = "#fff5ef";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.shadowColor = "transparent";
      const pulse = (time * 190) % 34;
      for (let x = startX + pulse; x < endX; x += 34) {
        ctx.fillStyle = "rgba(255,255,255,.78)";
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.setLineDash([9, 11]);
      ctx.strokeStyle = "rgba(255,255,255,.6)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX, y);
      ctx.lineTo(endX, y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(92,63,92,.66)";
      roundedRectPath(ctx, (startX + endX) / 2 - 42, y - 14, 84, 28, 14);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = '900 10px "Fluff Display", "YouYuan", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("稍等半秒", (startX + endX) / 2, y + 4);
    }
    ctx.restore();
  }

  function drawVerticalLaser(obstacle, elapsed, time) {
    const active = isLaserActive(obstacle, elapsed);
    const top = 146;
    const bottom = GROUND_Y - 4;
    ctx.save();
    [top, bottom].forEach((y) => {
      ctx.fillStyle = "#8a75b6";
      roundedRectPath(ctx, obstacle.x - 12, y - 9, 24, 18, 8);
      ctx.fill();
      ctx.fillStyle = "#ffe8ff";
      ctx.beginPath();
      ctx.arc(obstacle.x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
    if (active) {
      ctx.shadowColor = "#ff597f";
      ctx.shadowBlur = 26;
      ctx.strokeStyle = "rgba(255, 80, 122, .34)";
      ctx.lineWidth = obstacle.width + 9;
      ctx.beginPath();
      ctx.moveTo(obstacle.x, top);
      ctx.lineTo(obstacle.x, bottom);
      ctx.stroke();
      ctx.strokeStyle = "#ff98ac";
      ctx.lineWidth = obstacle.width - 6;
      ctx.stroke();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.shadowColor = "transparent";
      const pulseY = top + ((time * 230) % (bottom - top));
      ctx.fillStyle = "#fff7fb";
      ctx.beginPath();
      ctx.arc(obstacle.x, pulseY, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.setLineDash([7, 12]);
      ctx.strokeStyle = "rgba(255,255,255,.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(obstacle.x, top);
      ctx.lineTo(obstacle.x, bottom);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function drawSaw(obstacle, elapsed) {
    const x = currentSawX(obstacle, elapsed);
    const y = GROUND_Y - obstacle.yOffset - 28;
    const rotation = elapsed * 0.0045;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.shadowColor = "rgba(71, 49, 71, .26)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 7;
    ctx.fillStyle = "#bd7e9e";
    ctx.beginPath();
    for (let index = 0; index < 24; index += 1) {
      const angle = (index / 24) * Math.PI * 2;
      const radius = index % 2 === 0 ? 34 : 27;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      if (index === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "#e7b4c7";
    ctx.beginPath();
    ctx.arc(0, 0, 23, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#7a5c76";
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawObstacles(level, elapsed, time) {
    level.obstacles.forEach((obstacle) => {
      if (obstacle.destroyed) return;
      if (obstacle.type === "spikes") drawSpikes(obstacle, level);
      if (obstacle.type === "blocker") drawBlocker(obstacle, time);
      if (obstacle.type === "laser") drawLaser(obstacle, elapsed, time);
      if (obstacle.type === "verticalLaser") drawVerticalLaser(obstacle, elapsed, time);
      if (obstacle.type === "saw") drawSaw(obstacle, elapsed);
    });
  }

  function drawFinish(level, time) {
    const x = level.length - 73;
    ctx.save();
    ctx.fillStyle = "rgba(92, 55, 70, .14)";
    ctx.beginPath();
    ctx.ellipse(x, GROUND_Y + 3, 55, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#fff9e9";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x - 43, GROUND_Y);
    ctx.lineTo(x - 43, GROUND_Y - 145);
    ctx.moveTo(x + 43, GROUND_Y);
    ctx.lineTo(x + 43, GROUND_Y - 145);
    ctx.stroke();
    ctx.strokeStyle = "#e88b9f";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#ff7187";
    ctx.beginPath();
    ctx.moveTo(x - 40, GROUND_Y - 145);
    ctx.quadraticCurveTo(x, GROUND_Y - 188, x + 40, GROUND_Y - 145);
    ctx.lineTo(x + 40, GROUND_Y - 135);
    ctx.quadraticCurveTo(x, GROUND_Y - 175, x - 40, GROUND_Y - 135);
    ctx.closePath();
    ctx.fill();

    const wave = Math.sin(time * 3) * 4;
    ctx.fillStyle = "#fff3bb";
    roundedRectPath(ctx, x - 27, GROUND_Y - 128 + wave, 54, 30, 8);
    ctx.fill();
    ctx.fillStyle = "#8b5966";
    ctx.font = '1000 14px "Fluff Display", "YouYuan", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("FINISH", x, GROUND_Y - 108 + wave);

    for (let index = 0; index < 6; index += 1) {
      const angle = time * 1.8 + index;
      const px = x + Math.cos(angle) * 58;
      const py = GROUND_Y - 100 + Math.sin(angle * 1.3) * 76;
      ctx.fillStyle = index % 2 ? "#ffe06c" : "#fff";
      drawStarShape(px, py, 4);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCharacter(character, options = {}) {
    const {
      x = 0,
      y = GROUND_Y,
      facing = 1,
      vx = 0,
      vy = 0,
      grounded = true,
      crouching = false,
      scale = 1,
      time = sceneTime,
      label = "",
      isRemote = false,
      invulnerable = 0,
      skillFlash = 0,
      phase = 0,
      alpha = 1,
      motionSpeed = 1,
    } = options;

    const animationTime = time * motionSpeed;
    const moving = Math.abs(vx) > 35;
    const speedRatio = clamp(Math.abs(vx) / 365, 0, 1);
    const bob = grounded ? Math.abs(Math.sin(animationTime * (5.5 + speedRatio * 4) + phase)) * 3 : 0;
    const tilt = grounded ? clamp(vx / 1650, -0.16, 0.16) : clamp(vx / 1800, -0.2, 0.2);
    const squishX = crouching ? 1.08 : grounded ? 1 + Math.sin(animationTime * 6 + phase) * 0.012 : 0.96;
    const squishY = crouching ? 0.62 : grounded ? 1 - Math.sin(animationTime * 6 + phase) * 0.012 : 1.04;
    let displayAlpha = alpha;
    if (invulnerable > 0) displayAlpha *= 0.46 + Math.abs(Math.sin(time * 22)) * 0.54;

    ctx.save();
    ctx.globalAlpha = alpha * 0.15;
    ctx.fillStyle = "#5e4051";
    ctx.beginPath();
    ctx.ellipse(x, GROUND_Y + 4, 34 * scale, 9 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = displayAlpha;
    ctx.translate(x, y - bob);
    ctx.rotate(tilt);
    ctx.scale(facing * scale * squishX, scale * squishY);

    if (skillFlash > 0) {
      ctx.save();
      ctx.globalAlpha = skillFlash * 0.45;
      ctx.strokeStyle = character.accent;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, -47, 50 + (1 - skillFlash) * 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Feet and arms.
    ctx.fillStyle = character.accent;
    const stride = moving ? Math.sin(animationTime * 14 + phase) * 7 * speedRatio : 0;
    ctx.beginPath();
    ctx.ellipse(-15 + stride, -5, grounded ? 13 : 11, 8, -0.18, 0, Math.PI * 2);
    ctx.ellipse(16 - stride, -5, grounded ? 13 : 11, 8, 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = character.fur;
    ctx.beginPath();
    ctx.ellipse(-34, -37 + stride * 0.2, 11, 16, -0.5, 0, Math.PI * 2);
    ctx.ellipse(34, -37 - stride * 0.2, 11, 16, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Ears and crowns sit behind the fluffy head.
    if (character.ears === "rabbit") {
      ctx.fillStyle = character.fur;
      ctx.strokeStyle = "rgba(69,185,151,.34)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(-22, -109, 13, 42, -0.14, 0, Math.PI * 2);
      ctx.ellipse(22, -112, 13, 44, 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ffb6c7";
      ctx.beginPath();
      ctx.ellipse(-22, -111, 5, 28, -0.14, 0, Math.PI * 2);
      ctx.ellipse(22, -114, 5, 29, 0.16, 0, Math.PI * 2);
      ctx.fill();
    } else if (character.ears === "cat") {
      ctx.fillStyle = character.fur;
      ctx.beginPath();
      ctx.moveTo(-34, -79);
      ctx.lineTo(-39, -112);
      ctx.quadraticCurveTo(-18, -101, -4, -86);
      ctx.closePath();
      ctx.moveTo(34, -79);
      ctx.lineTo(39, -112);
      ctx.quadraticCurveTo(18, -101, 4, -86);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#eaa4c6";
      ctx.beginPath();
      ctx.moveTo(-28, -90);
      ctx.lineTo(-32, -104);
      ctx.lineTo(-17, -94);
      ctx.closePath();
      ctx.moveTo(28, -90);
      ctx.lineTo(32, -104);
      ctx.lineTo(17, -94);
      ctx.closePath();
      ctx.fill();
    } else if (character.ears === "dragon") {
      ctx.fillStyle = character.accent;
      ctx.beginPath();
      ctx.moveTo(-31, -79);
      ctx.quadraticCurveTo(-51, -110, -20, -99);
      ctx.closePath();
      ctx.moveTo(31, -79);
      ctx.quadraticCurveTo(51, -110, 20, -99);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffcb55";
      drawStarShape(0, -105, 17);
      ctx.fill();
    } else {
      ctx.fillStyle = character.fur;
      ctx.beginPath();
      ctx.arc(-29, -79, 16, 0, Math.PI * 2);
      ctx.arc(29, -79, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    // A fluffy silhouette made from overlapping circles.
    ctx.fillStyle = character.fur;
    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(
        Math.cos(angle) * 35,
        -48 + Math.sin(angle) * 35,
        12.5,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    const bodyGradient = ctx.createRadialGradient(-13, -65, 5, 0, -48, 49);
    bodyGradient.addColorStop(0, character.furLight);
    bodyGradient.addColorStop(0.64, character.fur);
    bodyGradient.addColorStop(1, character.fur);
    ctx.fillStyle = bodyGradient;
    ctx.beginPath();
    ctx.ellipse(0, -49, 38, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tiny scarf / bow accessory.
    if (character.id === "nova") {
      ctx.fillStyle = "#7566d0";
      roundedRectPath(ctx, -32, -35, 64, 10, 5);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(24, -30);
      ctx.lineTo(50, -23);
      ctx.lineTo(30, -16);
      ctx.closePath();
      ctx.fill();
    } else if (character.id === "mint") {
      ctx.fillStyle = "#ff8ea8";
      ctx.beginPath();
      ctx.arc(-35, -45, 8, 0, Math.PI * 2);
      ctx.arc(-46, -38, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (character.id === "mochi") {
      ctx.fillStyle = "#fff4c9";
      ctx.beginPath();
      ctx.arc(25, -84, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Face.
    const blink = Math.sin(animationTime * 1.4 + phase) > 0.985;
    ctx.fillStyle = "#573b48";
    if (blink) {
      ctx.strokeStyle = "#573b48";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-18, -56);
      ctx.lineTo(-8, -56);
      ctx.moveTo(8, -56);
      ctx.lineTo(18, -56);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse(-13, -56, 4.4, 6, 0, 0, Math.PI * 2);
      ctx.ellipse(13, -56, 4.4, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(-11.5, -58, 1.4, 0, Math.PI * 2);
      ctx.arc(14.5, -58, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "rgba(255, 119, 143, .55)";
    ctx.beginPath();
    ctx.ellipse(-24, -44, 7, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(24, -44, 7, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#573b48";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, -45, 5, 0.18, Math.PI - 0.18);
    ctx.stroke();
    ctx.restore();

    if (label) {
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.font = '900 12px "Fluff Display", "YouYuan", sans-serif';
      const width = ctx.measureText(label).width + 20;
      ctx.fillStyle = "rgba(75, 48, 61, .72)";
      roundedRectPath(ctx, x - width / 2, y - 132 * scale, width, 23, 11);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.fillText(label, x, y - 116 * scale);
      if (isRemote) {
        ctx.fillStyle = character.accent;
        ctx.beginPath();
        ctx.arc(x, y - 140 * scale, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawParticles(cameraX = 0) {
    particles.forEach((particle) => {
      ctx.save();
      ctx.translate(particle.x - cameraX, particle.y);
      ctx.globalAlpha = clamp(particle.life / 0.5, 0, 1);
      ctx.fillStyle = particle.color;
      if (particle.shape === "star") {
        drawStarShape(0, 0, particle.size, 4);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  function drawHomeScene() {
    const level = LEVELS[0];
    const drift = 120 + Math.sin(sceneTime * 0.14) * 38;
    drawBackground(level, drift, sceneTime);
    const character = getCharacter();
    const decorative = [
      { character: CHARACTERS[1], x: 155, y: GROUND_Y + 7, scale: 0.62, phase: 1.7 },
      { character: CHARACTERS[2], x: 1110, y: GROUND_Y + 9, scale: 0.68, phase: 3.1 },
    ];
    decorative.forEach((item) => {
      drawCharacter(item.character, {
        ...item,
        time: sceneTime,
        phase: item.phase,
        vx: Math.sin(sceneTime + item.phase) * 35,
        grounded: true,
        motionSpeed: 0.48,
      });
    });
    drawCharacter(character, {
      x: 640,
      y: GROUND_Y + 15,
      scale: 1.58,
      time: sceneTime,
      vx: Math.sin(sceneTime * 1.2) * 26,
      grounded: true,
      skillFlash: 0,
      motionSpeed: 0.48,
    });
    ctx.save();
    ctx.globalAlpha = 0.78;
    ctx.fillStyle = "#fff6bd";
    for (let index = 0; index < 9; index += 1) {
      const x = 575 + Math.cos(sceneTime * 0.7 + index) * (90 + (index % 3) * 23);
      const y = 420 + Math.sin(sceneTime * 1.1 + index * 1.7) * 85;
      drawStarShape(x, y, 3 + (index % 2) * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawGameScene() {
    if (!currentGame) {
      drawHomeScene();
      return;
    }
    const game = currentGame;
    const level = game.level;
    const targetCamera = clamp(
      game.player.x - VIEW_WIDTH * 0.32,
      0,
      Math.max(0, level.length - VIEW_WIDTH),
    );
    if (mode === "playing") {
      game.cameraX = lerp(game.cameraX, targetCamera, 0.12);
    }
    drawBackground(level, game.cameraX, sceneTime);
    ctx.save();
    ctx.translate(-game.cameraX, 0);

    level.platforms.forEach((platform) => drawPlatform(platform, level));
    drawFinish(level, sceneTime);
    level.diamonds.forEach((diamond) => drawDiamond(diamond, sceneTime));
    level.stars.forEach((star) => drawCollectibleStar(star, sceneTime));
    drawObstacles(level, game.elapsed, sceneTime);

    online.remoteVisuals.forEach((visual) => {
      drawCharacter(getCharacter(visual.character), {
        x: visual.x,
        y: visual.y,
        facing: visual.facing,
        vx: visual.vx,
        vy: visual.vy,
        grounded: visual.y >= GROUND_Y - 1,
        crouching: visual.crouching,
        time: sceneTime,
        label: visual.name,
        isRemote: true,
        phase: visual.x * 0.012,
      });
    });

    const player = game.player;
    drawCharacter(game.character, {
      x: player.x,
      y: player.y,
      facing: player.facing,
      vx: player.vx,
      vy: player.vy,
      grounded: player.grounded,
      crouching: player.crouching,
      time: sceneTime,
      invulnerable: player.invulnerable,
      skillFlash: player.skillFlash,
    });
    drawParticles(0);
    ctx.restore();
  }

  function gameLoop(now) {
    requestAnimationFrame(gameLoop);
    const frameInterval = 1000 / (save.fps || 60);
    if (now - lastRenderedFrame < frameInterval - 0.55) return;
    lastRenderedFrame = now;
    const delta = Math.min(0.04, Math.max(0, (now - lastFrame) / 1000));
    lastFrame = now;
    sceneTime += delta;

    if (mode === "playing" && currentGame) {
      updateRemoteVisuals(delta);
      updateGame(delta);
    } else {
      updateParticles(delta);
    }

    beginLogicalFrame();
    if (
      mode === "home" ||
      mode === "wardrobe" ||
      mode === "online"
    ) {
      drawHomeScene();
    } else if (
      mode === "playing" ||
      mode === "paused" ||
      mode === "result"
    ) {
      drawGameScene();
    } else {
      drawHomeScene();
    }

  }

  function initialize() {
    const hasSession = restoreSession();
    applyGraphicsSettings();
    applyTouchLayout();
    updateHome();
    initializeEventListeners();
    initializeLayoutEditor();
    navigate(hasSession ? "home" : "login");
    if (!hasSession) window.setTimeout(() => ui.loginAccount.focus(), 650);
    window.setTimeout(() => {
      ui.loadingScreen.classList.add("done");
      window.setTimeout(() => ui.loadingScreen.classList.add("hidden"), 420);
    }, 520);
    requestAnimationFrame(gameLoop);

    if ("serviceWorker" in navigator && window.location.protocol === "http:") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    window.__fluffPartyDebug = {
      getSave: () => JSON.parse(JSON.stringify(save)),
      getAccount: () => currentUser,
      getLevelCount: () => LEVELS.length,
      getRewardForLevel: (levelIndex) => coinsForLevel(levelIndex),
      getDiamondRule: (levelIndex) => ({
        chance: diamondChanceForLevel(levelIndex),
        guaranteed: (Number(levelIndex) + 1) % 5 === 0,
      }),
      collectFirstDiamond: () =>
        currentGame ? collectDiamond(currentGame, currentGame.level.diamonds[0]) : false,
      teleportPlayer: (x) => {
        if (!currentGame || currentGame.completed) return false;
        currentGame.player.x = clamp(Number(x) || currentGame.player.x, 54, currentGame.level.length - 64);
        return true;
      },
      getMode: () => mode,
      getGame: () =>
        currentGame
          ? {
              levelIndex: currentGame.levelIndex,
              onlineMode: currentGame.onlineMode,
              player: { ...currentGame.player },
              diamonds: currentGame.level.diamonds.map((diamond) => ({ ...diamond })),
              completed: currentGame.completed,
            }
          : null,
      getOnline: () => ({
        connected: online.connected,
        roomCode: online.roomCode,
        selfId: online.selfId,
        room: online.room ? JSON.parse(JSON.stringify(online.room)) : null,
      }),
      beginLevel,
      navigate,
    };
  }

  initialize();
})();
