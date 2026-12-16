// Simpsons Partyhouse — Main Game Engine, Bot Homer AI, Lobby & Cartoon Renderer

(function () {
  const { LOBBY_MAP, GAME_MAPS, getMapById } = window.PartyMaps;
  const SFX = window.PartyAudio;
  const BART_SHIRTS = window.BART_SHIRTS || ["#ff5a36"];

  const ROUND_DURATION = 105; // seconds
  const LOBBY_DURATION = 60;  // 1 minute intermission between rounds
  const ROUND_END_DURATION = 4.6;
  const PLAYER_RADIUS = 18;
  const HOMER_RADIUS = 23;

  const BART_QUIPS = ["AY CARAMBA!", "EAT MY SHORTS!", "DON'T HAVE A COW!", "EL BARTO WAS HERE!", "COWABUNGA!"];
  const HOMER_QUIPS = ["WHY YOU LITTLE!", "GET BACK HERE!", "D'OH!", "MMM... DONUTS!", "WOO-HOO!"];

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  // UI Elements
  const titleScreen = document.getElementById("title-screen");
  const nameInput = document.getElementById("player-name-input");
  const shirtPicker = document.getElementById("shirt-picker");
  const btnQuickPlay = document.getElementById("btn-quick-play");
  const btnPlaySolo = document.getElementById("btn-play-solo");
  const btnBrowseServers = document.getElementById("btn-browse-servers");
  const btnTitleShop = document.getElementById("btn-title-shop");
  const titleNetDot = document.getElementById("title-net-dot");
  const titleNetStatus = document.getElementById("title-net-status");
  const titleServerCount = document.getElementById("title-server-count");

  const serverModal = document.getElementById("server-modal");
  const modalNetStatus = document.getElementById("modal-net-status");
  const btnCloseServers = document.getElementById("btn-close-servers");
  const newServerName = document.getElementById("new-server-name");
  const newServerMax = document.getElementById("new-server-max");
  const btnCreateServer = document.getElementById("btn-create-server");
  const btnRefreshServers = document.getElementById("btn-refresh-servers");
  const serverListEl = document.getElementById("server-list");

  const hudTopCenter = document.getElementById("hud-top-center");
  const hudTopLeft = document.getElementById("hud-top-left");
  const hudTopRight = document.getElementById("hud-top-right");
  const hudAbilities = document.getElementById("hud-abilities");
  const chatContainer = document.getElementById("chat-container");
  const spectateBar = document.getElementById("spectate-bar");

  const phaseBadge = document.getElementById("phase-badge");
  const phaseTimer = document.getElementById("phase-timer");
  const phaseMap = document.getElementById("phase-map");
  const hudAliveText = document.getElementById("hud-alive-text");
  const hudPranksText = document.getElementById("hud-pranks-text");
  const hudHomerText = document.getElementById("hud-homer-text");
  const hudServerPill = document.getElementById("hud-server-pill");
  const hudRoleBanner = document.getElementById("hud-role-banner");
  const hudRoleIcon = document.getElementById("hud-role-icon");
  const hudRoleName = document.getElementById("hud-role-name");
  const hudHpHearts = document.getElementById("hud-hp-hearts");
  const staminaFill = document.getElementById("stamina-fill");
  const hudPlayerCount = document.getElementById("hud-player-count");
  const hudPlayerList = document.getElementById("hud-player-list");

  const btnHudShop = document.getElementById("btn-hud-shop");
  const hudCoinsText = document.getElementById("hud-coins-text");
  const btnHudServers = document.getElementById("btn-hud-servers");
  const shopModal = document.getElementById("shop-modal");
  const btnCloseShop = document.getElementById("btn-close-shop");
  const shopCoinsPill = document.getElementById("shop-coins-pill");
  const shopGrid = document.getElementById("shop-grid");
  const shopTabBart = document.getElementById("shop-tab-bart");
  const shopTabHomer = document.getElementById("shop-tab-homer");
  const btnHudStartNow = document.getElementById("btn-hud-start-now");
  const btnHudSpectate = document.getElementById("btn-hud-spectate");
  const btnHudTouch = document.getElementById("btn-hud-touch");
  const btnHudMute = document.getElementById("btn-hud-mute");
  const btnHudMenu = document.getElementById("btn-hud-menu");

  const touchControls = document.getElementById("touch-controls");
  const touchJoyZone = document.getElementById("touch-joy-zone");
  const touchJoyKnob = document.getElementById("touch-joy-knob");
  const tbtnPrimary = document.getElementById("tbtn-primary");
  const tbtnPrimaryIcon = document.getElementById("tbtn-primary-icon");
  const tbtnPrimaryLbl = document.getElementById("tbtn-primary-lbl");
  const tbtnPrimaryCd = document.getElementById("tbtn-primary-cd");
  const tbtnSecondary = document.getElementById("tbtn-secondary");
  const tbtnSecondaryIcon = document.getElementById("tbtn-secondary-icon");
  const tbtnSecondaryLbl = document.getElementById("tbtn-secondary-lbl");
  const tbtnSecondaryCd = document.getElementById("tbtn-secondary-cd");
  const tbtnDash = document.getElementById("tbtn-dash");
  const tbtnDashIcon = document.getElementById("tbtn-dash-icon");
  const tbtnDashLbl = document.getElementById("tbtn-dash-lbl");
  const tbtnDashCd = document.getElementById("tbtn-dash-cd");
  const tbtnTaunt = document.getElementById("tbtn-taunt");
  const tbtnTauntIcon = document.getElementById("tbtn-taunt-icon");
  const tbtnTauntLbl = document.getElementById("tbtn-taunt-lbl");
  const tbtnTauntCd = document.getElementById("tbtn-taunt-cd");
  const tbtnInteract = document.getElementById("tbtn-interact");
  const tbtnInteractIcon = document.getElementById("tbtn-interact-icon");
  const tbtnInteractLbl = document.getElementById("tbtn-interact-lbl");

  const spectateLabel = document.getElementById("spectate-label");
  const btnSpecPrev = document.getElementById("btn-spec-prev");
  const btnSpecNext = document.getElementById("btn-spec-next");
  const btnSpecExit = document.getElementById("btn-spec-exit");

  const abPrimaryIcon = document.getElementById("ab-primary-icon");
  const abPrimaryName = document.getElementById("ab-primary-name");
  const abPrimaryCd = document.getElementById("ab-primary-cd");
  const abSecondaryIcon = document.getElementById("ab-secondary-icon");
  const abSecondaryName = document.getElementById("ab-secondary-name");
  const abSecondaryCd = document.getElementById("ab-secondary-cd");
  const abDashIcon = document.getElementById("ab-dash-icon");
  const abDashName = document.getElementById("ab-dash-name");
  const abDashCd = document.getElementById("ab-dash-cd");
  const abTauntSlot = document.getElementById("ab-taunt");
  const abTauntIcon = document.getElementById("ab-taunt-icon");
  const abTauntName = document.getElementById("ab-taunt-name");
  const abTauntCd = document.getElementById("ab-taunt-cd");

  // ================= ITEM IMAGES (SPLIT FROM UPLOADED SHEET) =================
  const ITEM_SRCS = {
    skateboard: "assets/items/skateboard.png",
    donut: "assets/items/donut.png",
    squishee: "assets/items/squishee.png",
    slingshot: "assets/items/slingshot.png",
  };
  const ITEM_IMGS = {};
  Object.keys(ITEM_SRCS).forEach((k) => {
    const img = new Image();
    img.src = ITEM_SRCS[k];
    ITEM_IMGS[k] = img;
  });

  function setSlotIcon(el, value, opts = {}) {
    if (!el) return;
    const isImg = Boolean(ITEM_SRCS[value]);
    const key = isImg ? `img:${value}:${opts.dimmed ? 1 : 0}` : `txt:${value}`;
    if (el.dataset.iconKey === key) return;
    el.dataset.iconKey = key;
    if (isImg) {
      el.innerHTML = `<img src="${ITEM_SRCS[value]}" class="slot-item-img${opts.dimmed ? " dimmed" : ""}" alt="${value}" />`;
    } else {
      el.textContent = value;
    }
  }

  const centerBanner = document.getElementById("center-banner");
  const cbKicker = document.getElementById("center-banner-kicker");
  const cbTitle = document.getElementById("center-banner-title");
  const cbSub = document.getElementById("center-banner-sub");

  const chatLog = document.getElementById("chat-log");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");

  // ================= SKINS & LOBBY SHOP CATALOG =================
  const SKINS = [
    {
      id: "bart",
      name: "Classic Bart",
      hudName: "BART SIMPSON",
      icon: "🛹",
      price: 0,
      tauntSet: "bart",
      tauntLabel: "🔊 Classic Bart Taunts",
      desc: "Original Springfield troublemaker with your chosen shirt color.",
    },
    {
      id: "lisa",
      name: "Lisa Simpson",
      hudName: "LISA SIMPSON",
      icon: "🎷",
      price: 50,
      tauntSet: "lisa",
      tauntLabel: "🔊 Custom Lisa Voice Taunt",
      desc: "Iconic spiky bob, pearl necklace & red dress — with her own room-exit taunt!",
    },
    {
      id: "bartman",
      name: "Bartman",
      hudName: "BARTMAN",
      icon: "🦇",
      price: 60,
      tauntSet: "bart",
      tauntLabel: "🔊 Classic Bart Taunts",
      desc: "Straight from Simpsons: Hit & Run! Purple bat-cowl, golden B-emblem & flowing cape.",
    },
    {
      id: "el_barto",
      name: "El Barto",
      hudName: "EL BARTO",
      icon: "🎭",
      price: 80,
      tauntSet: "bart",
      tauntLabel: "🔊 Classic Bart Taunts",
      desc: "Springfield's mysterious graffiti outlaw in a bandit mask, hat & dark cape.",
    },
    {
      id: "krusty_kid",
      name: "Kamp Krusty Bart",
      hudName: "KAMP KRUSTY BART",
      icon: "🧢",
      price: 100,
      tauntSet: "bart",
      tauntLabel: "🔊 Classic Bart Taunts",
      desc: "Survivor of Kamp Krusty with a red cap and lime camp tee.",
    },
  ];

  function getSkinById(id) {
    return SKINS.find((s) => s.id === id) || SKINS[0];
  }

  const HOMER_SKINS = [
    {
      id: "homer",
      name: "Classic Homer",
      hudName: "HOMER SIMPSON",
      botName: "🤖 Bot Homer",
      icon: "🍩",
      price: 0,
      tauntSet: "homer",
      tauntLabel: "🔊 Classic Homer Taunts",
      desc: "Original donut-loving hunter in his white polo & blue pants.",
    },
    {
      id: "moe",
      name: "Moe Szyslak",
      hudName: "MOE SZYSLAK",
      botName: "🤖 Bot Moe",
      icon: "🍺",
      price: 50,
      tauntSet: "moe",
      tauntLabel: "🔊 Custom Moe Voice Taunt",
      desc: "Grumpy tavern owner in bowtie & apron — with his own leaky-bum voice taunt!",
    },
    {
      id: "sideshow_bob",
      name: "Sideshow Bob",
      hudName: "SIDESHOW BOB",
      botName: "🤖 Bot Sideshow Bob",
      icon: "🌴",
      price: 75,
      tauntSet: "sideshow_bob",
      tauntLabel: "🔊 Sideshow Bob Taunt",
      desc: "Bart's ultimate nemesis with giant crimson palm-tree hair & clown shoes!",
    },
    {
      id: "willie",
      name: "Groundskeeper Willie",
      hudName: "GROUNDSKEEPER WILLIE",
      botName: "🤖 Bot Willie",
      icon: "🪓",
      price: 70,
      tauntSet: "willie",
      tauntLabel: "🔊 Groundskeeper Taunt",
      desc: "Fiery red beard, green coveralls, and pure Scottish fury!",
    },
    {
      id: "skinner",
      name: "Principal Skinner",
      hudName: "PRINCIPAL SKINNER",
      botName: "🤖 Bot Skinner",
      icon: "🏫",
      price: 65,
      tauntSet: "skinner",
      tauntLabel: "🔊 Detention Taunt",
      desc: "Suit, pink tie, and zero patience for hall-pass skippers!",
    },
    {
      id: "wiggum",
      name: "Chief Wiggum",
      hudName: "CHIEF WIGGUM",
      botName: "🤖 Bot Wiggum",
      icon: "🚓",
      price: 85,
      tauntSet: "wiggum",
      tauntLabel: "🔊 Springfield PD Taunt",
      desc: "Springfield's finest in police uniform, gold badge & cap (loves donuts too!).",
    },
  ];

  function getHomerSkinById(id) {
    return HOMER_SKINS.find((s) => s.id === id) || HOMER_SKINS[0];
  }

  let activeShopTab = "bart"; // "bart" | "homer"
  let partyCoins = 120;
  let ownedSkins = new Set(["bart"]);
  let ownedHomerSkins = new Set(["homer"]);
  try {
    const savedCoins = localStorage.getItem("partyhouse_coins");
    if (savedCoins !== null && !Number.isNaN(Number(savedCoins))) {
      partyCoins = Math.max(0, Math.floor(Number(savedCoins)));
    }
    const savedOwned = JSON.parse(localStorage.getItem("partyhouse_owned_skins") || '["bart"]');
    if (Array.isArray(savedOwned)) {
      ownedSkins = new Set(["bart", ...savedOwned]);
    }
    const savedHomerOwned = JSON.parse(localStorage.getItem("partyhouse_owned_homer_skins") || '["homer"]');
    if (Array.isArray(savedHomerOwned)) {
      ownedHomerSkins = new Set(["homer", ...savedHomerOwned]);
    }
  } catch (_) {}

  function saveShopProgress() {
    try {
      localStorage.setItem("partyhouse_coins", String(partyCoins));
      localStorage.setItem("partyhouse_owned_skins", JSON.stringify(Array.from(ownedSkins)));
      localStorage.setItem("partyhouse_owned_homer_skins", JSON.stringify(Array.from(ownedHomerSkins)));
    } catch (_) {}
  }

  function awardCoins(amount, label) {
    if (!amount || amount <= 0) return;
    partyCoins += amount;
    saveShopProgress();
    if (label) {
      addFloatText(me.x, me.y - 46, `+${amount} 🍩 ${label}`, "#ffd90f");
    }
    if (!shopModal.classList.contains("hidden")) renderShopGrid();
  }

  // ================= STATE =================
  let inGame = false;
  let lastFrame = performance.now();
  let worldTime = 0;
  let screenShake = 0;
  let bannerTimer = 0;
  let lastCountdownBeep = -1;

  const keys = Object.create(null);
  const mouse = { x: 0, y: 0, worldX: 0, worldY: 0, moved: false };
  const cam = { x: 700, y: 460 };

  // Mobile / iPad Touch Controls State
  const isTouchDevice =
    (typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0)) ||
    window.innerWidth <= 900;
  const touchState = {
    enabled: isTouchDevice,
    joyPointerId: null,
    joyOriginX: 0,
    joyOriginY: 0,
    joyX: 0,
    joyY: 0,
    joyMag: 0,
    holdInteract: false,
    holdSprint: false,
  };

  function applyTouchModeUI() {
    document.body.classList.toggle("touch-mode", touchState.enabled);
    if (touchControls) {
      touchControls.classList.toggle("hidden", !(inGame && touchState.enabled && !me.spectating));
    }
    if (btnHudTouch) {
      btnHudTouch.textContent = touchState.enabled ? "📱 Touch ON" : "📱 Touch";
      btnHudTouch.classList.toggle("accent", touchState.enabled);
    }
  }
  applyTouchModeUI();

  // Local player state
  const me = {
    x: 700,
    y: 450,
    vx: 0,
    vy: 0,
    angle: 0,
    inLobby: true,
    role: "bart", // "bart" | "homer"
    alive: false,
    hp: 100,
    stamina: 100,
    invulnTimer: 0,
    stunTimer: 0,
    dashTimer: 0,
    dashCd: 0,
    tauntCd: 0,
    primaryCd: 0,
    secondaryCd: 0,
    rageTimer: 0,
    lungeTimer: 0,
    speedBoostTimer: 0,
    heldItem: null, // "donut"
    voteIdx: -1,
    emote: "",
    emoteTimer: 0,
    prankProgress: 0,
    prankTargetId: null,
    chatText: "",
    chatTimer: 0,
    bounceZ: 0,
    bounceVz: 0,
    moving: false,
    sprinting: false,
    spectating: false,
    spectateIdx: 0,
  };

  // Authoritative Round State (managed by host, mirrored by clients)
  const round = {
    roundNum: 0,
    phase: "lobby", // "lobby" | "round" | "round_end"
    timer: LOBBY_DURATION,
    headStart: 0,
    mapId: "simpsons_house",
    voteChoices: ["simpsons_house", "kwik_e_mart", "elementary"],
    homerId: "__bot_homer__",
    lastHomerId: "",
    isBotHomer: true,
    roster: {}, // playerId -> { role, alive, hp, name }
    doors: {}, // doorId -> { open, smashed }
    pranks: {}, // prankId -> { done, by }
    pickups: [], // { idx, x, y, type, respawn }
    baits: [], // { id, x, y, life, ownerId }
    lastWinner: "",
    lastReason: "",
    bot: {
      x: 700,
      y: 650,
      tx: 700,
      ty: 650,
      angle: 0,
      stunTimer: 0,
      eatTimer: 0,
      lungeTimer: 0,
      lungeCd: 0,
      rageTimer: 0,
      speech: "",
      speechTimer: 0,
      patrolTarget: null,
      stuckTimer: 0,
      lastCheckX: 0,
      lastCheckY: 0,
      wanderAngle: 0,
      moving: false,
    },
  };

  // Visual effects
  const projectiles = []; // slingshot pebbles
  const particles = [];
  const floatTexts = [];

  // Multiplayer instance
  const mp = new window.PartyMultiplayer({
    onStatusChange: (status, connected) => {
      titleNetStatus.textContent = status;
      modalNetStatus.textContent = status;
      titleNetDot.classList.toggle("online", connected);
      renderServerList();
    },
    onServerListChanged: () => {
      const count = mp.servers.size;
      titleServerCount.textContent = `${count} Public Server${count === 1 ? "" : "s"}`;
      renderServerList();
    },
    onPlayerJoined: (rp) => {
      addChat("SYSTEM", `${rp.name} joined the Partyhouse!`, "#4be3a8");
      if (mp.currentServer && mp.currentServer.isHost) {
        sendRoundSnapshotNow();
      }
    },
    onPlayerLeft: (rp) => {
      addChat("SYSTEM", `${rp.name} left the server.`, "#ff8cc6");
      if (mp.currentServer && mp.currentServer.isHost && round.phase === "round") {
        // If human Homer left mid-round, promote Bot Homer seamlessly!
        if (!round.isBotHomer && round.homerId === rp.id) {
          round.isBotHomer = true;
          round.homerId = "__bot_homer__";
          round.bot.x = rp.x || getMapById(round.mapId).homerSpawns[0].x;
          round.bot.y = rp.y || getMapById(round.mapId).homerSpawns[0].y;
          round.bot.tx = round.bot.x;
          round.bot.ty = round.bot.y;
          round.bot.speech = "BOT HOMER TAKING OVER!";
          round.bot.speechTimer = 3.0;
          addChat("SYSTEM", "Homer disconnected — Bot Homer 🤖 took over!", "#ffd90f");
          sendRoundSnapshotNow();
        }
        // If a living Bart left, mark them out so round can conclude
        if (round.roster[rp.id] && round.roster[rp.id].alive) {
          round.roster[rp.id].alive = false;
          checkRoundWinConditions();
        }
      }
    },
    onChat: (name, text, color) => {
      addChat(name, text, color);
    },
    onBecameHost: () => {
      addChat("SYSTEM", "You are now the Partyhouse Host!", "#ffd90f");
      sendRoundSnapshotNow();
    },
    getHostSummary: () => ({
      phase: round.phase,
      mapId: round.mapId,
      mapName: getMapById(round.mapId).shortName || getMapById(round.mapId).name,
      isBotHomer: round.isBotHomer,
    }),
    onRoundSnapshot: (snap) => {
      applyRoundSnapshot(snap);
    },
    onRoomEvent: (evt) => {
      handleRoomEvent(evt);
    },
  });

  // ================= UI SETUP =================
  nameInput.value = mp.nickname;
  nameInput.addEventListener("input", () => {
    mp.setNickname(nameInput.value);
  });

  function renderShirtPicker() {
    shirtPicker.innerHTML = "";
    BART_SHIRTS.forEach((color) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shirt-swatch" + (mp.shirtColor === color ? " active" : "");
      btn.style.background = color;
      btn.title = "Bart Shirt Color";
      btn.addEventListener("click", () => {
        mp.setShirtColor(color);
        renderShirtPicker();
      });
      shirtPicker.appendChild(btn);
    });
  }
  renderShirtPicker();

  function renderServerList() {
    const list = Array.from(mp.servers.values()).sort((a, b) => b.playerCount - a.playerCount);
    if (list.length === 0) {
      serverListEl.innerHTML = `<div class="server-empty">No public Partyhouse servers right now.<br/>Click <strong>+ Host Server</strong> above to start one (Bot Homer plays until friends join)!</div>`;
      return;
    }
    serverListEl.innerHTML = "";
    list.forEach((srv) => {
      const row = document.createElement("div");
      row.className = "server-row";
      const phaseTag = srv.phase === "round" ? `🔥 In Round (${srv.mapName})` : `🎉 Lobby Intermission`;
      const isCurrent = mp.currentServer && mp.currentServer.id === srv.id;
      row.innerHTML = `
        <div>
          <div class="server-row-name">${escapeHtml(srv.name)}</div>
          <div class="server-row-meta">Host: ${escapeHtml(srv.hostName)} • ${phaseTag} • 👥 ${srv.playerCount}/${srv.maxPlayers} ${srv.isBotHomer ? "• 🤖 Bot Homer" : ""}</div>
        </div>
        <button class="btn btn-primary btn-sm" type="button" ${isCurrent ? "disabled" : ""}>${isCurrent ? "Joined" : "Join"}</button>
      `;
      row.querySelector("button").addEventListener("click", () => {
        SFX.unlock();
        mp.setNickname(nameInput.value);
        joinOnlineServer(srv);
        serverModal.classList.add("hidden");
      });
      serverListEl.appendChild(row);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function addChat(name, text, color = "#ffd90f") {
    const div = document.createElement("div");
    div.className = "chat-msg";
    div.innerHTML = `<strong style="color:${color}">${escapeHtml(name)}:</strong> ${escapeHtml(text)}`;
    chatLog.appendChild(div);
    while (chatLog.children.length > 24) chatLog.removeChild(chatLog.firstChild);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function showCenterBanner(kicker, title, sub, duration = 3.2) {
    cbKicker.textContent = kicker;
    cbTitle.textContent = title;
    cbSub.textContent = sub;
    centerBanner.classList.remove("hidden");
    bannerTimer = duration;
  }

  // Title & Modal Buttons
  btnQuickPlay.addEventListener("click", () => {
    SFX.unlock();
    mp.setNickname(nameInput.value);
    const openServers = Array.from(mp.servers.values()).filter((s) => s.playerCount < s.maxPlayers);
    if (openServers.length > 0) {
      openServers.sort((a, b) => b.playerCount - a.playerCount);
      joinOnlineServer(openServers[0]);
    } else {
      hostNewServer(`${mp.nickname}'s Partyhouse`, 10, false);
    }
  });

  btnPlaySolo.addEventListener("click", () => {
    SFX.unlock();
    mp.setNickname(nameInput.value);
    hostNewServer("Solo Partyhouse", 1, true);
  });

  btnBrowseServers.addEventListener("click", () => {
    SFX.unlock();
    mp.refreshServers();
    renderServerList();
    serverModal.classList.remove("hidden");
  });

  btnCloseServers.addEventListener("click", () => serverModal.classList.add("hidden"));
  btnRefreshServers.addEventListener("click", () => {
    mp.refreshServers();
    renderServerList();
  });

  btnCreateServer.addEventListener("click", () => {
    SFX.unlock();
    mp.setNickname(nameInput.value);
    const sName = newServerName.value.trim() || `${mp.nickname}'s Partyhouse`;
    const maxP = Number(newServerMax.value) || 8;
    hostNewServer(sName, maxP, false);
    serverModal.classList.add("hidden");
  });

  btnHudServers.addEventListener("click", () => {
    mp.refreshServers();
    renderServerList();
    serverModal.classList.remove("hidden");
  });

  function openShopModal() {
    if (inGame && !me.inLobby) {
      addChat("SHOP", "You can only open the Skin Shop while in the Partyhouse Lobby!", "#ff8cc6");
      return;
    }
    SFX.unlock();
    renderShopGrid();
    shopModal.classList.remove("hidden");
  }

  function closeShopModal() {
    shopModal.classList.add("hidden");
    canvas.focus();
  }

  function renderShopGrid() {
    shopCoinsPill.textContent = `🍩 ${partyCoins}`;
    if (shopTabBart) shopTabBart.classList.toggle("active", activeShopTab === "bart");
    if (shopTabHomer) shopTabHomer.classList.toggle("active", activeShopTab === "homer");
    shopGrid.innerHTML = "";

    const isHomerTab = activeShopTab === "homer";
    const list = isHomerTab ? HOMER_SKINS : SKINS;
    const ownedSet = isHomerTab ? ownedHomerSkins : ownedSkins;
    const equippedId = isHomerTab ? mp.homerSkin : mp.skin;

    list.forEach((skin) => {
      const owned = ownedSet.has(skin.id);
      const equipped = equippedId === skin.id;
      const card = document.createElement("div");
      card.className = "skin-card" + (equipped ? " equipped" : "");

      const preview = document.createElement("canvas");
      preview.width = 96;
      preview.height = 96;
      preview.className = "skin-preview-canvas";
      const pctx = preview.getContext("2d");
      if (isHomerTab) {
        drawHunterSprite(pctx, 48, 63, 0.25, skin.id, {
          moving: false,
          scale: 1.18,
        });
      } else {
        drawSurvivorSprite(pctx, 48, 60, 0.25, mp.shirtColor, skin.id, {
          moving: false,
          dashing: false,
          dance: false,
          scale: 1.45,
        });
      }

      const titleEl = document.createElement("div");
      titleEl.className = "skin-name";
      titleEl.textContent = `${skin.icon} ${skin.name}`;

      const descEl = document.createElement("div");
      descEl.className = "skin-desc";
      descEl.textContent = skin.desc;

      const tauntPill = document.createElement("div");
      tauntPill.className = "skin-taunt-pill";
      tauntPill.textContent = skin.tauntLabel;

      const actions = document.createElement("div");
      actions.className = "skin-card-actions";

      const testBtn = document.createElement("button");
      testBtn.type = "button";
      testBtn.className = "btn btn-sm btn-taunt-preview";
      testBtn.textContent = "🔊";
      testBtn.title = "Preview Taunt Sound";
      testBtn.addEventListener("click", () => {
        SFX.unlock();
        SFX.playSkinTaunt(skin.tauntSet);
      });

      const mainBtn = document.createElement("button");
      mainBtn.type = "button";
      mainBtn.className = "btn btn-sm " + (equipped ? "btn-ghost" : owned ? "btn-primary" : "btn-yellow");
      if (equipped) {
        mainBtn.textContent = "✓ Equipped";
        mainBtn.disabled = true;
      } else if (owned) {
        mainBtn.textContent = "Equip";
      } else {
        mainBtn.textContent = `Buy 🍩 ${skin.price}`;
        if (partyCoins < skin.price) {
          mainBtn.style.opacity = "0.65";
        }
      }

      mainBtn.addEventListener("click", () => {
        SFX.unlock();
        if (!owned) {
          if (partyCoins < skin.price) {
            SFX.play("door");
            addChat("SHOP", `Need 🍩 ${skin.price - partyCoins} more donuts to unlock ${skin.name}!`, "#ff8cc6");
            return;
          }
          partyCoins -= skin.price;
          ownedSet.add(skin.id);
          saveShopProgress();
          SFX.play("prank");
          addChat("SHOP", `Unlocked ${skin.name}!`, "#4be3a8");
        } else {
          SFX.play("vote");
        }
        if (isHomerTab) {
          mp.setHomerSkin(skin.id);
          round.bot.skin = skin.id;
        } else {
          mp.setSkin(skin.id);
        }
        renderShopGrid();
        addFloatText(me.x, me.y - 36, `EQUIPPED ${skin.name.toUpperCase()}!`, "#ffd90f");
      });

      actions.appendChild(testBtn);
      actions.appendChild(mainBtn);
      card.appendChild(preview);
      card.appendChild(titleEl);
      card.appendChild(descEl);
      card.appendChild(tauntPill);
      card.appendChild(actions);
      shopGrid.appendChild(card);
    });
  }

  if (shopTabBart) {
    shopTabBart.addEventListener("click", () => {
      activeShopTab = "bart";
      renderShopGrid();
    });
  }
  if (shopTabHomer) {
    shopTabHomer.addEventListener("click", () => {
      activeShopTab = "homer";
      renderShopGrid();
    });
  }

  btnHudShop.addEventListener("click", () => openShopModal());
  if (btnTitleShop) btnTitleShop.addEventListener("click", () => openShopModal());
  btnCloseShop.addEventListener("click", () => closeShopModal());

  btnHudStartNow.addEventListener("click", () => {
    if (mp.currentServer && mp.currentServer.isHost && round.phase === "lobby") {
      round.timer = Math.min(round.timer, 1.5);
      sendRoundSnapshotNow();
    }
  });

  btnHudSpectate.addEventListener("click", () => toggleSpectate());
  btnSpecExit.addEventListener("click", () => toggleSpectate(false));
  btnSpecPrev.addEventListener("click", () => cycleSpectate(-1));
  btnSpecNext.addEventListener("click", () => cycleSpectate(1));

  btnHudMute.addEventListener("click", () => {
    const muted = SFX.toggleMute();
    btnHudMute.textContent = muted ? "🔇 Muted" : "🔊 SFX";
  });
  btnHudMute.textContent = SFX.muted ? "🔇 Muted" : "🔊 SFX";

  if (btnHudTouch) {
    btnHudTouch.addEventListener("click", () => {
      touchState.enabled = !touchState.enabled;
      applyTouchModeUI();
    });
  }

  // Unlock iOS / iPad Safari audio on very first touch anywhere
  window.addEventListener("touchstart", () => SFX.unlock(), { passive: true, once: false });

  // Multi-touch Virtual Joystick (Bottom-Left)
  if (touchJoyZone && touchJoyKnob) {
    const MAX_R = 46;
    const resetJoy = () => {
      touchState.joyPointerId = null;
      touchState.joyX = 0;
      touchState.joyY = 0;
      touchState.joyMag = 0;
      touchJoyKnob.style.transform = "translate(0px, 0px)";
    };
    const updateJoy = (clientX, clientY) => {
      const dx = clientX - touchState.joyOriginX;
      const dy = clientY - touchState.joyOriginY;
      const dist = Math.hypot(dx, dy);
      const clamped = Math.min(MAX_R, dist);
      const nx = dist > 2 ? dx / dist : 0;
      const ny = dist > 2 ? dy / dist : 0;
      touchState.joyMag = clamped / MAX_R;
      touchState.joyX = nx * touchState.joyMag;
      touchState.joyY = ny * touchState.joyMag;
      touchJoyKnob.style.transform = `translate(${(nx * clamped).toFixed(1)}px, ${(ny * clamped).toFixed(1)}px)`;
    };
    touchJoyZone.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      SFX.unlock();
      if (touchState.joyPointerId !== null) return;
      touchState.joyPointerId = e.pointerId;
      const rect = touchJoyZone.getBoundingClientRect();
      touchState.joyOriginX = rect.left + rect.width / 2;
      touchState.joyOriginY = rect.top + rect.height / 2;
      try { touchJoyZone.setPointerCapture(e.pointerId); } catch (_) {}
      updateJoy(e.clientX, e.clientY);
    });
    touchJoyZone.addEventListener("pointermove", (e) => {
      if (e.pointerId !== touchState.joyPointerId) return;
      e.preventDefault();
      updateJoy(e.clientX, e.clientY);
    });
    touchJoyZone.addEventListener("pointerup", (e) => {
      if (e.pointerId === touchState.joyPointerId) resetJoy();
    });
    touchJoyZone.addEventListener("pointercancel", (e) => {
      if (e.pointerId === touchState.joyPointerId) resetJoy();
    });
  }

  // Multi-touch Action Buttons (Bottom-Right)
  function bindTouchButton(btn, onDown, onUp) {
    if (!btn) return;
    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      SFX.unlock();
      btn.classList.add("pressed");
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
      if (onDown) onDown();
    });
    const end = (e) => {
      e.preventDefault();
      btn.classList.remove("pressed");
      if (onUp) onUp();
    };
    btn.addEventListener("pointerup", end);
    btn.addEventListener("pointercancel", end);
  }

  bindTouchButton(tbtnPrimary, () => triggerPrimaryAction(true));
  bindTouchButton(tbtnSecondary, () => triggerSecondaryAction());
  bindTouchButton(tbtnTaunt, () => triggerBartTaunt());
  bindTouchButton(
    tbtnDash,
    () => {
      touchState.holdSprint = true;
      if (!me.inLobby && me.role === "bart") triggerDashAction();
    },
    () => {
      touchState.holdSprint = false;
    }
  );
  bindTouchButton(
    tbtnInteract,
    () => {
      touchState.holdInteract = true;
      if (me.inLobby && !isOnLobbyShopPad()) {
        triggerDanceEmote();
      } else {
        triggerInteractTap();
      }
    },
    () => {
      touchState.holdInteract = false;
    }
  );

  btnHudMenu.addEventListener("click", () => {
    mp.leaveServer();
    inGame = false;
    titleScreen.classList.remove("hidden");
    hudTopCenter.classList.add("hidden");
    hudTopLeft.classList.add("hidden");
    hudTopRight.classList.add("hidden");
    hudAbilities.classList.add("hidden");
    chatContainer.classList.add("hidden");
    spectateBar.classList.add("hidden");
    centerBanner.classList.add("hidden");
    if (touchControls) touchControls.classList.add("hidden");
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const txt = chatInput.value.trim();
    if (txt) {
      me.chatText = txt.slice(0, 80);
      me.chatTimer = 5.5;
      addChat(mp.nickname, me.chatText, mp.shirtColor);
      mp.sendChat(me.chatText);
      chatInput.value = "";
    }
    chatInput.blur();
    canvas.focus();
  });

  // ================= ENTERING GAME / ROOMS =================
  function enterGameUI(serverLabel) {
    inGame = true;
    titleScreen.classList.add("hidden");
    hudTopCenter.classList.remove("hidden");
    hudTopLeft.classList.remove("hidden");
    hudTopRight.classList.remove("hidden");
    hudAbilities.classList.remove("hidden");
    chatContainer.classList.remove("hidden");
    hudServerPill.textContent = serverLabel;
    applyTouchModeUI();
    canvas.focus();
  }

  function hostNewServer(name, maxPlayers, isLocalOnly) {
    mp.hostServer(name, maxPlayers, isLocalOnly);
    enterGameUI(isLocalOnly ? "🤖 Solo Room" : `🌐 ${name}`);
    resetToLobbyAsHost(true);
    addChat("SYSTEM", isLocalOnly
      ? "Welcome to Simpsons Partyhouse Solo! Step on a pad to vote, or click Start Round!"
      : `Hosting "${name}"! Friends can join from Online Servers. Bot Homer fills in while solo!`, "#ffd90f");
  }

  function joinOnlineServer(srv) {
    mp.joinServer(srv);
    enterGameUI(`🌐 ${srv.name}`);
    // Always spawn in the Partyhouse Lobby until host snapshot tells us what's happening
    putLocalPlayerInLobby("Joined the Partyhouse Lobby! Waiting for next round...");
    addChat("SYSTEM", `Joined "${srv.name}"!`, "#4be3a8");
  }

  function pickThreeVoteMaps() {
    const ids = GAME_MAPS.map((m) => m.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    return ids.slice(0, 3);
  }

  function putLocalPlayerInLobby(bannerSub) {
    const sp = LOBBY_MAP.spawns[Math.floor(Math.random() * LOBBY_MAP.spawns.length)];
    me.x = sp.x;
    me.y = sp.y;
    me.vx = 0;
    me.vy = 0;
    me.inLobby = true;
    me.role = "bart";
    me.alive = false;
    me.hp = 100;
    me.stamina = 100;
    me.invulnTimer = 0;
    me.stunTimer = 0;
    me.dashTimer = 0;
    me.rageTimer = 0;
    me.speedBoostTimer = 0;
    me.heldItem = null;
    me.voteIdx = -1;
    me.prankProgress = 0;
    me.prankTargetId = null;
    me.spectating = false;
    cam.x = me.x;
    cam.y = me.y;
    if (bannerSub) {
      showCenterBanner("PARTYHOUSE LOBBY", "WELCOME TO THE LOBBY!", bannerSub, 3.0);
    }
  }

  function resetToLobbyAsHost(firstTime = false) {
    round.phase = "lobby";
    round.timer = LOBBY_DURATION;
    round.voteChoices = pickThreeVoteMaps();
    round.roster = {};
    round.baits = [];
    round.headStart = 0;
    projectiles.length = 0;
    putLocalPlayerInLobby(firstTime ? "Step on a glowing map pad to vote for the first map!" : "Walk onto a pad to vote for the next Springfield map!");
    sendRoundSnapshotNow();
  }

  function countVotes() {
    const counts = [0, 0, 0];
    if (me.inLobby && me.voteIdx >= 0 && me.voteIdx < 3) counts[me.voteIdx]++;
    for (const rp of mp.remotePlayers.values()) {
      if (rp.inLobby && rp.voteIdx >= 0 && rp.voteIdx < 3) counts[rp.voteIdx]++;
    }
    return counts;
  }

  function startRoundAsHost() {
    const counts = countVotes();
    let bestVal = -1;
    let bestIndices = [];
    for (let i = 0; i < 3; i++) {
      if (counts[i] > bestVal) {
        bestVal = counts[i];
        bestIndices = [i];
      } else if (counts[i] === bestVal) {
        bestIndices.push(i);
      }
    }
    const winIdx = bestIndices[Math.floor(Math.random() * bestIndices.length)];
    const chosenMapId = round.voteChoices[winIdx] || GAME_MAPS[0].id;
    const map = getMapById(chosenMapId);

    round.roundNum++;
    round.phase = "round";
    round.mapId = chosenMapId;
    round.timer = ROUND_DURATION;
    round.headStart = 2.6;
    round.lastWinner = "";
    round.lastReason = "";
    round.baits = [];
    projectiles.length = 0;

    // Initialize doors, pranks, pickups
    round.doors = {};
    (map.doors || []).forEach((d) => {
      round.doors[d.id] = { open: d.open !== false, smashed: false };
    });
    round.pranks = {};
    (map.pranks || []).forEach((p) => {
      round.pranks[p.id] = { done: false, by: "" };
    });
    round.pickups = (map.pickups || []).map((p, idx) => ({
      idx,
      x: p.x,
      y: p.y,
      type: p.type,
      respawn: 0,
    }));

    // Choose Random Homer OR Bot Homer when alone!
    const allIds = mp.getAllPlayerIds();
    if (allIds.length <= 1) {
      round.isBotHomer = true;
      round.homerId = "__bot_homer__";
    } else {
      round.isBotHomer = false;
      const pool = allIds.filter((id) => id !== round.lastHomerId);
      const pickFrom = pool.length > 0 ? pool : allIds;
      round.homerId = pickFrom[Math.floor(Math.random() * pickFrom.length)];
      round.lastHomerId = round.homerId;
    }

    // Build round roster
    round.roster = {};
    allIds.forEach((id) => {
      const isH = !round.isBotHomer && id === round.homerId;
      const pname = id === mp.clientId ? mp.nickname : (mp.remotePlayers.get(id)?.name || "Player");
      round.roster[id] = {
        role: isH ? "homer" : "bart",
        alive: true,
        hp: 100,
        name: pname,
      };
    });

    // Setup Bot Homer if needed (uses host's equipped Hunter skin!)
    const hs = map.homerSpawns[Math.floor(Math.random() * map.homerSpawns.length)];
    const botSkinId = mp.homerSkin || "homer";
    round.bot = {
      x: hs.x,
      y: hs.y,
      tx: hs.x,
      ty: hs.y,
      angle: 0,
      skin: botSkinId,
      stunTimer: 0,
      eatTimer: 0,
      lungeTimer: 0,
      lungeCd: 0,
      tauntCd: 2.0,
      rageTimer: 0,
      speech: botSkinId === "moe" ? "CHECK THE REAR..." : "WHY YOU LITTLE...",
      speechTimer: 2.5,
      patrolTarget: null,
      stuckTimer: 0,
      lastCheckX: hs.x,
      lastCheckY: hs.y,
      wanderAngle: 0,
      moving: false,
    };

    // Spawn local player onto the round map
    spawnLocalIntoRound(round.roundNum);
    sendRoundSnapshotNow();
  }

  let lastSpawnedRoundNum = -1;

  function spawnLocalIntoRound(roundNum) {
    lastSpawnedRoundNum = roundNum;
    const myEntry = round.roster[mp.clientId];
    const map = getMapById(round.mapId);
    if (!myEntry) {
      // Joined late! Stay in Partyhouse Lobby
      putLocalPlayerInLobby("A round is already running! Walk around or press V to watch live!");
      return;
    }
    me.inLobby = false;
    me.spectating = false;
    shopModal.classList.add("hidden");
    me.role = myEntry.role;
    me.alive = true;
    me.hp = 100;
    me.stamina = 100;
    me.invulnTimer = 0;
    me.stunTimer = 0;
    me.dashTimer = 0;
    me.dashCd = 0;
    me.tauntCd = 0;
    me.bounceZ = 0;
    me.bounceVz = 0;
    me.primaryCd = 0;
    me.secondaryCd = 0;
    me.rageTimer = 0;
    me.lungeTimer = 0;
    me.speedBoostTimer = 0;
    me.heldItem = null;
    me.prankProgress = 0;
    me.prankTargetId = null;

    const spawns = me.role === "homer" ? map.homerSpawns : map.bartSpawns;
    const idx = Math.abs(hashStr(mp.clientId + roundNum)) % spawns.length;
    const sp = spawns[idx];
    me.x = sp.x;
    me.y = sp.y;
    cam.x = me.x;
    cam.y = me.y;

    SFX.play("roundStart");
    if (me.role === "homer") {
      showCenterBanner(map.name.toUpperCase(), "YOU ARE HOMER!", "Catch every Bart! Use Space to Lunge & Q for Rage Sense!", 3.6);
      me.chatText = "WHY YOU LITTLE!!";
      me.chatTimer = 3.0;
    } else {
      const homerLabel = round.isBotHomer ? "Bot Homer 🤖" : (round.roster[round.homerId]?.name || "Homer");
      showCenterBanner(map.name.toUpperCase(), "YOU ARE BART!", `Survive ${homerLabel} or complete all 5 pranks!`, 3.6);
      me.chatText = "AY CARAMBA!";
      me.chatTimer = 2.6;
    }
  }

  function hashStr(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return h;
  }

  function endRoundAsHost(winner, reason) {
    if (round.phase !== "round") return;
    round.phase = "round_end";
    round.timer = ROUND_END_DURATION;
    round.lastWinner = winner;
    round.lastReason = reason;
    triggerRoundEndFX(winner, reason);
    sendRoundSnapshotNow();
  }

  function triggerRoundEndFX(winner, reason) {
    if (winner === "barts") {
      SFX.play("winBarts");
      showCenterBanner("ROUND OVER", "BARTS WIN! 🛹", reason, 4.4);
      if (round.roster[mp.clientId]?.role === "bart") {
        awardCoins(round.roster[mp.clientId]?.alive ? 40 : 15, "Round Reward");
      } else if (round.roster[mp.clientId]?.role === "homer") {
        awardCoins(15, "Round Played");
      }
    } else {
      SFX.play("winHomer");
      showCenterBanner("ROUND OVER", "HOMER WINS! 🍩", reason, 4.4);
      if (round.roster[mp.clientId]?.role === "homer") {
        awardCoins(40, "Homer Victory!");
      } else if (round.roster[mp.clientId]) {
        awardCoins(15, "Round Played");
      }
    }
    addChat("ROUND", `${winner === "barts" ? "BARTS WIN" : "HOMER WINS"} — ${reason}`, "#ffd90f");
  }

  function checkRoundWinConditions() {
    if (!mp.currentServer || !mp.currentServer.isHost || round.phase !== "round") return;

    const map = getMapById(round.mapId);
    const totalPranks = (map.pranks || []).length;
    let donePranks = 0;
    Object.values(round.pranks).forEach((p) => {
      if (p.done) donePranks++;
    });
    if (totalPranks > 0 && donePranks >= totalPranks) {
      endRoundAsHost("barts", "All 5 Partyhouse Pranks completed!");
      return;
    }

    const barts = Object.values(round.roster).filter((r) => r.role === "bart");
    const aliveBarts = barts.filter((r) => r.alive).length;
    if (barts.length > 0 && aliveBarts === 0) {
      const hName = round.isBotHomer ? "Bot Homer 🤖" : (round.roster[round.homerId]?.name || "Homer");
      endRoundAsHost("homer", `${hName} caught every Bart!`);
      return;
    }

    if (round.timer <= 0) {
      endRoundAsHost("barts", `${aliveBarts} Bart${aliveBarts === 1 ? "" : "s"} survived the chaos!`);
    }
  }

  // ================= NETWORK SNAPSHOT & EVENTS =================
  let lastSnapSent = 0;
  let lastStateSent = 0;

  function sendRoundSnapshotNow() {
    if (!mp.currentServer || !mp.currentServer.isHost || mp.currentServer.isLocalOnly) return;
    lastSnapSent = performance.now();
    mp.sendRoundSnapshot({
      roundNum: round.roundNum,
      phase: round.phase,
      timer: Number(round.timer.toFixed(2)),
      headStart: Number(round.headStart.toFixed(2)),
      mapId: round.mapId,
      voteChoices: round.voteChoices,
      homerId: round.homerId,
      isBotHomer: round.isBotHomer,
      roster: round.roster,
      doors: round.doors,
      pranks: round.pranks,
      pickups: round.pickups,
      baits: round.baits,
      lastWinner: round.lastWinner,
      lastReason: round.lastReason,
      bot: round.isBotHomer
        ? {
            x: Math.round(round.bot.x),
            y: Math.round(round.bot.y),
            angle: Number(round.bot.angle.toFixed(2)),
            skin: round.bot.skin || "homer",
            stunTimer: Number(round.bot.stunTimer.toFixed(2)),
            eatTimer: Number(round.bot.eatTimer.toFixed(2)),
            lungeTimer: Number(round.bot.lungeTimer.toFixed(2)),
            rageTimer: Number(round.bot.rageTimer.toFixed(2)),
            speech: round.bot.speech,
            speechTimer: Number(round.bot.speechTimer.toFixed(2)),
            moving: round.bot.moving,
          }
        : null,
    });
  }

  function applyRoundSnapshot(snap) {
    const prevPhase = round.phase;
    const prevRoundNum = round.roundNum;

    round.roundNum = Number(snap.roundNum) || 0;
    round.phase = snap.phase || "lobby";
    round.timer = Number(snap.timer) || 0;
    round.headStart = Number(snap.headStart) || 0;
    round.mapId = snap.mapId || "simpsons_house";
    if (Array.isArray(snap.voteChoices) && snap.voteChoices.length === 3) {
      round.voteChoices = snap.voteChoices;
    }
    round.homerId = snap.homerId || "__bot_homer__";
    round.isBotHomer = Boolean(snap.isBotHomer);
    round.roster = snap.roster || {};
    round.doors = snap.doors || {};
    round.pranks = snap.pranks || {};
    if (Array.isArray(snap.pickups)) round.pickups = snap.pickups;
    if (Array.isArray(snap.baits)) round.baits = snap.baits;
    round.lastWinner = snap.lastWinner || "";
    round.lastReason = snap.lastReason || "";

    if (snap.bot) {
      round.bot.tx = snap.bot.x;
      round.bot.ty = snap.bot.y;
      if (prevPhase !== "round") {
        round.bot.x = snap.bot.x;
        round.bot.y = snap.bot.y;
      }
      round.bot.angle = snap.bot.angle || 0;
      round.bot.skin = snap.bot.skin || "homer";
      round.bot.stunTimer = snap.bot.stunTimer || 0;
      round.bot.eatTimer = snap.bot.eatTimer || 0;
      round.bot.lungeTimer = snap.bot.lungeTimer || 0;
      round.bot.rageTimer = snap.bot.rageTimer || 0;
      round.bot.speech = snap.bot.speech || "";
      round.bot.speechTimer = snap.bot.speechTimer || 0;
      round.bot.moving = Boolean(snap.bot.moving);
    }

    // React to phase changes on clients
    if (round.phase === "lobby" && prevPhase !== "lobby") {
      putLocalPlayerInLobby("Vote for the next Springfield map on the glowing pads!");
    } else if (round.phase === "round" && (prevPhase !== "round" || lastSpawnedRoundNum !== round.roundNum)) {
      spawnLocalIntoRound(round.roundNum);
    } else if (round.phase === "round_end" && prevPhase !== "round_end") {
      triggerRoundEndFX(round.lastWinner, round.lastReason);
    }

    // Sync local player HP / elimination if host updated our roster entry
    if (round.phase === "round" && !me.inLobby && round.roster[mp.clientId]) {
      const entry = round.roster[mp.clientId];
      if (entry.hp < me.hp) {
        onLocalDamaged(entry.hp);
      }
      if (!entry.alive && me.alive) {
        onLocalKnockedOut();
      }
    }
  }

  function handleRoomEvent(evt) {
    if (!evt || !evt.type) return;
    const isHost = mp.currentServer && mp.currentServer.isHost;

    if (evt.type === "request_sync" && isHost) {
      sendRoundSnapshotNow();
      return;
    }

    if (evt.type === "slingshot") {
      spawnProjectile(evt.x, evt.y, evt.vx, evt.vy, evt.ownerId);
      if (isSameViewAsRound()) SFX.play("slingshot");
      return;
    }

    if (evt.type === "stun_homer") {
      if (evt.targetId === "__bot_homer__") {
        round.bot.stunTimer = 2.0;
        round.bot.speech = "D'OH!! MY HEAD!";
        round.bot.speechTimer = 2.0;
      } else if (evt.targetId === mp.clientId) {
        me.stunTimer = 2.0;
        me.chatText = "D'OH!!";
        me.chatTimer = 2.0;
        screenShake = 10;
      }
      spawnParticles(evt.x, evt.y, "#ffd90f", 14);
      addFloatText(evt.x, evt.y - 28, "BONK! D'OH!", "#ffd90f");
      if (isSameViewAsRound()) SFX.play("stun");
      return;
    }

    if (evt.type === "door_toggle" && evt.doorId) {
      if (round.doors[evt.doorId]) {
        round.doors[evt.doorId].open = Boolean(evt.open);
        if (evt.smashed) round.doors[evt.doorId].smashed = true;
        if (isSameViewAsRound()) SFX.play(evt.smashed ? "smash" : "door");
      }
      if (isHost) sendRoundSnapshotNow();
      return;
    }

    if (evt.type === "prank_done" && evt.prankId) {
      if (round.pranks[evt.prankId] && !round.pranks[evt.prankId].done) {
        round.pranks[evt.prankId].done = true;
        round.pranks[evt.prankId].by = evt.by || "Bart";
        if (isHost) {
          round.timer = Math.max(1, round.timer - 12);
          checkRoundWinConditions();
          sendRoundSnapshotNow();
        }
        addFloatText(evt.x || 0, (evt.y || 0) - 25, `${evt.label || "PRANK"}! -12s!`, "#4be3a8");
        spawnParticles(evt.x || 0, evt.y || 0, "#ffd90f", 18);
        addChat("PRANK", `${evt.by || "Bart"} pulled off ${evt.label || "a prank"} (-12s)!`, "#4be3a8");
        SFX.play("prank");
      }
      return;
    }

    if (evt.type === "pickup_take" && typeof evt.idx === "number") {
      const pk = round.pickups[evt.idx];
      if (pk) pk.respawn = 18;
      if (isHost) sendRoundSnapshotNow();
      return;
    }

    if (evt.type === "throw_donut") {
      round.baits.push({
        id: evt.id || "b_" + Math.random().toString(36).slice(2, 7),
        x: evt.x,
        y: evt.y,
        life: 14,
        ownerId: evt.ownerId,
      });
      if (isSameViewAsRound()) SFX.play("pickup");
      if (isHost) sendRoundSnapshotNow();
      return;
    }

    if (evt.type === "hit_bart" && evt.targetId) {
      if (isHost && round.roster[evt.targetId] && round.roster[evt.targetId].alive) {
        applyDamageToBartHost(evt.targetId, evt.x, evt.y);
      } else if (evt.targetId === mp.clientId) {
        // Immediate visual feedback while host confirms
        screenShake = 12;
      }
      return;
    }

    if (evt.type === "rage" && evt.id) {
      if (isSameViewAsRound()) SFX.play("rage");
      addFloatText(evt.x || 0, (evt.y || 0) - 34, "RAGE MODE!", "#ff4d4d");
      return;
    }

    if (evt.type === "taunt" && evt.id) {
      const rp = mp.remotePlayers.get(evt.id);
      const sameView = Boolean(evt.inLobby) === (me.inLobby && !me.spectating);
      if (rp) {
        rp.chatText = evt.text || "AY CARAMBA!";
        rp.chatTimer = 2.8;
      }
      if (sameView) {
        SFX.playSkinTaunt(evt.soundSet || "bart", evt.clipIdx);
        spawnParticles(evt.x || 0, evt.y || 0, "#ffd90f", 10);
        addFloatText(evt.x || 0, (evt.y || 0) - 34, evt.text || "AY CARAMBA!", "#ffd90f");
      }
      return;
    }
  }

  function isSameViewAsRound() {
    return round.phase === "round" && (!me.inLobby || me.spectating);
  }

  function applyDamageToBartHost(targetId, hitX, hitY) {
    const entry = round.roster[targetId];
    if (!entry || !entry.alive || entry.role !== "bart") return;
    entry.hp = Math.max(0, entry.hp - 50);
    spawnParticles(hitX, hitY, "#ff5a36", 16);
    if (entry.hp <= 0) {
      entry.alive = false;
      addChat("CAUGHT", `${entry.name} was sent to the Partyhouse Lobby!`, "#ff758f");
      if (targetId === mp.clientId) onLocalKnockedOut();
      checkRoundWinConditions();
    } else if (targetId === mp.clientId) {
      onLocalDamaged(entry.hp);
    }
    sendRoundSnapshotNow();
  }

  function onLocalDamaged(newHp) {
    me.hp = newHp;
    me.invulnTimer = 2.0;
    me.speedBoostTimer = Math.max(me.speedBoostTimer, 1.4);
    screenShake = 14;
    SFX.play("hit");
    addFloatText(me.x, me.y - 30, "OW! RUN!", "#ff5a36");
    me.chatText = "AY CARAMBA!";
    me.chatTimer = 2.2;
  }

  function onLocalKnockedOut() {
    me.hp = 0;
    me.alive = false;
    screenShake = 18;
    SFX.play("knockout");
    putLocalPlayerInLobby("Homer caught you! Hang out in the Lobby or press V to Watch Round!");
    showCenterBanner("KNOCKED OUT!", "BACK TO THE LOBBY!", "Hang out here or press V to spectate the live round!", 3.8);
  }

  // ================= SPECTATE MODE =================
  function getSpectateTargets() {
    const targets = [];
    if (round.phase !== "round") return targets;
    if (round.isBotHomer) {
      targets.push({ id: "__bot_homer__", name: "🤖 Bot Homer", role: "homer", x: round.bot.x, y: round.bot.y });
    }
    for (const [pid, rp] of mp.remotePlayers.entries()) {
      const entry = round.roster[pid];
      if (entry && entry.alive && !rp.inLobby) {
        targets.push({ id: pid, name: rp.name, role: entry.role, x: rp.x, y: rp.y });
      }
    }
    return targets;
  }

  function toggleSpectate(forceState) {
    if (!me.inLobby || round.phase !== "round") {
      me.spectating = false;
      return;
    }
    const next = typeof forceState === "boolean" ? forceState : !me.spectating;
    const targets = getSpectateTargets();
    if (next && targets.length === 0) {
      addChat("SYSTEM", "No active players to spectate right now.", "#ffd90f");
      return;
    }
    me.spectating = next;
    me.spectateIdx = 0;
    SFX.play("vote");
  }

  function cycleSpectate(dir) {
    const targets = getSpectateTargets();
    if (targets.length === 0) return;
    me.spectateIdx = (me.spectateIdx + dir + targets.length) % targets.length;
  }

  // ================= INPUT HANDLING =================
  window.addEventListener("keydown", (e) => {
    if (document.activeElement === chatInput || document.activeElement === nameInput || document.activeElement === newServerName) {
      if (e.key === "Escape") document.activeElement.blur();
      return;
    }
    if (!inGame) return;

    if (e.key === "Escape" && !shopModal.classList.contains("hidden")) {
      closeShopModal();
      return;
    }
    if (!shopModal.classList.contains("hidden")) return;

    const k = e.key.toLowerCase();
    if (k === "enter" || k === "t") {
      e.preventDefault();
      chatInput.focus();
      return;
    }
    if (k === " ") e.preventDefault();

    const wasDown = keys[k];
    keys[k] = true;
    SFX.unlock();

    if (!wasDown) {
      if (k === " ") triggerPrimaryAction();
      else if (k === "q") triggerSecondaryAction();
      else if (k === "c") triggerDashAction();
      else if (k === "e") triggerBartTaunt();
      else if (k === "f") triggerInteractTap();
      else if (k === "g") triggerDanceEmote();
      else if (k === "v") toggleSpectate();
      else if (k === "arrowleft" && me.spectating) cycleSpectate(-1);
      else if (k === "arrowright" && me.spectating) cycleSpectate(1);
    }
  });

  window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
  });

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.moved = true;
  });

  canvas.addEventListener("mousedown", (e) => {
    if (!inGame || !shopModal.classList.contains("hidden")) return;
    SFX.unlock();
    if (document.activeElement === chatInput) chatInput.blur();
    if (e.button === 0 && me.inLobby && !me.spectating && LOBBY_MAP.shopPad) {
      const sp = LOBBY_MAP.shopPad;
      if (mouse.worldX >= sp.x - 20 && mouse.worldX <= sp.x + sp.w + 20 && mouse.worldY >= sp.y - 80 && mouse.worldY <= sp.y + sp.h + 10) {
        openShopModal();
        return;
      }
    }
    if (e.button === 0) triggerPrimaryAction();
    else if (e.button === 2) triggerSecondaryAction();
  });

  canvas.addEventListener("contextmenu", (e) => {
    if (inGame) e.preventDefault();
  });

  // Smart aim helper: uses mouse cursor on desktop, or smart target/facing aim on touch!
  function getPrimaryAimAngle(fromTouch = false) {
    if (!fromTouch && !touchState.enabled && mouse.moved) {
      return Math.atan2(mouse.worldY - me.y, mouse.worldX - me.x);
    }
    if (me.role === "bart") {
      // Auto-aim Slingshot toward Homer if nearby on mobile/iPad!
      let hx = null;
      let hy = null;
      if (round.isBotHomer) {
        hx = round.bot.x;
        hy = round.bot.y;
      } else {
        const hp = mp.remotePlayers.get(round.homerId);
        if (hp && !hp.inLobby) {
          hx = hp.x;
          hy = hp.y;
        }
      }
      if (hx !== null && Math.hypot(hx - me.x, hy - me.y) < 580) {
        return Math.atan2(hy - me.y, hx - me.x);
      }
      return me.angle;
    }
    if (me.role === "homer") {
      // Auto-aim Homer Lunge toward nearest living Bart within 220px on touch
      let bestDist = 220;
      let bestAngle = me.angle;
      for (const [pid, rp] of mp.remotePlayers.entries()) {
        const entry = round.roster[pid];
        if (!entry || !entry.alive || entry.role !== "bart" || rp.inLobby) continue;
        const d = Math.hypot(rp.x - me.x, rp.y - me.y);
        if (d < bestDist) {
          bestDist = d;
          bestAngle = Math.atan2(rp.y - me.y, rp.x - me.x);
        }
      }
      return bestAngle;
    }
    return me.angle;
  }

  // ================= ABILITIES & ACTIONS =================
  function triggerPrimaryAction(fromTouch = false) {
    if (me.spectating) return;
    if (me.inLobby) {
      // Fun party jump + confetti in the lobby!
      if (me.bounceZ <= 1) {
        me.bounceVz = 290;
        SFX.play("bounce");
        spawnParticles(me.x, me.y, "#ffd90f", 8);
      }
      return;
    }
    if (round.phase !== "round" || me.stunTimer > 0) return;

    if (me.role === "bart") {
      if (me.primaryCd > 0) return;
      me.primaryCd = 5.2;
      const aimAngle = getPrimaryAimAngle(fromTouch);
      me.angle = aimAngle;
      const speed = 640;
      const vx = Math.cos(aimAngle) * speed;
      const vy = Math.sin(aimAngle) * speed;
      spawnProjectile(me.x + Math.cos(aimAngle) * 20, me.y + Math.sin(aimAngle) * 20, vx, vy, mp.clientId);
      SFX.play("slingshot");
      mp.sendRoomEvent({
        type: "slingshot",
        x: me.x + Math.cos(aimAngle) * 20,
        y: me.y + Math.sin(aimAngle) * 20,
        vx,
        vy,
        ownerId: mp.clientId,
      });
    } else if (me.role === "homer") {
      if (round.headStart > 0 || me.primaryCd > 0) return;
      me.primaryCd = 2.0;
      me.lungeTimer = 0.28;
      const aimAngle = getPrimaryAimAngle(fromTouch);
      me.angle = aimAngle;
      SFX.play("lunge");
      screenShake = 5;
      me.chatText = HOMER_QUIPS[Math.floor(Math.random() * 2)];
      me.chatTimer = 1.4;
      performHomerHitCheck(me.x, me.y, aimAngle, true);
    }
  }

  function triggerSecondaryAction() {
    if (me.spectating || me.inLobby || round.phase !== "round" || me.stunTimer > 0) return;

    if (me.role === "bart") {
      if (me.heldItem === "donut") {
        me.heldItem = null;
        const bx = me.x - Math.cos(me.angle) * 24;
        const by = me.y - Math.sin(me.angle) * 24;
        const bid = "d_" + Math.random().toString(36).slice(2, 7);
        round.baits.push({ id: bid, x: bx, y: by, life: 14, ownerId: mp.clientId });
        mp.sendRoomEvent({ type: "throw_donut", id: bid, x: bx, y: by, ownerId: mp.clientId });
        addFloatText(bx, by - 20, "DONUT BAIT DROPPED!", "#ff69b4");
        SFX.play("pickup");
      }
    } else if (me.role === "homer") {
      if (round.headStart > 0 || me.secondaryCd > 0) return;
      me.secondaryCd = 11.0;
      me.rageTimer = 4.8;
      SFX.play("rage");
      screenShake = 7;
      addFloatText(me.x, me.y - 34, "RAGE SENSE!", "#ff4d4d");
      mp.sendRoomEvent({ type: "rage", id: mp.clientId, x: me.x, y: me.y });
    }
  }

  function triggerDashAction() {
    if (me.spectating || me.inLobby || round.phase !== "round" || me.stunTimer > 0) return;
    if (me.role === "bart") {
      if (me.dashCd > 0) return;
      me.dashCd = 6.0;
      me.dashTimer = 0.48;
      SFX.play("dash");
      spawnParticles(me.x, me.y, "#48cae4", 12);
      addFloatText(me.x, me.y - 26, "SKATE BOOST!", "#48cae4");
    }
  }

  function triggerBartTaunt() {
    if (me.spectating) return;
    if (me.tauntCd > 0) return;

    const isHunter = !me.inLobby && me.role === "homer";
    const skin = isHunter ? getHomerSkinById(mp.homerSkin) : getSkinById(mp.skin);
    me.tauntCd = skin.tauntSet === "lisa" || skin.tauntSet === "moe" ? 2.6 : 1.5;
    const res = SFX.playSkinTaunt(skin.tauntSet);
    me.chatText = res.text;
    me.chatTimer = 3.2;
    if (!isHunter && me.bounceZ <= 1) me.bounceVz = 220;
    spawnParticles(me.x, me.y - 6, isHunter ? "#ff4d4d" : skin.id === "bartman" ? "#9b5de5" : "#ffd90f", 10);
    addFloatText(me.x, me.y - 34, res.text, isHunter ? "#ff8c8c" : "#ffd90f");

    mp.sendRoomEvent({
      type: "taunt",
      id: mp.clientId,
      soundSet: res.setKey,
      clipIdx: res.idx,
      text: res.text,
      x: Math.round(me.x),
      y: Math.round(me.y),
      inLobby: me.inLobby,
    });
  }

  function isOnLobbyShopPad() {
    if (!me.inLobby || me.spectating || !LOBBY_MAP.shopPad) return false;
    const p = LOBBY_MAP.shopPad;
    return me.x >= p.x && me.x <= p.x + p.w && me.y >= p.y && me.y <= p.y + p.h;
  }

  function triggerInteractTap() {
    if (me.spectating) return;
    if (me.inLobby) {
      if (isOnLobbyShopPad()) {
        openShopModal();
      }
      return;
    }
    if (round.phase !== "round") return;
    const map = getMapById(round.mapId);
    // Toggle closest door within 88px
    let bestDoor = null;
    let bestDist = 92;
    (map.doors || []).forEach((d) => {
      const st = round.doors[d.id];
      if (!st || st.smashed) return;
      const cx = d.x + d.w / 2;
      const cy = d.y + d.h / 2;
      const dist = Math.hypot(me.x - cx, me.y - cy);
      if (dist < bestDist) {
        bestDist = dist;
        bestDoor = d;
      }
    });
    if (bestDoor) {
      const st = round.doors[bestDoor.id];
      if (me.role === "homer" && !st.open) {
        st.open = true;
        st.smashed = true;
        SFX.play("smash");
        screenShake = 8;
        spawnParticles(bestDoor.x + bestDoor.w / 2, bestDoor.y + bestDoor.h / 2, "#c68642", 18);
        mp.sendRoomEvent({ type: "door_toggle", doorId: bestDoor.id, open: true, smashed: true });
      } else {
        st.open = !st.open;
        SFX.play("door");
        mp.sendRoomEvent({ type: "door_toggle", doorId: bestDoor.id, open: st.open, smashed: false });
      }
      if (mp.currentServer && mp.currentServer.isHost) sendRoundSnapshotNow();
    }
  }

  function triggerDanceEmote() {
    if (me.spectating) return;
    me.emote = me.emote === "dance" ? "" : "dance";
    me.emoteTimer = 5.0;
    me.chatText = me.role === "homer" ? "WOO-HOO! 🕺" : "DO THE BARTMAN! 🕺";
    me.chatTimer = 2.6;
    SFX.play("vote");
  }

  function spawnProjectile(x, y, vx, vy, ownerId) {
    projectiles.push({ x, y, vx, vy, ownerId, life: 1.4 });
  }

  function spawnParticles(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 190;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        color,
        r: 3 + Math.random() * 4.5,
        life: 0.35 + Math.random() * 0.4,
        maxLife: 0.75,
      });
    }
  }

  function addFloatText(x, y, text, color = "#ffd90f") {
    floatTexts.push({ x, y, text, color, life: 1.5, maxLife: 1.5 });
  }

  // ================= COLLISION HELPERS =================
  function getActiveSolidRects(map, includeClosedDoors = true) {
    const rects = map.walls.slice();
    if (includeClosedDoors && map.doors) {
      for (const d of map.doors) {
        const st = round.doors[d.id];
        if (st && !st.open && !st.smashed) {
          rects.push(d);
        }
      }
    }
    return rects;
  }

  function circleIntersectsRect(cx, cy, r, rect) {
    const nearestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
    const nearestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
    const dx = cx - nearestX;
    const dy = cy - nearestY;
    return dx * dx + dy * dy < r * r;
  }

  function resolveCircleCollisions(entity, radius, map) {
    const rects = getActiveSolidRects(map, true);
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < rects.length; i++) {
        const rect = rects[i];
        const nearestX = Math.max(rect.x, Math.min(entity.x, rect.x + rect.w));
        const nearestY = Math.max(rect.y, Math.min(entity.y, rect.y + rect.h));
        const dx = entity.x - nearestX;
        const dy = entity.y - nearestY;
        const distSq = dx * dx + dy * dy;
        if (distSq < radius * radius) {
          const dist = Math.sqrt(distSq);
          if (dist > 0.0001) {
            const overlap = radius - dist;
            entity.x += (dx / dist) * overlap;
            entity.y += (dy / dist) * overlap;
          } else {
            // Inside rect fallback
            const left = entity.x - rect.x;
            const right = rect.x + rect.w - entity.x;
            const top = entity.y - rect.y;
            const bottom = rect.y + rect.h - entity.y;
            const m = Math.min(left, right, top, bottom);
            if (m === left) entity.x = rect.x - radius;
            else if (m === right) entity.x = rect.x + rect.w + radius;
            else if (m === top) entity.y = rect.y - radius;
            else entity.y = rect.y + rect.h + radius;
          }
        }
      }
    }
    entity.x = Math.max(radius, Math.min(map.width - radius, entity.x));
    entity.y = Math.max(radius, Math.min(map.height - radius, entity.y));
  }

  function hasLineOfSight(x1, y1, x2, y2, map) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(2, Math.ceil(dist / 28));
    const rects = getActiveSolidRects(map, true);
    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      const px = x1 + (x2 - x1) * t;
      const py = y1 + (y2 - y1) * t;
      for (let i = 0; i < rects.length; i++) {
        const r = rects[i];
        if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return false;
      }
    }
    return true;
  }

  // ================= HOMER HIT CHECK =================
  function performHomerHitCheck(hx, hy, angle, isLocalHomer) {
    const reach = 74;
    const fx = hx + Math.cos(angle) * 28;
    const fy = hy + Math.sin(angle) * 28;

    // Check local Bart if Bot Homer attacked
    if (!isLocalHomer && !me.inLobby && me.role === "bart" && me.alive && me.invulnTimer <= 0) {
      if (Math.hypot(me.x - fx, me.y - fy) < reach) {
        applyDamageToBartHost(mp.clientId, me.x, me.y);
        return true;
      }
    }

    // Check remote Barts
    for (const [pid, rp] of mp.remotePlayers.entries()) {
      const entry = round.roster[pid];
      if (!entry || !entry.alive || entry.role !== "bart" || rp.inLobby) continue;
      if (Math.hypot(rp.x - fx, rp.y - fy) < reach) {
        if (mp.currentServer && mp.currentServer.isHost) {
          applyDamageToBartHost(pid, rp.x, rp.y);
        } else {
          mp.sendRoomEvent({ type: "hit_bart", targetId: pid, x: rp.x, y: rp.y });
        }
        SFX.play("hit");
        screenShake = 10;
        addFloatText(rp.x, rp.y - 30, "SMACK!", "#ff4d4d");
        return true;
      }
    }
    return false;
  }

  // ================= BOT HOMER AI (HOST AUTHORITATIVE) =================
  function updateBotHomer(dt) {
    if (!mp.currentServer || !mp.currentServer.isHost) return;
    if (round.phase !== "round" || !round.isBotHomer) return;

    const map = getMapById(round.mapId);
    const bot = round.bot;

    if (bot.speechTimer > 0) bot.speechTimer = Math.max(0, bot.speechTimer - dt);
    if (bot.lungeCd > 0) bot.lungeCd = Math.max(0, bot.lungeCd - dt);
    if (bot.tauntCd > 0) bot.tauntCd = Math.max(0, bot.tauntCd - dt);
    if (bot.lungeTimer > 0) bot.lungeTimer = Math.max(0, bot.lungeTimer - dt);
    if (bot.rageTimer > 0) bot.rageTimer = Math.max(0, bot.rageTimer - dt);

    if (round.headStart > 0) {
      bot.moving = false;
      return;
    }

    if (bot.stunTimer > 0) {
      bot.stunTimer = Math.max(0, bot.stunTimer - dt);
      bot.moving = false;
      return;
    }

    if (bot.eatTimer > 0) {
      bot.eatTimer = Math.max(0, bot.eatTimer - dt);
      bot.moving = false;
      return;
    }

    // 1) Check Pink Donut Baits nearby!
    let targetBait = null;
    let bestBaitDist = 360;
    for (let i = 0; i < round.baits.length; i++) {
      const b = round.baits[i];
      const d = Math.hypot(b.x - bot.x, b.y - bot.y);
      if (d < bestBaitDist) {
        bestBaitDist = d;
        targetBait = b;
      }
    }

    // 2) Gather all living Barts
    const livingBarts = [];
    if (!me.inLobby && me.role === "bart" && me.alive && round.roster[mp.clientId]?.alive) {
      livingBarts.push({ id: mp.clientId, x: me.x, y: me.y, invuln: me.invulnTimer > 0 });
    }
    for (const [pid, rp] of mp.remotePlayers.entries()) {
      const entry = round.roster[pid];
      if (entry && entry.alive && entry.role === "bart" && !rp.inLobby) {
        livingBarts.push({ id: pid, x: rp.x, y: rp.y, invuln: false });
      }
    }

    let goalX = null;
    let goalY = null;
    let chasingBart = null;

    if (targetBait) {
      goalX = targetBait.x;
      goalY = targetBait.y;
      if (bestBaitDist < 36) {
        // Nom nom nom!
        round.baits = round.baits.filter((b) => b.id !== targetBait.id);
        bot.eatTimer = 2.6;
        bot.speech = "MMM... DONUTS!! 🍩";
        bot.speechTimer = 2.6;
        SFX.play("donut");
        spawnParticles(bot.x, bot.y, "#ff69b4", 16);
        addFloatText(bot.x, bot.y - 34, "MMM... DONUTS!", "#ff69b4");
        sendRoundSnapshotNow();
        return;
      }
    } else if (livingBarts.length > 0) {
      // Pick closest Bart (strongly prefer line-of-sight)
      let bestScore = Infinity;
      for (const b of livingBarts) {
        const d = Math.hypot(b.x - bot.x, b.y - bot.y);
        const los = hasLineOfSight(bot.x, bot.y, b.x, b.y, map);
        const score = d * (los ? 0.55 : 1.0);
        if (score < bestScore) {
          bestScore = score;
          chasingBart = b;
        }
      }
      if (chasingBart) {
        goalX = chasingBart.x;
        goalY = chasingBart.y;
      }
    }

    if (goalX === null) {
      // Patrol map pranks
      if (!bot.patrolTarget || Math.hypot(bot.patrolTarget.x - bot.x, bot.patrolTarget.y - bot.y) < 60) {
        const pts = map.pranks && map.pranks.length ? map.pranks : map.bartSpawns;
        bot.patrolTarget = pts[Math.floor(Math.random() * pts.length)];
      }
      goalX = bot.patrolTarget.x;
      goalY = bot.patrolTarget.y;
    }

    // Smash any closed door immediately in front of Bot Homer
    if (map.doors) {
      for (const d of map.doors) {
        const st = round.doors[d.id];
        if (!st || st.open || st.smashed) continue;
        const cx = d.x + d.w / 2;
        const cy = d.y + d.h / 2;
        if (Math.hypot(bot.x - cx, bot.y - cy) < 64) {
          st.open = true;
          st.smashed = true;
          SFX.play("smash");
          spawnParticles(cx, cy, "#c68642", 18);
          bot.speech = "OUTTA MY WAY!";
          bot.speechTimer = 1.6;
          mp.sendRoomEvent({ type: "door_toggle", doorId: d.id, open: true, smashed: true });
          sendRoundSnapshotNow();
        }
      }
    }

    // Multi-ray obstacle avoidance steering so Bot Homer smoothly rounds corners & doorways!
    const desiredAngle = Math.atan2(goalY - bot.y, goalX - bot.x);
    let bestAngle = desiredAngle;
    const probeAngles = [0, 0.35, -0.35, 0.72, -0.72, 1.15, -1.15, 1.65, -1.65];
    const rects = getActiveSolidRects(map, true);

    let bestSteerScore = -Infinity;
    for (const off of probeAngles) {
      const a = desiredAngle + off + (bot.stuckTimer > 0.35 ? bot.wanderAngle : 0);
      let clearDist = 110;
      for (const stepDist of [34, 68, 102]) {
        const px = bot.x + Math.cos(a) * stepDist;
        const py = bot.y + Math.sin(a) * stepDist;
        let hit = false;
        for (let i = 0; i < rects.length; i++) {
          if (circleIntersectsRect(px, py, HOMER_RADIUS - 2, rects[i])) {
            hit = true;
            break;
          }
        }
        if (hit) {
          clearDist = stepDist - 34;
          break;
        }
      }
      const alignScore = Math.cos(off) * 48;
      const total = clearDist + alignScore;
      if (total > bestSteerScore) {
        bestSteerScore = total;
        bestAngle = a;
      }
    }

    // Smooth angle turn
    let diff = bestAngle - bot.angle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    bot.angle += diff * Math.min(1, dt * 10);

    // Speed scales gently as the round goes on
    const elapsedFrac = 1 - Math.max(0, round.timer) / ROUND_DURATION;
    let speed = 226 + elapsedFrac * 36;
    if (bot.lungeTimer > 0) speed *= 1.48;
    else if (bot.rageTimer > 0) speed *= 1.18;

    bot.x += Math.cos(bot.angle) * speed * dt;
    bot.y += Math.sin(bot.angle) * speed * dt;
    resolveCircleCollisions(bot, HOMER_RADIUS, map);
    bot.moving = true;

    // Anti-stuck detector
    bot.stuckTimer += dt;
    if (bot.stuckTimer > 0.55) {
      const moved = Math.hypot(bot.x - bot.lastCheckX, bot.y - bot.lastCheckY);
      bot.lastCheckX = bot.x;
      bot.lastCheckY = bot.y;
      if (moved < 18) {
        bot.wanderAngle = (Math.random() < 0.5 ? 1 : -1) * (1.2 + Math.random() * 0.8);
      } else {
        bot.wanderAngle = 0;
        bot.stuckTimer = 0;
      }
    }

    // Lunge attack when close to a Bart!
    if (chasingBart && !chasingBart.invuln) {
      const distToBart = Math.hypot(chasingBart.x - bot.x, chasingBart.y - bot.y);
      if (distToBart < 80 && bot.lungeCd <= 0) {
        bot.lungeCd = 2.1;
        bot.lungeTimer = 0.28;
        bot.angle = Math.atan2(chasingBart.y - bot.y, chasingBart.x - bot.x);
        const bSkin = getHomerSkinById(bot.skin || "homer");
        if (bot.tauntCd <= 0 && bSkin.id !== "homer") {
          bot.tauntCd = 6.5;
          const tr = SFX.playSkinTaunt(bSkin.tauntSet);
          bot.speech = tr.text;
          bot.speechTimer = 2.8;
        } else {
          bot.speech = "WHY YOU LITTLE!!";
          bot.speechTimer = 1.6;
          if (isSameViewAsRound()) SFX.play("lunge");
        }
        performHomerHitCheck(bot.x, bot.y, bot.angle, false);
      }
    }
  }

  // ================= MAIN UPDATE LOOP =================
  function update(dt) {
    worldTime += dt;
    if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 28);
    if (bannerTimer > 0) {
      bannerTimer -= dt;
      if (bannerTimer <= 0) centerBanner.classList.add("hidden");
    }

    if (!inGame) return;

    const isHost = mp.currentServer && mp.currentServer.isHost;

    // Host round timers & state machine
    if (isHost) {
      if (round.phase === "lobby") {
        round.timer -= dt;
        const sec = Math.ceil(round.timer);
        if (sec <= 3 && sec >= 1 && sec !== lastCountdownBeep) {
          lastCountdownBeep = sec;
          SFX.play("countdown");
        }
        if (round.timer <= 0) {
          lastCountdownBeep = -1;
          startRoundAsHost();
        }
      } else if (round.phase === "round") {
        if (round.headStart > 0) {
          round.headStart = Math.max(0, round.headStart - dt);
        } else {
          round.timer = Math.max(0, round.timer - dt);
          checkRoundWinConditions();
        }

        // Update pickup respawns & donut baits
        for (const pk of round.pickups) {
          if (pk.respawn > 0) pk.respawn = Math.max(0, pk.respawn - dt);
        }
        for (let i = round.baits.length - 1; i >= 0; i--) {
          round.baits[i].life -= dt;
          if (round.baits[i].life <= 0) round.baits.splice(i, 1);
        }

        updateBotHomer(dt);
      } else if (round.phase === "round_end") {
        round.timer -= dt;
        if (round.timer <= 0) {
          resetToLobbyAsHost(false);
        }
      }
    } else {
      // Client smooth interpolation of Bot Homer
      if (round.isBotHomer && round.phase === "round") {
        round.bot.x += (round.bot.tx - round.bot.x) * Math.min(1, dt * 12);
        round.bot.y += (round.bot.ty - round.bot.y) * Math.min(1, dt * 12);
      }
    }

    // Update remote players interpolation
    for (const rp of mp.remotePlayers.values()) {
      rp.x += (rp.tx - rp.x) * Math.min(1, dt * 14);
      rp.y += (rp.ty - rp.y) * Math.min(1, dt * 14);
      let dAng = rp.tangle - rp.angle;
      while (dAng > Math.PI) dAng -= Math.PI * 2;
      while (dAng < -Math.PI) dAng += Math.PI * 2;
      rp.angle += dAng * Math.min(1, dt * 14);
      if (rp.chatTimer > 0) rp.chatTimer = Math.max(0, rp.chatTimer - dt);
    }

    // Update local timers
    if (me.invulnTimer > 0) me.invulnTimer = Math.max(0, me.invulnTimer - dt);
    if (me.stunTimer > 0) me.stunTimer = Math.max(0, me.stunTimer - dt);
    if (me.dashTimer > 0) me.dashTimer = Math.max(0, me.dashTimer - dt);
    if (me.dashCd > 0) me.dashCd = Math.max(0, me.dashCd - dt);
    if (me.tauntCd > 0) me.tauntCd = Math.max(0, me.tauntCd - dt);
    if (me.primaryCd > 0) me.primaryCd = Math.max(0, me.primaryCd - dt);
    if (me.secondaryCd > 0) me.secondaryCd = Math.max(0, me.secondaryCd - dt);
    if (me.rageTimer > 0) me.rageTimer = Math.max(0, me.rageTimer - dt);
    if (me.lungeTimer > 0) me.lungeTimer = Math.max(0, me.lungeTimer - dt);
    if (me.speedBoostTimer > 0) me.speedBoostTimer = Math.max(0, me.speedBoostTimer - dt);
    if (me.chatTimer > 0) me.chatTimer = Math.max(0, me.chatTimer - dt);
    if (me.emoteTimer > 0) {
      me.emoteTimer = Math.max(0, me.emoteTimer - dt);
      if (me.emoteTimer <= 0) me.emote = "";
    }

    // Lobby bounce physics
    if (me.bounceZ > 0 || me.bounceVz !== 0) {
      me.bounceZ += me.bounceVz * dt;
      me.bounceVz -= 920 * dt;
      if (me.bounceZ <= 0) {
        me.bounceZ = 0;
        me.bounceVz = 0;
      }
    }

    // Move local player (unless spectating)
    const activeMap = me.inLobby ? LOBBY_MAP : getMapById(round.mapId);
    const frozenHomer = !me.inLobby && me.role === "homer" && round.phase === "round" && round.headStart > 0;

    if (!me.spectating && me.stunTimer <= 0 && !frozenHomer) {
      let mx = 0;
      let my = 0;
      if (keys["w"] || keys["arrowup"]) my -= 1;
      if (keys["s"] || keys["arrowdown"]) my += 1;
      if (keys["a"] || keys["arrowleft"]) mx -= 1;
      if (keys["d"] || keys["arrowright"]) mx += 1;
      if (mx === 0 && my === 0 && touchState.joyMag > 0.14) {
        mx = touchState.joyX;
        my = touchState.joyY;
      }

      const moving = Math.hypot(mx, my) > 0.05;
      me.moving = moving;

      if (moving) {
        const len = Math.hypot(mx, my);
        if (len > 1) {
          mx /= len;
          my /= len;
        }
        me.emote = "";
      }

      const wantsSprint =
        (Boolean(keys["shift"]) || touchState.holdSprint || touchState.joyMag > 0.86) &&
        moving &&
        me.stamina > 3;
      me.sprinting = wantsSprint;
      if (wantsSprint && !me.inLobby) {
        me.stamina = Math.max(0, me.stamina - 34 * dt);
      } else {
        me.stamina = Math.min(100, me.stamina + (moving ? 14 : 26) * dt);
      }

      let baseSpeed = me.role === "homer" && !me.inLobby ? 236 : 225;
      if (wantsSprint) baseSpeed *= me.role === "homer" && !me.inLobby ? 1.24 : 1.38;
      if (me.dashTimer > 0) baseSpeed = 485;
      if (me.lungeTimer > 0) baseSpeed = 420;
      if (me.rageTimer > 0) baseSpeed *= 1.18;
      if (me.speedBoostTimer > 0) baseSpeed *= 1.32;
      if (me.inLobby) baseSpeed = wantsSprint ? 330 : 250;

      me.x += mx * baseSpeed * dt;
      me.y += my * baseSpeed * dt;

      const radius = !me.inLobby && me.role === "homer" ? HOMER_RADIUS : PLAYER_RADIUS;
      resolveCircleCollisions(me, radius, activeMap);

      if (moving) {
        me.angle = Math.atan2(my, mx);
      }
    } else {
      me.moving = false;
      me.sprinting = false;
    }

    // Lobby interactions (Vote Pads & Bounce Pad)
    if (me.inLobby && !me.spectating) {
      let newVote = -1;
      for (const pad of LOBBY_MAP.votePads) {
        if (me.x >= pad.x && me.x <= pad.x + pad.w && me.y >= pad.y && me.y <= pad.y + pad.h) {
          newVote = pad.idx;
          break;
        }
      }
      if (newVote !== -1 && newVote !== me.voteIdx) {
        me.voteIdx = newVote;
        SFX.play("vote");
        const mName = getMapById(round.voteChoices[newVote]).shortName;
        addFloatText(me.x, me.y - 30, `VOTED: ${mName}!`, "#ffd90f");
      }

      for (const bp of LOBBY_MAP.bouncePads) {
        if (Math.hypot(me.x - bp.x, me.y - bp.y) < bp.r && me.bounceZ <= 1) {
          me.bounceVz = 430;
          SFX.play("bounce");
          spawnParticles(bp.x, bp.y, "#4be3a8", 14);
          addFloatText(me.x, me.y - 30, "BOING!", "#4be3a8");
        }
      }
    }

    // Round interactions (Pranks, Pickups, Human Homer Donut Distraction)
    if (!me.inLobby && round.phase === "round") {
      const map = getMapById(round.mapId);

      // Bart Prank interaction (hold F or Touch Prank button near an undone prank)
      if (me.role === "bart" && me.alive) {
        let activePrank = null;
        if (keys["f"] || touchState.holdInteract) {
          for (const pr of map.pranks || []) {
            const st = round.pranks[pr.id];
            if (st && !st.done && Math.hypot(me.x - pr.x, me.y - pr.y) < 68) {
              activePrank = pr;
              break;
            }
          }
        }
        if (activePrank) {
          if (me.prankTargetId !== activePrank.id) {
            me.prankTargetId = activePrank.id;
            me.prankProgress = 0;
          }
          me.prankProgress += dt / 1.55;
          if (me.prankProgress >= 1) {
            me.prankProgress = 0;
            me.prankTargetId = null;
            round.pranks[activePrank.id].done = true;
            round.pranks[activePrank.id].by = mp.nickname;
            SFX.play("prank");
            awardCoins(15, "Prank!");
            spawnParticles(activePrank.x, activePrank.y, "#ffd90f", 22);
            addFloatText(activePrank.x, activePrank.y - 28, `${activePrank.label}! -12s!`, "#4be3a8");
            me.chatText = BART_QUIPS[Math.floor(Math.random() * BART_QUIPS.length)];
            me.chatTimer = 2.4;
            mp.sendRoomEvent({
              type: "prank_done",
              prankId: activePrank.id,
              label: activePrank.label,
              by: mp.nickname,
              x: activePrank.x,
              y: activePrank.y,
            });
            if (isHost) {
              round.timer = Math.max(1, round.timer - 12);
              checkRoundWinConditions();
              sendRoundSnapshotNow();
            }
          }
        } else {
          me.prankProgress = 0;
          me.prankTargetId = null;
        }

        // Bart Pickups
        for (const pk of round.pickups) {
          if (pk.respawn > 0) continue;
          if (Math.hypot(me.x - pk.x, me.y - pk.y) < 34) {
            if (pk.type === "donut" && me.heldItem === "donut") continue;
            pk.respawn = 18;
            SFX.play("pickup");
            mp.sendRoomEvent({ type: "pickup_take", idx: pk.idx });
            if (pk.type === "donut") {
              me.heldItem = "donut";
              addFloatText(me.x, me.y - 30, "+ PINK DONUT (Press Q)", "#ff69b4");
            } else if (pk.type === "squishee") {
              me.speedBoostTimer = 4.6;
              addFloatText(me.x, me.y - 30, "SQUISHEE SPEED!", "#48cae4");
              spawnParticles(me.x, me.y, "#48cae4", 16);
            } else if (pk.type === "wax") {
              me.stamina = 100;
              me.dashCd = 0;
              me.primaryCd = 0;
              addFloatText(me.x, me.y - 30, "SKATEBOARD BOOST! COOLDOWNS RESET!", "#ffd90f");
            }
            if (isHost) sendRoundSnapshotNow();
          }
        }
      }

      // Human Homer stepping on a Pink Donut gets a comical 1.8s snack pause!
      if (me.role === "homer" && me.stunTimer <= 0) {
        for (let i = round.baits.length - 1; i >= 0; i--) {
          const b = round.baits[i];
          if (Math.hypot(me.x - b.x, me.y - b.y) < 34) {
            round.baits.splice(i, 1);
            me.stunTimer = 1.8;
            me.chatText = "MMM... DONUTS!! 🍩";
            me.chatTimer = 2.0;
            SFX.play("donut");
            addFloatText(me.x, me.y - 34, "MMM... DONUTS!", "#ff69b4");
            if (isHost) sendRoundSnapshotNow();
            break;
          }
        }
      }
    }

    // Update projectiles (Slingshot rocks)
    if (round.phase === "round") {
      const rMap = getMapById(round.mapId);
      const rRects = getActiveSolidRects(rMap, true);
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        let remove = p.life <= 0;

        if (!remove) {
          for (let r = 0; r < rRects.length; r++) {
            if (circleIntersectsRect(p.x, p.y, 6, rRects[r])) {
              spawnParticles(p.x, p.y, "#cbd5e1", 6);
              remove = true;
              break;
            }
          }
        }

        // Check hit on Homer (Bot or Human)
        if (!remove && p.ownerId === mp.clientId) {
          if (round.isBotHomer && Math.hypot(p.x - round.bot.x, p.y - round.bot.y) < HOMER_RADIUS + 8) {
            remove = true;
            round.bot.stunTimer = 2.0;
            round.bot.speech = "D'OH!! MY HEAD!";
            round.bot.speechTimer = 2.0;
            SFX.play("stun");
            awardCoins(10, "Bonk!");
            spawnParticles(p.x, p.y, "#ffd90f", 16);
            addFloatText(round.bot.x, round.bot.y - 32, "BONK! D'OH!", "#ffd90f");
            mp.sendRoomEvent({ type: "stun_homer", targetId: "__bot_homer__", x: p.x, y: p.y });
          } else if (!round.isBotHomer && round.homerId !== mp.clientId) {
            const hPlayer = mp.remotePlayers.get(round.homerId);
            if (hPlayer && !hPlayer.inLobby && Math.hypot(p.x - hPlayer.x, p.y - hPlayer.y) < HOMER_RADIUS + 8) {
              remove = true;
              SFX.play("stun");
              awardCoins(10, "Bonk!");
              spawnParticles(p.x, p.y, "#ffd90f", 16);
              addFloatText(hPlayer.x, hPlayer.y - 32, "BONK! D'OH!", "#ffd90f");
              mp.sendRoomEvent({ type: "stun_homer", targetId: round.homerId, x: p.x, y: p.y });
            }
          }
        }

        if (remove) projectiles.splice(i, 1);
      }
    }

    // Update particles & float texts
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.92;
      p.vy *= 0.92;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const f = floatTexts[i];
      f.y -= 34 * dt;
      f.life -= dt;
      if (f.life <= 0) floatTexts.splice(i, 1);
    }

    // Camera tracking (either local player or spectated round target!)
    let camTargetX = me.x;
    let camTargetY = me.y;
    if (me.spectating && round.phase === "round") {
      const targets = getSpectateTargets();
      if (targets.length === 0) {
        me.spectating = false;
      } else {
        me.spectateIdx = me.spectateIdx % targets.length;
        const t = targets[me.spectateIdx];
        camTargetX = t.x;
        camTargetY = t.y;
        spectateLabel.textContent = `📺 SPECTATING: ${t.name} (${t.role === "homer" ? "HOMER" : "BART"})`;
      }
    }
    cam.x += (camTargetX - cam.x) * Math.min(1, dt * 10);
    cam.y += (camTargetY - cam.y) * Math.min(1, dt * 10);
    mouse.worldX = cam.x - canvas.width / 2 + mouse.x;
    mouse.worldY = cam.y - canvas.height / 2 + mouse.y;

    // Network sync ticks
    const now = performance.now();
    if (now - lastStateSent > 65) {
      lastStateSent = now;
      mp.sendPlayerState({
        x: Math.round(me.x),
        y: Math.round(me.y),
        angle: Number(me.angle.toFixed(2)),
        inLobby: me.inLobby,
        role: me.role,
        alive: me.alive,
        hp: me.hp,
        voteIdx: me.voteIdx,
        moving: me.moving,
        sprinting: me.sprinting,
        stunTimer: Number(me.stunTimer.toFixed(2)),
        rageTimer: Number(me.rageTimer.toFixed(2)),
        heldItem: me.heldItem,
        emote: me.emote,
      });
    }
    if (isHost && now - lastSnapSent > 120) {
      sendRoundSnapshotNow();
    }

    updateHUD();
  }

  // ================= HUD UPDATES =================
  function formatTime(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem < 10 ? "0" : ""}${rem}`;
  }

  function updateHUD() {
    const isHost = mp.currentServer && mp.currentServer.isHost;
    const map = getMapById(round.mapId);

    // Top Center
    if (round.phase === "lobby") {
      phaseBadge.textContent = "LOBBY";
      phaseBadge.classList.remove("round");
      phaseTimer.textContent = formatTime(round.timer);
      phaseMap.textContent = "The Partyhouse Lobby • Vote Below!";
    } else if (round.phase === "round") {
      phaseBadge.textContent = round.headStart > 0 ? "HEAD START" : "ROUND LIVE";
      phaseBadge.classList.add("round");
      phaseTimer.textContent = formatTime(round.timer);
      phaseMap.textContent = map.name;
    } else {
      phaseBadge.textContent = "ROUND OVER";
      phaseBadge.classList.remove("round");
      phaseTimer.textContent = formatTime(round.timer);
      phaseMap.textContent = round.lastWinner === "barts" ? "Barts Win!" : "Homer Wins!";
    }

    const rosterVals = Object.values(round.roster);
    const aliveBarts = rosterVals.filter((r) => r.role === "bart" && r.alive).length;
    const donePranks = Object.values(round.pranks).filter((p) => p.done).length;
    const totalPranks = (map.pranks || []).length;
    const botHunterSkin = getHomerSkinById(round.bot.skin || mp.homerSkin || "homer");
    const homerName = round.isBotHomer
      ? botHunterSkin.botName
      : (round.roster[round.homerId]?.name || "Random Player");

    hudAliveText.textContent = round.phase === "lobby"
      ? `Players Ready: ${mp.getTotalPlayers()}`
      : `Barts Alive: ${aliveBarts}`;
    hudPranksText.textContent = round.phase === "lobby"
      ? `Round #${round.roundNum + 1} Next`
      : `Pranks: ${donePranks} / ${totalPranks}`;
    hudHomerText.textContent = `Homer: ${homerName}`;

    // Role banner
    const mySkin = getSkinById(mp.skin);
    const myHomerSkin = getHomerSkinById(mp.homerSkin);
    hudRoleBanner.classList.remove("role-bart", "role-homer", "role-lobby");
    if (me.inLobby) {
      hudRoleBanner.classList.add("role-lobby");
      hudRoleIcon.textContent = mySkin.icon;
      hudRoleName.textContent = round.phase === "round" ? "LOBBY (WAITING)" : `LOBBY • ${mySkin.name.toUpperCase()}`;
      hudHpHearts.textContent = round.phase === "round" ? "📺 Press V" : "🛍️ Shop!";
    } else if (me.role === "homer") {
      hudRoleBanner.classList.add("role-homer");
      hudRoleIcon.textContent = myHomerSkin.icon;
      hudRoleName.textContent = myHomerSkin.hudName;
      hudHpHearts.textContent = "👑 HUNTER";
    } else {
      hudRoleBanner.classList.add("role-bart");
      hudRoleIcon.textContent = mySkin.icon;
      hudRoleName.textContent = mySkin.hudName;
      hudHpHearts.textContent = me.hp > 50 ? "❤️❤️" : me.hp > 0 ? "❤️🖤" : "🖤🖤";
    }

    staminaFill.style.width = `${Math.round(me.stamina)}%`;

    btnHudShop.classList.toggle("hidden", !me.inLobby);
    hudCoinsText.textContent = `🍩${partyCoins}`;
    btnHudStartNow.classList.toggle("hidden", !(isHost && round.phase === "lobby"));
    btnHudSpectate.classList.toggle("hidden", !(me.inLobby && round.phase === "round"));
    btnHudSpectate.textContent = me.spectating ? "🏠 Back to Lobby (V)" : "📺 Watch Round (V)";
    spectateBar.classList.toggle("hidden", !me.spectating);
    if (touchControls) {
      touchControls.classList.toggle("hidden", !(inGame && touchState.enabled && !me.spectating));
    }

    // Sync Mobile / iPad Touch Button Labels & Cooldowns
    if (touchState.enabled && tbtnPrimary) {
      if (me.inLobby) {
        setSlotIcon(tbtnPrimaryIcon, "🦘");
        tbtnPrimaryLbl.textContent = "JUMP";
        setCdMask(tbtnPrimaryCd, 0);
        tbtnSecondary.classList.add("hidden");
        setSlotIcon(tbtnDashIcon, "skateboard");
        tbtnDashLbl.textContent = "SPRINT";
        setCdMask(tbtnDashCd, 0);
        tbtnTaunt.classList.remove("hidden");
        setSlotIcon(tbtnTauntIcon, mySkin.tauntSet === "lisa" ? "🎷" : "😜");
        tbtnTauntLbl.textContent = "TAUNT";
        setCdMask(tbtnTauntCd, me.tauntCd);
        setSlotIcon(tbtnInteractIcon, isOnLobbyShopPad() ? "🛍️" : "🕺");
        tbtnInteractLbl.textContent = isOnLobbyShopPad() ? "SHOP" : "DANCE";
      } else if (me.role === "homer") {
        setSlotIcon(tbtnPrimaryIcon, "✋");
        tbtnPrimaryLbl.textContent = "LUNGE";
        setCdMask(tbtnPrimaryCd, me.primaryCd);
        tbtnSecondary.classList.remove("hidden");
        setSlotIcon(tbtnSecondaryIcon, "😡");
        tbtnSecondaryLbl.textContent = "RAGE";
        setCdMask(tbtnSecondaryCd, me.secondaryCd);
        setSlotIcon(tbtnDashIcon, "💨");
        tbtnDashLbl.textContent = "SPRINT";
        setCdMask(tbtnDashCd, 0);
        tbtnTaunt.classList.remove("hidden");
        setSlotIcon(tbtnTauntIcon, myHomerSkin.icon);
        tbtnTauntLbl.textContent = "TAUNT";
        setCdMask(tbtnTauntCd, me.tauntCd);
        setSlotIcon(tbtnInteractIcon, "🚪");
        tbtnInteractLbl.textContent = "SMASH";
      } else {
        setSlotIcon(tbtnPrimaryIcon, "slingshot");
        tbtnPrimaryLbl.textContent = "SHOOT";
        setCdMask(tbtnPrimaryCd, me.primaryCd);
        tbtnSecondary.classList.remove("hidden");
        setSlotIcon(tbtnSecondaryIcon, "donut", { dimmed: me.heldItem !== "donut" });
        tbtnSecondaryLbl.textContent = me.heldItem === "donut" ? "DONUT!" : "NO DONUT";
        setCdMask(tbtnSecondaryCd, 0);
        setSlotIcon(tbtnDashIcon, "skateboard");
        tbtnDashLbl.textContent = "SKATE";
        setCdMask(tbtnDashCd, me.dashCd);
        tbtnTaunt.classList.remove("hidden");
        setSlotIcon(tbtnTauntIcon, mySkin.tauntSet === "lisa" ? "🎷" : "😜");
        tbtnTauntLbl.textContent = "TAUNT";
        setCdMask(tbtnTauntCd, me.tauntCd);
        setSlotIcon(tbtnInteractIcon, "🔧");
        tbtnInteractLbl.textContent = "PRANK";
      }
    }

    // Abilities bar (Inventory)
    const tauntLabel = mySkin.tauntSet === "lisa" ? "Lisa Taunt" : "Bart Taunt";
    if (me.inLobby) {
      setSlotIcon(abPrimaryIcon, "🦘");
      abPrimaryName.textContent = "Jump";
      setCdMask(abPrimaryCd, 0);
      setSlotIcon(abSecondaryIcon, "📺");
      abSecondaryName.textContent = round.phase === "round" ? "Press V Watch" : "Map Vote";
      setCdMask(abSecondaryCd, 0);
      setSlotIcon(abDashIcon, "skateboard");
      abDashName.textContent = "Skateboard";
      setCdMask(abDashCd, 0);
      abTauntSlot.classList.remove("hidden");
      setSlotIcon(abTauntIcon, mySkin.tauntSet === "lisa" ? "🎷" : "😜");
      abTauntName.textContent = tauntLabel;
      setCdMask(abTauntCd, me.tauntCd);
    } else if (me.role === "homer") {
      setSlotIcon(abPrimaryIcon, "✋");
      abPrimaryName.textContent = "Lunge Grab";
      setCdMask(abPrimaryCd, me.primaryCd);
      setSlotIcon(abSecondaryIcon, "😡");
      abSecondaryName.textContent = "Rage Sense";
      setCdMask(abSecondaryCd, me.secondaryCd);
      setSlotIcon(abDashIcon, "💨");
      abDashName.textContent = "Sprint";
      setCdMask(abDashCd, 0);
      abTauntSlot.classList.remove("hidden");
      setSlotIcon(abTauntIcon, myHomerSkin.icon);
      abTauntName.textContent = `${myHomerSkin.name.split(" ")[0]} Taunt`;
      setCdMask(abTauntCd, me.tauntCd);
    } else {
      setSlotIcon(abPrimaryIcon, "slingshot");
      abPrimaryName.textContent = "Slingshot";
      setCdMask(abPrimaryCd, me.primaryCd);
      setSlotIcon(abSecondaryIcon, "donut", { dimmed: me.heldItem !== "donut" });
      abSecondaryName.textContent = me.heldItem === "donut" ? "Toss Donut!" : "No Donut";
      setCdMask(abSecondaryCd, 0);
      setSlotIcon(abDashIcon, me.speedBoostTimer > 0.2 ? "squishee" : "skateboard");
      abDashName.textContent = me.speedBoostTimer > 0.2 ? "Squishee!" : "Skateboard";
      setCdMask(abDashCd, me.dashCd);
      abTauntSlot.classList.remove("hidden");
      setSlotIcon(abTauntIcon, mySkin.tauntSet === "lisa" ? "🎷" : "😜");
      abTauntName.textContent = tauntLabel;
      setCdMask(abTauntCd, me.tauntCd);
    }

    // Player list
    const listHtml = [];
    const totalP = mp.getTotalPlayers();
    hudPlayerCount.textContent = String(totalP);

    if (round.phase === "round" && round.isBotHomer) {
      listHtml.push(`<div class="player-item is-homer"><span>${escapeHtml(botHunterSkin.botName)}</span><span class="player-tag">HUNTER</span></div>`);
    }

    const addPlayerRow = (id, name, role, inLob, alive) => {
      const isH = round.phase === "round" && !inLob && role === "homer";
      const tag = inLob
        ? (round.phase === "round" ? "LOBBY" : "READY")
        : (isH ? "HOMER" : alive ? "BART" : "LOBBY");
      listHtml.push(
        `<div class="player-item ${isH ? "is-homer" : ""} ${inLob ? "is-lobby" : ""}">
          <span>${id === mp.clientId ? "⭐ " : ""}${escapeHtml(name)}</span>
          <span class="player-tag">${tag}</span>
        </div>`
      );
    };

    addPlayerRow(mp.clientId, mp.nickname, me.role, me.inLobby, me.alive);
    for (const [pid, rp] of mp.remotePlayers.entries()) {
      const entry = round.roster[pid];
      addPlayerRow(pid, rp.name, entry ? entry.role : rp.role, rp.inLobby, entry ? entry.alive : rp.alive);
    }
    hudPlayerList.innerHTML = listHtml.join("");
  }

  function setCdMask(el, cd) {
    if (cd > 0.05) {
      el.classList.add("cooling");
      el.textContent = cd.toFixed(1);
    } else {
      el.classList.remove("cooling");
      el.textContent = "";
    }
  }

  // ================= CARTOON RENDERING =================
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function render() {
    const viewingRound = (!me.inLobby && round.phase !== "lobby") || (me.spectating && round.phase === "round");
    const map = viewingRound ? getMapById(round.mapId) : LOBBY_MAP;

    ctx.fillStyle = map.bgColor || "#1d1a38";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    let shakeX = 0;
    let shakeY = 0;
    if (screenShake > 0.2) {
      shakeX = (Math.random() - 0.5) * screenShake;
      shakeY = (Math.random() - 0.5) * screenShake;
    }
    ctx.translate(
      Math.round(canvas.width / 2 - cam.x + shakeX),
      Math.round(canvas.height / 2 - cam.y + shakeY)
    );

    drawMapZones(map);
    if (!viewingRound) {
      drawLobbySpecials();
    } else {
      drawRoundProps(map);
    }
    drawWallsAndFurniture(map);

    // Draw characters on the currently viewed map
    const drawList = [];

    if (!viewingRound) {
      // Everyone currently in the Partyhouse Lobby
      drawList.push({
        y: me.y,
        fn: () => drawBart(me.x, me.y - me.bounceZ, me.angle, mp.shirtColor, mp.nickname, {
          skin: mp.skin,
          moving: me.moving,
          dashing: false,
          invuln: false,
          dance: me.emote === "dance",
          chat: me.chatTimer > 0 ? me.chatText : "",
          shadowScale: Math.max(0.55, 1 - me.bounceZ / 160),
          isMe: true,
        }),
      });
      for (const rp of mp.remotePlayers.values()) {
        if (!rp.inLobby) continue;
        drawList.push({
          y: rp.y,
          fn: () => drawBart(rp.x, rp.y, rp.angle, rp.shirtColor, rp.name, {
            skin: rp.skin || "bart",
            moving: rp.moving,
            dance: rp.emote === "dance",
            chat: rp.chatTimer > 0 ? rp.chatText : "",
          }),
        });
      }
    } else {
      // Active Round map entities!
      if (!me.inLobby) {
        drawList.push({
          y: me.y,
          fn: () => {
            if (me.role === "homer") {
              drawHomer(me.x, me.y, me.angle, mp.nickname, {
                skin: mp.homerSkin,
                moving: me.moving,
                stunned: me.stunTimer > 0,
                lunging: me.lungeTimer > 0,
                rage: me.rageTimer > 0,
                chat: me.chatTimer > 0 ? me.chatText : "",
                isMe: true,
              });
            } else {
              drawBart(me.x, me.y - me.bounceZ, me.angle, mp.shirtColor, mp.nickname, {
                skin: mp.skin,
                moving: me.moving,
                dashing: me.dashTimer > 0 || me.speedBoostTimer > 0,
                invuln: me.invulnTimer > 0,
                hp: me.hp,
                heldItem: me.heldItem,
                dance: me.emote === "dance",
                chat: me.chatTimer > 0 ? me.chatText : "",
                shadowScale: Math.max(0.55, 1 - me.bounceZ / 160),
                isMe: true,
              });
            }
          },
        });
      }

      if (round.isBotHomer) {
        const bSkin = getHomerSkinById(round.bot.skin || mp.homerSkin || "homer");
        drawList.push({
          y: round.bot.y,
          fn: () => drawHomer(round.bot.x, round.bot.y, round.bot.angle, bSkin.botName, {
            skin: bSkin.id,
            moving: round.bot.moving,
            stunned: round.bot.stunTimer > 0,
            eating: round.bot.eatTimer > 0,
            lunging: round.bot.lungeTimer > 0,
            rage: round.bot.rageTimer > 0,
            chat: round.bot.speechTimer > 0 ? round.bot.speech : "",
          }),
        });
      }

      for (const [pid, rp] of mp.remotePlayers.entries()) {
        if (rp.inLobby) continue;
        const entry = round.roster[pid];
        if (!entry || !entry.alive) continue;
        drawList.push({
          y: rp.y,
          fn: () => {
            if (entry.role === "homer") {
              drawHomer(rp.x, rp.y, rp.angle, rp.name, {
                skin: rp.homerSkin || "homer",
                moving: rp.moving,
                stunned: rp.stunTimer > 0,
                rage: rp.rageTimer > 0,
                chat: rp.chatTimer > 0 ? rp.chatText : "",
              });
            } else {
              drawBart(rp.x, rp.y, rp.angle, rp.shirtColor, rp.name, {
                skin: rp.skin || "bart",
                moving: rp.moving,
                hp: entry.hp,
                heldItem: rp.heldItem,
                dance: rp.emote === "dance",
                chat: rp.chatTimer > 0 ? rp.chatText : "",
              });
            }
          },
        });
      }
    }

    drawList.sort((a, b) => a.y - b.y);
    for (const item of drawList) item.fn();

    // Projectiles (when viewing round)
    if (viewingRound) {
      for (const p of projectiles) {
        ctx.save();
        ctx.fillStyle = "#5c4b51";
        ctx.strokeStyle = "#1a1423";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // Particles
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.strokeStyle = "#1a1423";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Floating comic texts
    for (const f of floatTexts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, f.life / 0.6));
      ctx.font = "900 17px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#1a1423";
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    }

    // Homer Rage Sense directional arrows to living Barts
    if (viewingRound && !me.inLobby && me.role === "homer" && me.rageTimer > 0) {
      drawHomerRadarArrows();
    }

    // Bart prank progress wheel
    if (!me.inLobby && me.role === "bart" && me.prankProgress > 0) {
      ctx.save();
      ctx.strokeStyle = "#1a1423";
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(me.x, me.y - 46, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "#4be3a8";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(me.x, me.y - 46, 17, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * me.prankProgress);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    // Danger Heartbeat Vignette for Bart when Homer is close!
    if (viewingRound && !me.inLobby && me.role === "bart" && me.alive) {
      let hx = null;
      let hy = null;
      if (round.isBotHomer) {
        hx = round.bot.x;
        hy = round.bot.y;
      } else {
        const hp = mp.remotePlayers.get(round.homerId);
        if (hp && !hp.inLobby) {
          hx = hp.x;
          hy = hp.y;
        }
      }
      if (hx !== null) {
        const dist = Math.hypot(me.x - hx, me.y - hy);
        if (dist < 380) {
          const intensity = (1 - dist / 380) * (0.35 + 0.15 * Math.sin(worldTime * 11));
          const grad = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, canvas.height * 0.25,
            canvas.width / 2, canvas.height / 2, canvas.width * 0.65
          );
          grad.addColorStop(0, "rgba(255, 40, 40, 0)");
          grad.addColorStop(1, `rgba(255, 35, 55, ${intensity.toFixed(3)})`);
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
      }
    }

    // Minimap (Bottom Right)
    if (inGame) {
      drawMinimap(map, viewingRound);
    }
  }

  function drawMapZones(map) {
    for (const z of map.zones) {
      ctx.fillStyle = z.color;
      ctx.fillRect(z.x, z.y, z.w, z.h);

      // Subtle patterned floor details
      ctx.save();
      ctx.beginPath();
      ctx.rect(z.x, z.y, z.w, z.h);
      ctx.clip();

      if (z.pattern === "disco") {
        const tile = 50;
        const colors = ["#ff2a85", "#ffd90f", "#00bbf9", "#9b5de5", "#00f5d4"];
        const beat = Math.floor(worldTime * 2.5);
        for (let gx = z.x; gx < z.x + z.w; gx += tile) {
          for (let gy = z.y; gy < z.y + z.h; gy += tile) {
            const idx = (Math.floor(gx / tile) + Math.floor(gy / tile) + beat) % colors.length;
            ctx.fillStyle = colors[idx];
            ctx.globalAlpha = 0.28;
            ctx.fillRect(gx + 2, gy + 2, tile - 4, tile - 4);
          }
        }
      } else if (z.pattern && z.pattern.startsWith("checker")) {
        const tile = 44;
        ctx.fillStyle = z.pattern === "checker_dark" ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.065)";
        for (let gx = z.x; gx < z.x + z.w; gx += tile) {
          for (let gy = z.y; gy < z.y + z.h; gy += tile) {
            if (((Math.floor(gx / tile) + Math.floor(gy / tile)) & 1) === 0) {
              ctx.fillRect(gx, gy, tile, tile);
            }
          }
        }
      } else if (z.pattern === "wood" || z.pattern === "gym") {
        ctx.strokeStyle = "rgba(0,0,0,0.08)";
        ctx.lineWidth = 2;
        for (let gy = z.y; gy < z.y + z.h; gy += 28) {
          ctx.beginPath();
          ctx.moveTo(z.x, gy);
          ctx.lineTo(z.x + z.w, gy);
          ctx.stroke();
        }
        if (z.pattern === "gym") {
          ctx.strokeStyle = "rgba(255,255,255,0.35)";
          ctx.lineWidth = 4;
          ctx.strokeRect(z.x + 35, z.y + 35, z.w - 70, z.h - 70);
          ctx.beginPath();
          ctx.arc(z.x + z.w / 2, z.y + z.h / 2, 75, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (z.pattern === "grass") {
        ctx.fillStyle = "rgba(255,255,255,0.09)";
        for (let gx = z.x + 30; gx < z.x + z.w; gx += 95) {
          for (let gy = z.y + 30; gy < z.y + z.h; gy += 95) {
            ctx.fillRect(gx, gy, 10, 4);
            ctx.fillRect(gx + 6, gy - 5, 4, 9);
          }
        }
      } else if (z.pattern === "asphalt") {
        ctx.strokeStyle = "rgba(255, 224, 102, 0.25)";
        ctx.lineWidth = 5;
        ctx.setLineDash([28, 24]);
        ctx.beginPath();
        ctx.moveTo(z.x, z.y + z.h / 2);
        ctx.lineTo(z.x + z.w, z.y + z.h / 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.restore();

      // Subtle zone label
      if (z.label) {
        ctx.save();
        ctx.font = "900 18px 'Trebuchet MS', sans-serif";
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        ctx.textAlign = "center";
        ctx.fillText(z.label, z.x + z.w / 2, z.y + 32);
        ctx.restore();
      }
    }
  }

  function drawLobbySpecials() {
    // Interactive Lobby Skin Shop Carpet (top-right in front of Skin Shop counter)
    if (LOBBY_MAP.shopPad) {
      const sp = LOBBY_MAP.shopPad;
      const standingOnShop = isOnLobbyShopPad();
      const pulse = 0.5 + 0.5 * Math.sin(worldTime * 4.5);
      ctx.save();
      ctx.fillStyle = standingOnShop ? "rgba(255, 217, 15, 0.36)" : "rgba(255, 42, 133, 0.24)";
      ctx.strokeStyle = standingOnShop ? "#ffd90f" : "#ff69b4";
      ctx.lineWidth = standingOnShop ? 5 : 3.5 + pulse;
      roundRect(ctx, sp.x, sp.y, sp.w, sp.h, 16);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.font = "900 15px 'Trebuchet MS', sans-serif";
      ctx.fillStyle = "#ffd90f";
      ctx.strokeStyle = "#1a1423";
      ctx.lineWidth = 3.5;
      ctx.strokeText("🛍️ SKIN SHOP", sp.x + sp.w / 2, sp.y + 38);
      ctx.fillText("🛍️ SKIN SHOP", sp.x + sp.w / 2, sp.y + 38);

      ctx.font = "900 12px 'Trebuchet MS', sans-serif";
      ctx.fillStyle = standingOnShop ? "#4be3a8" : "#ffffff";
      const prompt = standingOnShop ? "PRESS [F] TO OPEN!" : "Walk here & press [F]";
      ctx.fillText(prompt, sp.x + sp.w / 2, sp.y + 66);

      ctx.font = "900 11px 'Trebuchet MS', sans-serif";
      ctx.fillStyle = "#ffd6e8";
      ctx.fillText("Click or press [F] • Lisa & Bartman", sp.x + sp.w / 2, sp.y + 88);
      ctx.restore();

      // Bright signpost right beside the Dance Floor pointing to the Skin Shop
      ctx.save();
      ctx.font = "900 14px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#1a1423";
      ctx.strokeText("🛍️ SKIN SHOP ↗", 905, 342);
      ctx.fillStyle = "#ff8cc6";
      ctx.fillText("🛍️ SKIN SHOP ↗", 905, 342);
      ctx.restore();
    }

    // Bounce pad
    for (const bp of LOBBY_MAP.bouncePads) {
      const pulse = 1 + Math.sin(worldTime * 5) * 0.05;
      ctx.save();
      ctx.fillStyle = "#191528";
      ctx.strokeStyle = "#1a1423";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, bp.r + 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#4be3a8";
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, bp.r * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = "900 14px 'Trebuchet MS', sans-serif";
      ctx.fillStyle = "#1a1423";
      ctx.textAlign = "center";
      ctx.fillText("BOUNCE!", bp.x, bp.y + 5);
      ctx.restore();
    }

    // Map Vote Pads!
    const votes = countVotes();
    ctx.save();
    ctx.font = "900 16px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffd90f";
    ctx.strokeStyle = "#1a1423";
    ctx.lineWidth = 4;
    const headerTxt = round.phase === "round"
      ? "ROUND IN PROGRESS • PRESS [V] TO SPECTATE LIVE!"
      : "STEP ON A PAD TO VOTE FOR THE NEXT MAP!";
    ctx.strokeText(headerTxt, 700, 658);
    ctx.fillText(headerTxt, 700, 658);
    ctx.restore();

    for (const pad of LOBBY_MAP.votePads) {
      const mId = round.voteChoices[pad.idx] || GAME_MAPS[0].id;
      const mInfo = getMapById(mId);
      const isMine = me.voteIdx === pad.idx;
      const vCount = votes[pad.idx] || 0;

      ctx.save();
      ctx.fillStyle = isMine ? "rgba(255, 217, 15, 0.36)" : "rgba(255, 255, 255, 0.12)";
      ctx.strokeStyle = isMine ? "#ffd90f" : mInfo.accent;
      ctx.lineWidth = isMine ? 5 : 3.5;
      roundRect(ctx, pad.x, pad.y, pad.w, pad.h, 16);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.font = "900 14px 'Trebuchet MS', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(mInfo.shortName || mInfo.name, pad.x + pad.w / 2, pad.y + 38);

      ctx.font = "900 22px 'Trebuchet MS', sans-serif";
      ctx.fillStyle = "#ffd90f";
      ctx.fillText(`${vCount} VOTE${vCount === 1 ? "" : "S"}`, pad.x + pad.w / 2, pad.y + 74);

      if (isMine) {
        ctx.font = "900 11px 'Trebuchet MS', sans-serif";
        ctx.fillStyle = "#4be3a8";
        ctx.fillText("✓ YOUR VOTE", pad.x + pad.w / 2, pad.y + 98);
      }
      ctx.restore();
    }
  }

  function drawRoundProps(map) {
    // Interactive Doors
    for (const d of map.doors || []) {
      const st = round.doors[d.id] || { open: true, smashed: false };
      if (st.smashed) continue;
      ctx.save();
      if (st.open) {
        ctx.fillStyle = "rgba(255, 217, 15, 0.25)";
        ctx.strokeStyle = "#ffd90f";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.strokeRect(d.x, d.y, d.w, d.h);
        ctx.setLineDash([]);
      } else {
        ctx.fillStyle = "#9c6644";
        ctx.strokeStyle = "#1a1423";
        ctx.lineWidth = 3.5;
        ctx.fillRect(d.x, d.y, d.w, d.h);
        ctx.strokeRect(d.x, d.y, d.w, d.h);
        ctx.fillStyle = "#ffd90f";
        ctx.beginPath();
        ctx.arc(d.x + d.w / 2, d.y + d.h / 2, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Partyhouse Prank Stations
    for (const pr of map.pranks || []) {
      const st = round.pranks[pr.id] || { done: false };
      const pulse = 1 + Math.sin(worldTime * 5 + pr.x) * 0.12;
      ctx.save();
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, st.done ? 22 : 28 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = st.done ? "rgba(75, 227, 168, 0.25)" : "rgba(255, 217, 15, 0.28)";
      ctx.fill();
      ctx.strokeStyle = st.done ? "#4be3a8" : "#ffd90f";
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.font = "24px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(st.done ? "✅" : pr.icon, pr.x, pr.y);

      ctx.font = "900 12px 'Trebuchet MS', sans-serif";
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "#1a1423";
      const txt = st.done ? "PRANKED!" : `[F] ${pr.label}`;
      ctx.strokeText(txt, pr.x, pr.y + 34);
      ctx.fillStyle = st.done ? "#4be3a8" : "#fff";
      ctx.fillText(txt, pr.x, pr.y + 34);
      ctx.restore();
    }

    // Helper for in-world items (slowly spins + subtly hovers up & down)
    function drawWorldCollectible(imgKey, x, y, size, phase, glowColor) {
      const hover = Math.sin(worldTime * 2.4 + phase) * 5.0;
      const spinAngle = worldTime * 0.85 + phase;
      const shadowScale = 1 - hover * 0.03;

      ctx.save();
      // Subtle glowing halo on floor
      ctx.fillStyle = glowColor;
      ctx.globalAlpha = 0.24 + 0.08 * Math.sin(worldTime * 3 + phase);
      ctx.beginPath();
      ctx.ellipse(x, y + 18, 22 * shadowScale, 9.5 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Soft ground shadow synced to hover height
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.beginPath();
      ctx.ellipse(x, y + 18, 16 * shadowScale, 7 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Slowly spinning, subtly hovering item sprite (stays full-size & crisp!)
      ctx.translate(x, y - 4 + hover);
      ctx.rotate(spinAngle);
      const img = ITEM_IMGS[imgKey];
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, -size / 2, -size / 2, size, size);
      } else {
        ctx.fillStyle = glowColor;
        ctx.strokeStyle = "#1a1423";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // Floor Pickups (slow spin + subtle hover!)
    for (const pk of round.pickups) {
      if (pk.respawn > 0) continue;
      const imgKey = pk.type === "donut" ? "donut" : pk.type === "squishee" ? "squishee" : "skateboard";
      const glow = pk.type === "donut" ? "#ff69b4" : pk.type === "squishee" ? "#48cae4" : "#ffd90f";
      const sz = imgKey === "skateboard" ? 52 : 42;
      drawWorldCollectible(imgKey, pk.x, pk.y, sz, pk.idx * 1.6, glow);
    }

    // Dropped Pink Donut Baits (slow spin + subtle hover!)
    for (let bi = 0; bi < round.baits.length; bi++) {
      const b = round.baits[bi];
      const pulse = 1 + Math.sin(worldTime * 6 + bi) * 0.12;
      ctx.save();
      ctx.strokeStyle = "#ff69b4";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(b.x, b.y + 4, 22 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      drawWorldCollectible("donut", b.x, b.y, 38, bi * 2.1, "#ff69b4");
    }
  }

  function drawWallsAndFurniture(map) {
    for (const w of map.walls) {
      ctx.save();
      // Drop shadow
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(w.x + 5, w.y + 7, w.w, w.h);

      // Base body
      ctx.fillStyle = w.color || "#6c5ce7";
      ctx.strokeStyle = "#1a1423";
      ctx.lineWidth = 3.5;
      ctx.fillRect(w.x, w.y, w.w, w.h);

      // Top 2.5D bevel strip
      ctx.fillStyle = w.top || "#a29bfe";
      const bevelH = Math.min(12, w.h * 0.36);
      ctx.fillRect(w.x + 2, w.y + 2, Math.max(0, w.w - 4), bevelH);

      // Special props detail
      if (w.kind === "car") {
        ctx.fillStyle = "#8ecae6";
        ctx.fillRect(w.x + w.w * 0.22, w.y + 14, w.w * 0.56, w.h - 28);
        ctx.strokeRect(w.x + w.w * 0.22, w.y + 14, w.w * 0.56, w.h - 28);
      } else if (w.kind === "couch") {
        ctx.strokeStyle = "rgba(26,20,35,0.45)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(w.x + w.w / 3, w.y + 14);
        ctx.lineTo(w.x + w.w / 3, w.y + w.h);
        ctx.moveTo(w.x + (w.w * 2) / 3, w.y + 14);
        ctx.lineTo(w.x + (w.w * 2) / 3, w.y + w.h);
        ctx.stroke();
      } else if (w.kind === "arcade") {
        ctx.fillStyle = (Math.floor(worldTime * 4) % 2 === 0) ? "#4cc9f0" : "#ffd90f";
        ctx.fillRect(w.x + 12, w.y + 14, w.w - 24, w.h - 24);
      }

      // Ink outline
      ctx.strokeStyle = "#1a1423";
      ctx.lineWidth = 3.5;
      ctx.strokeRect(w.x, w.y, w.w, w.h);

      if (w.label) {
        ctx.font = "900 11px 'Trebuchet MS', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#1a1423";
        ctx.strokeText(w.label, w.x + w.w / 2, w.y + w.h / 2 + 2);
        ctx.fillStyle = "#ffffff";
        ctx.fillText(w.label, w.x + w.w / 2, w.y + w.h / 2 + 2);
      }
      ctx.restore();
    }
  }

  function drawSurvivorSprite(c, x, y, angle, shirtColor, skinId, opts = {}) {
    const skin = skinId || "bart";
    const scale = opts.scale || 1;
    const bob = opts.moving ? Math.sin(worldTime * 15) * 3 : opts.dance ? Math.sin(worldTime * 14) * 5 : 0;
    const tilt = opts.dance ? Math.sin(worldTime * 12) * 0.16 : 0;

    c.save();
    // Shadow
    c.fillStyle = "rgba(0,0,0,0.28)";
    c.beginPath();
    c.ellipse(x, y + 18 * scale, 17 * scale * (opts.shadowScale || 1), 8 * scale * (opts.shadowScale || 1), 0, 0, Math.PI * 2);
    c.fill();

    c.translate(x, y + bob * scale);
    c.scale(scale, scale);
    c.rotate(tilt);

    if (opts.invuln && Math.floor(worldTime * 16) % 2 === 0) {
      c.globalAlpha = 0.55;
    }

    // Skateboard under Bart when dashing / Squishee boosted!
    if (opts.dashing) {
      c.save();
      const sb = ITEM_IMGS.skateboard;
      if (sb && sb.complete && sb.naturalWidth > 0) {
        c.translate(0, 14);
        c.rotate(Math.cos(angle) < 0 ? -0.15 : 0.15);
        c.drawImage(sb, -24, -18, 48, 48);
      } else {
        c.rotate(angle);
        c.fillStyle = skin === "bartman" ? "#9b5de5" : "#48cae4";
        c.strokeStyle = "#1a1423";
        c.lineWidth = 3;
        roundRect(c, -22, 10, 44, 12, 6);
        c.fill();
        c.stroke();
      }
      c.restore();
    }

    c.strokeStyle = "#1a1423";
    c.lineWidth = 3;

    // Flowing Cape for Bartman (Hit & Run) or El Barto!
    if (skin === "bartman" || skin === "el_barto") {
      const flutter = Math.sin(worldTime * (opts.moving ? 14 : 4)) * 3.5;
      c.fillStyle = skin === "bartman" ? "#6d28d9" : "#221d33";
      c.beginPath();
      c.moveTo(-12, -5);
      c.lineTo(12, -5);
      c.lineTo(18 + flutter * 0.5, 17);
      c.lineTo(7, 13);
      c.lineTo(0, 18);
      c.lineTo(-7, 13);
      c.lineTo(-18 + flutter * 0.5, 17);
      c.closePath();
      c.fill();
      c.stroke();
    }

    if (skin === "lisa") {
      // Lisa's red-orange sleeveless dress (triangular skirt)
      c.fillStyle = "#ff4d2e";
      c.beginPath();
      c.moveTo(-10, -7);
      c.lineTo(10, -7);
      c.lineTo(15, 16);
      c.lineTo(-15, 16);
      c.closePath();
      c.fill();
      c.stroke();

      // White pearl necklace!
      c.fillStyle = "#ffffff";
      for (let i = -3; i <= 3; i++) {
        c.beginPath();
        c.arc(i * 3.1, -5.5 + Math.abs(i) * 0.45, 2.3, 0, Math.PI * 2);
        c.fill();
        c.stroke();
      }
    } else {
      // Shorts
      c.fillStyle = skin === "bartman" ? "#5b21b6" : skin === "el_barto" ? "#1e1b2e" : "#2b6cb0";
      roundRect(c, -11, 6, 22, 11, 4);
      c.fill();
      c.stroke();

      // Shirt / Suit
      if (skin === "bartman") {
        c.fillStyle = "#7c3aed";
      } else if (skin === "el_barto") {
        c.fillStyle = "#2d2842";
      } else if (skin === "krusty_kid") {
        c.fillStyle = "#65c466";
      } else {
        c.fillStyle = shirtColor || "#ff5a36";
      }
      roundRect(c, -13, -7, 26, 16, 6);
      c.fill();
      c.stroke();

      // Bartman golden "B" chest emblem & belt
      if (skin === "bartman") {
        c.fillStyle = "#ffd90f";
        c.beginPath();
        c.ellipse(0, 1, 6.2, 4.2, 0, 0, Math.PI * 2);
        c.fill();
        c.lineWidth = 1.6;
        c.stroke();
        c.fillStyle = "#1a1423";
        c.font = "900 7px 'Trebuchet MS', sans-serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText("B", 0, 1.5);
        c.lineWidth = 3;
      } else if (skin === "krusty_kid") {
        c.fillStyle = "#ffd90f";
        c.font = "10px sans-serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText("★", 0, 2);
      }
    }

    // Head & Hair per skin
    c.fillStyle = "#ffd90f";
    if (skin === "lisa") {
      // Lisa's iconic starfish spiky hair silhouette!
      c.beginPath();
      c.moveTo(-12, -10);
      c.lineTo(-19, -14);
      c.lineTo(-13, -19);
      c.lineTo(-16, -27);
      c.lineTo(-7, -23);
      c.lineTo(-3, -32);
      c.lineTo(3, -24);
      c.lineTo(10, -30);
      c.lineTo(11, -21);
      c.lineTo(18, -22);
      c.lineTo(13, -14);
      c.lineTo(17, -9);
      c.quadraticCurveTo(10, -4, 0, -4);
      c.quadraticCurveTo(-10, -4, -12, -10);
      c.closePath();
      c.fill();
      c.stroke();
    } else {
      // Bart spiky yellow head
      c.beginPath();
      c.moveTo(-12, -16);
      c.lineTo(-10, -29);
      c.lineTo(-6, -21);
      c.lineTo(-3, -31);
      c.lineTo(0, -21);
      c.lineTo(3, -31);
      c.lineTo(6, -21);
      c.lineTo(10, -29);
      c.lineTo(12, -16);
      c.quadraticCurveTo(13, -4, 0, -4);
      c.quadraticCurveTo(-13, -4, -12, -16);
      c.closePath();
      c.fill();
      c.stroke();
    }

    // Bartman Purple Cowl / Mask (Simpsons: Hit & Run style!)
    if (skin === "bartman") {
      c.fillStyle = "#7c3aed";
      c.beginPath();
      c.moveTo(-13, -11);
      c.lineTo(-13, -23);
      c.lineTo(-15, -31); // Left pointy bat ear
      c.lineTo(-7, -22);
      c.lineTo(7, -22);
      c.lineTo(15, -31); // Right pointy bat ear
      c.lineTo(13, -23);
      c.lineTo(13, -11);
      c.lineTo(6, -12);
      c.lineTo(0, -10);
      c.lineTo(-6, -12);
      c.closePath();
      c.fill();
      c.stroke();
    } else if (skin === "el_barto") {
      // Bandit eye mask
      c.fillStyle = "#4c1d95";
      roundRect(c, -12.5, -18.5, 25, 8.5, 4);
      c.fill();
      c.stroke();
    }

    // Eyes
    const lx = Math.cos(angle) * 2.2;
    const ly = Math.sin(angle) * 1.4;
    if (skin === "bartman") {
      // Heroic white superhero mask eye slits!
      c.fillStyle = "#ffffff";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-10, -17);
      c.lineTo(-2.5, -15);
      c.lineTo(-8.5, -12.5);
      c.closePath();
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(10, -17);
      c.lineTo(2.5, -15);
      c.lineTo(8.5, -12.5);
      c.closePath();
      c.fill();
      c.stroke();
      c.lineWidth = 3;
    } else {
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.arc(-4.5, -14, 4.6, 0, Math.PI * 2);
      c.arc(4.5, -14, 4.6, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      c.fillStyle = "#1a1423";
      c.beginPath();
      c.arc(-4.5 + lx * 0.7, -14 + ly * 0.7, 1.7, 0, Math.PI * 2);
      c.arc(4.5 + lx * 0.7, -14 + ly * 0.7, 1.7, 0, Math.PI * 2);
      c.fill();

      // Lisa's cute eyelashes
      if (skin === "lisa") {
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(-8.5, -17.5);
        c.lineTo(-10.5, -19.5);
        c.moveTo(-5.5, -18.8);
        c.lineTo(-6.2, -21);
        c.moveTo(8.5, -17.5);
        c.lineTo(10.5, -19.5);
        c.moveTo(5.5, -18.8);
        c.lineTo(6.2, -21);
        c.stroke();
        c.lineWidth = 3;
      }
    }

    // Mouth / grin
    c.beginPath();
    c.arc(0, -8.5, 4.5, 0.15, Math.PI - 0.15);
    c.lineWidth = 2;
    c.stroke();
    c.lineWidth = 3;

    // Hats for El Barto & Kamp Krusty Bart
    if (skin === "el_barto") {
      c.fillStyle = "#1e1b2e";
      c.beginPath();
      c.ellipse(0, -24, 17, 4.5, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      roundRect(c, -9, -34, 18, 10, 4);
      c.fill();
      c.stroke();
    } else if (skin === "krusty_kid") {
      c.fillStyle = "#e63946";
      c.beginPath();
      c.arc(0, -22, 12.5, Math.PI, 0);
      c.closePath();
      c.fill();
      c.stroke();
      // Cap visor
      c.fillStyle = "#ffffff";
      roundRect(c, -4, -24, 17, 4.5, 2.5);
      c.fill();
      c.stroke();
    }

    // Held Donut indicator
    if (opts.heldItem === "donut") {
      const dn = ITEM_IMGS.donut;
      if (dn && dn.complete && dn.naturalWidth > 0) {
        c.drawImage(dn, 11, -14, 22, 22);
      } else {
        c.font = "15px sans-serif";
        c.fillText("🍩", 14, -4);
      }
    }

    c.restore();
  }

  function drawBart(x, y, angle, shirtColor, name, opts = {}) {
    drawSurvivorSprite(ctx, x, y, angle, shirtColor, opts.skin || "bart", opts);

    // Nameplate & HP hearts
    drawNameplate(x, y - 42, name, opts.isMe ? "#ffd90f" : "#ffffff", opts.hp);
    if (opts.chat) drawSpeechBubble(x, y - 62, opts.chat);
  }

  function drawHunterSprite(c, x, y, angle, skinId, opts = {}) {
    const skin = skinId || "homer";
    const scale = opts.scale || 1;
    const stomp = opts.moving ? Math.sin(worldTime * 11) * 3.5 : 0;

    c.save();
    if (opts.rage) {
      c.fillStyle = "rgba(255, 50, 50, 0.25)";
      c.beginPath();
      c.arc(x, y, 36 * scale + Math.sin(worldTime * 15) * 4, 0, Math.PI * 2);
      c.fill();
    }

    // Shadow
    c.fillStyle = "rgba(0,0,0,0.34)";
    c.beginPath();
    c.ellipse(x, y + 22 * scale, 23 * scale, 10 * scale, 0, 0, Math.PI * 2);
    c.fill();

    c.translate(x, y + stomp * scale);
    c.scale(scale, scale);
    c.strokeStyle = "#1a1423";
    c.lineWidth = 3.5;

    // Sideshow Bob giant red clown shoes peeking out!
    if (skin === "sideshow_bob") {
      c.fillStyle = "#e63946";
      c.beginPath();
      c.ellipse(-12, 19, 10, 5, 0, 0, Math.PI * 2);
      c.ellipse(12, 19, 10, 5, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    }

    // Pants / Lower body
    if (skin === "moe") c.fillStyle = "#4b5563";
    else if (skin === "sideshow_bob") c.fillStyle = "#5b21b6";
    else if (skin === "willie") c.fillStyle = "#2d6a4f";
    else if (skin === "skinner") c.fillStyle = "#334155";
    else if (skin === "wiggum") c.fillStyle = "#1d4ed8";
    else c.fillStyle = "#3b82f6";
    roundRect(c, -16, 7, 32, 13, 5);
    c.fill();
    c.stroke();

    // Torso / Outfit
    if (skin === "moe") {
      // White bartender shirt
      c.fillStyle = "#e2e8f0";
      c.beginPath();
      c.ellipse(0, 1, 17, 14, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      // White tavern apron over lower torso
      c.fillStyle = "#ffffff";
      roundRect(c, -12, 2, 24, 15, 4);
      c.fill();
      c.stroke();
      // Black bartender bowtie!
      c.fillStyle = "#1a1423";
      c.beginPath();
      c.moveTo(0, -6);
      c.lineTo(-7, -10);
      c.lineTo(-7, -2);
      c.closePath();
      c.moveTo(0, -6);
      c.lineTo(7, -10);
      c.lineTo(7, -2);
      c.closePath();
      c.fill();
    } else if (skin === "sideshow_bob") {
      // Teal shirt & maroon vest
      c.fillStyle = "#0ea5e9";
      c.beginPath();
      c.ellipse(0, 1, 17, 14, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "#9d174d";
      roundRect(c, -10, -6, 20, 14, 4);
      c.fill();
      c.stroke();
    } else if (skin === "willie") {
      // Green coveralls over pale shirt
      c.fillStyle = "#d8f3dc";
      c.beginPath();
      c.ellipse(0, 2, 18, 14, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "#2d6a4f";
      roundRect(c, -13, -3, 26, 14, 4);
      c.fill();
      c.stroke();
      // Suspender straps
      c.fillRect(-10, -9, 5, 8);
      c.fillRect(5, -9, 5, 8);
    } else if (skin === "skinner") {
      // Principal suit jacket + pink tie
      c.fillStyle = "#475569";
      c.beginPath();
      c.ellipse(0, 2, 18, 14, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "#bae6fd";
      c.beginPath();
      c.moveTo(-6, -8);
      c.lineTo(6, -8);
      c.lineTo(0, 4);
      c.closePath();
      c.fill();
      c.fillStyle = "#f472b6";
      c.fillRect(-2, -6, 4, 11);
    } else if (skin === "wiggum") {
      // Police uniform + gold badge
      c.fillStyle = "#38bdf8";
      c.beginPath();
      c.ellipse(0, 2, 20, 15, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "#1e3a8a";
      c.fillRect(-2.5, -7, 5, 13);
      c.fillStyle = "#ffd90f";
      c.beginPath();
      c.arc(8, -1, 4, 0, Math.PI * 2);
      c.fill();
      c.lineWidth = 1.8;
      c.stroke();
      c.lineWidth = 3.5;
    } else {
      // Classic Homer white polo & big belly
      c.fillStyle = "#f8fafc";
      c.beginPath();
      c.ellipse(0, 2, 19, 15, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    }

    // Reaching Grabbing Hands when lunging!
    if (opts.lunging) {
      c.save();
      c.rotate(angle);
      c.fillStyle = "#ffd90f";
      c.beginPath();
      c.arc(26, -10, 7, 0, Math.PI * 2);
      c.arc(26, 10, 7, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.restore();
    }

    // Sideshow Bob giant palm-tree hair BEHIND head!
    if (skin === "sideshow_bob") {
      c.fillStyle = "#dc2626";
      c.beginPath();
      const spikes = 9;
      for (let i = 0; i < spikes; i++) {
        const a = Math.PI + (i / (spikes - 1)) * Math.PI;
        const r1 = 29 + (i % 2) * 5;
        const r2 = 15;
        const tx = Math.cos(a) * r1;
        const ty = -20 + Math.sin(a) * r1;
        const mx = Math.cos(a + 0.18) * r2;
        const my = -20 + Math.sin(a + 0.18) * r2;
        if (i === 0) c.moveTo(-22, -12);
        c.lineTo(tx, ty);
        c.lineTo(mx, my);
      }
      c.lineTo(22, -12);
      c.closePath();
      c.fill();
      c.stroke();
    }

    // Yellow Head
    c.fillStyle = "#ffd90f";
    c.beginPath();
    c.ellipse(0, -17, skin === "moe" ? 13.5 : 15, skin === "moe" ? 17.5 : 17, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Skin-specific Hair / Hats / Beards
    if (skin === "moe") {
      // Moe's messy grey-brown wavy hair tufts on top & sides!
      c.fillStyle = "#6b7280";
      c.beginPath();
      c.moveTo(-15, -18);
      c.quadraticCurveTo(-20, -28, -11, -33);
      c.quadraticCurveTo(-4, -37, 2, -33);
      c.quadraticCurveTo(12, -37, 15, -28);
      c.quadraticCurveTo(20, -23, 14, -17);
      c.quadraticCurveTo(9, -27, 0, -26);
      c.quadraticCurveTo(-9, -27, -15, -18);
      c.closePath();
      c.fill();
      c.stroke();
    } else if (skin === "willie") {
      // Fiery orange hair & big bushy beard!
      c.fillStyle = "#ea580c";
      c.beginPath();
      c.moveTo(-15, -20);
      c.lineTo(-17, -33);
      c.lineTo(-8, -30);
      c.lineTo(0, -37);
      c.lineTo(8, -30);
      c.lineTo(17, -33);
      c.lineTo(15, -20);
      c.quadraticCurveTo(0, -27, -15, -20);
      c.closePath();
      c.fill();
      c.stroke();
      // Bushy Scottish beard
      c.beginPath();
      c.moveTo(-13, -12);
      c.quadraticCurveTo(-15, 1, 0, 2);
      c.quadraticCurveTo(15, 1, 13, -12);
      c.quadraticCurveTo(0, -14, -13, -12);
      c.closePath();
      c.fill();
      c.stroke();
    } else if (skin === "skinner") {
      // Neat parted grey hair
      c.fillStyle = "#94a3b8";
      c.beginPath();
      c.arc(0, -23, 14.5, Math.PI, 0);
      c.lineTo(14, -18);
      c.quadraticCurveTo(4, -24, -14, -19);
      c.closePath();
      c.fill();
      c.stroke();
    } else if (skin === "wiggum") {
      // Blue hair tufts + Springfield Police cap!
      c.fillStyle = "#2563eb";
      c.beginPath();
      c.arc(-14, -17, 5, 0, Math.PI * 2);
      c.arc(14, -17, 5, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      // Police Cap
      c.fillStyle = "#1e3a8a";
      c.beginPath();
      c.ellipse(0, -30, 17, 7, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "#111827";
      c.beginPath();
      c.ellipse(0, -25, 15, 3.5, 0, 0, Math.PI);
      c.fill();
      c.stroke();
      // Gold shield on cap
      c.fillStyle = "#ffd90f";
      c.beginPath();
      c.arc(0, -30, 3.8, 0, Math.PI * 2);
      c.fill();
    } else if (skin === "homer") {
      // Two little Homer hair loops on top
      c.beginPath();
      c.arc(-3, -34, 5, Math.PI, 0);
      c.stroke();
      c.beginPath();
      c.arc(3, -33, 5, Math.PI, 0);
      c.stroke();
      // Iconic Brown 5-o'clock Beard Muzzle
      c.fillStyle = "#cfa06c";
      c.beginPath();
      c.ellipse(0, -9, 12.5, 8.5, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    }

    // Mouth / Snout
    c.fillStyle = "#5c1a1b";
    c.beginPath();
    if (opts.eating) {
      c.arc(0, -8, 4.5, 0, Math.PI * 2);
    } else if (skin === "moe") {
      // Grumpy scowl
      c.ellipse(0, -8, 7, opts.lunging ? 5 : 2.8, 0, 0, Math.PI * 2);
    } else {
      c.ellipse(0, -8.5, 6.5, opts.lunging ? 5 : 3.5, 0, 0, Math.PI * 2);
    }
    c.fill();

    if (skin === "wiggum") {
      // Cute pig snout nose
      c.fillStyle = "#facc15";
      c.beginPath();
      c.ellipse(0, -13.5, 5, 3.5, 0, 0, Math.PI * 2);
      c.fill();
      c.lineWidth = 2;
      c.stroke();
      c.fillStyle = "#1a1423";
      c.beginPath();
      c.arc(-1.8, -13.5, 1.1, 0, Math.PI * 2);
      c.arc(1.8, -13.5, 1.1, 0, Math.PI * 2);
      c.fill();
      c.lineWidth = 3.5;
    }

    // Big Googly Eyes
    const lx = Math.cos(angle) * 2.5;
    const ly = Math.sin(angle) * 1.6;
    c.fillStyle = opts.rage ? "#ffe5e5" : "#ffffff";
    c.beginPath();
    c.arc(-5.5, -19, 5.3, 0, Math.PI * 2);
    c.arc(5.5, -19, 5.3, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.fillStyle = opts.rage ? "#dc2626" : "#1a1423";
    c.beginPath();
    c.arc(-5.5 + lx * 0.7, -19 + ly * 0.7, 2.0, 0, Math.PI * 2);
    c.arc(5.5 + lx * 0.7, -19 + ly * 0.7, 2.0, 0, Math.PI * 2);
    c.fill();

    // Angry Eyebrows
    if (!opts.eating && !opts.stunned) {
      c.strokeStyle = skin === "willie" ? "#c2410c" : "#1a1423";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(-11, -26);
      c.lineTo(-2, -23);
      c.moveTo(11, -26);
      c.lineTo(2, -23);
      c.stroke();
    }

    // Spinning Stun Stars or Donut Icon
    if (opts.stunned) {
      for (let i = 0; i < 3; i++) {
        const a = worldTime * 6 + (i * Math.PI * 2) / 3;
        c.font = "14px sans-serif";
        c.fillText("⭐", Math.cos(a) * 18 - 7, -38 + Math.sin(a) * 6);
      }
    } else if (opts.eating) {
      const dn = ITEM_IMGS.donut;
      if (dn && dn.complete && dn.naturalWidth > 0) {
        c.drawImage(dn, -12, -52, 24, 24);
      } else {
        c.font = "18px sans-serif";
        c.fillText("🍩", -9, -36);
      }
    }

    c.restore();
  }

  function drawHomer(x, y, angle, name, opts = {}) {
    drawHunterSprite(ctx, x, y, angle, opts.skin || "homer", opts);
    drawNameplate(x, y - 48, name, "#ff6b6b", null);
    if (opts.chat) drawSpeechBubble(x, y - 68, opts.chat);
  }

  function drawNameplate(x, y, name, color, hp) {
    ctx.save();
    ctx.font = "900 12px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = "#1a1423";
    const label = typeof hp === "number" ? `${name} ${hp > 50 ? "❤️❤️" : "❤️"}` : name;
    ctx.strokeText(label, x, y);
    ctx.fillStyle = color;
    ctx.fillText(label, x, y);
    ctx.restore();
  }

  function drawSpeechBubble(x, y, text) {
    ctx.save();
    ctx.font = "800 12px 'Trebuchet MS', sans-serif";
    const w = Math.min(200, ctx.measureText(text).width + 18);
    const h = 24;
    ctx.fillStyle = "#fff9e6";
    ctx.strokeStyle = "#1a1423";
    ctx.lineWidth = 2.5;
    roundRect(ctx, x - w / 2, y - h, w, h, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#1a1423";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y - h / 2 + 1, 188);
    ctx.restore();
  }

  function drawHomerRadarArrows() {
    for (const [pid, rp] of mp.remotePlayers.entries()) {
      const entry = round.roster[pid];
      if (!entry || !entry.alive || entry.role !== "bart" || rp.inLobby) continue;
      const a = Math.atan2(rp.y - me.y, rp.x - me.x);
      const ax = me.x + Math.cos(a) * 62;
      const ay = me.y + Math.sin(a) * 62;
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(a);
      ctx.fillStyle = "#ffd90f";
      ctx.strokeStyle = "#1a1423";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(12, 0);
      ctx.lineTo(-8, -8);
      ctx.lineTo(-4, 0);
      ctx.lineTo(-8, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawMinimap(map, viewingRound) {
    const isCompact = touchState.enabled || canvas.width <= 900;
    const mw = isCompact ? 116 : 175;
    const mh = Math.round((map.height / map.width) * mw);
    const x0 = canvas.width - mw - 12;
    const y0 = isCompact ? (canvas.width <= 600 ? 64 : 12) : canvas.height - mh - 14;
    const sx = mw / map.width;
    const sy = mh / map.height;

    ctx.save();
    ctx.fillStyle = "rgba(18, 14, 34, 0.84)";
    ctx.strokeStyle = "#1a1423";
    ctx.lineWidth = 3.5;
    roundRect(ctx, x0 - 4, y0 - 4, mw + 8, mh + 8, 10);
    ctx.fill();
    ctx.stroke();

    // Walls
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    for (const w of map.walls) {
      ctx.fillRect(x0 + w.x * sx, y0 + w.y * sy, Math.max(1.5, w.w * sx), Math.max(1.5, w.h * sy));
    }

    if (viewingRound) {
      // Undone Pranks
      for (const pr of map.pranks || []) {
        const st = round.pranks[pr.id];
        ctx.fillStyle = st && st.done ? "#4be3a8" : "#ffd90f";
        ctx.beginPath();
        ctx.arc(x0 + pr.x * sx, y0 + pr.y * sy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      // Homer dot (shown if you are Homer, spectating, or Homer is close!)
      if (round.isBotHomer) {
        const showH = me.spectating || Math.hypot(me.x - round.bot.x, me.y - round.bot.y) < 520;
        if (showH) {
          ctx.fillStyle = "#ff4d4d";
          ctx.beginPath();
          ctx.arc(x0 + round.bot.x * sx, y0 + round.bot.y * sy, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      for (const [pid, rp] of mp.remotePlayers.entries()) {
        if (rp.inLobby) continue;
        const entry = round.roster[pid];
        if (!entry || !entry.alive) continue;
        if (entry.role === "homer" && !me.spectating && me.role === "bart" && Math.hypot(me.x - rp.x, me.y - rp.y) > 520) {
          continue;
        }
        ctx.fillStyle = entry.role === "homer" ? "#ff4d4d" : "#48cae4";
        ctx.beginPath();
        ctx.arc(x0 + rp.x * sx, y0 + rp.y * sy, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Local Player dot
    if (!me.spectating) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(x0 + me.x * sx, y0 + me.y * sy, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  // ================= MAIN RAF LOOP =================
  function loop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
