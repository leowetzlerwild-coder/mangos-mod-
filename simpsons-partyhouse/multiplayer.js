// Simpsons Partyhouse — Zero-Backend Online Multiplayer Engine
// Native MQTT 3.1.1 over Secure WebSockets (works on GitHub Pages with ZERO server!)
// Plus automatic BroadcastChannel mirror so 2 tabs on the same device connect even offline!

(function (global) {
  const BROKERS = [
    "wss://broker.emqx.io:8084/mqtt",
    "wss://broker.hivemq.com:8884/mqtt",
    "wss://test.mosquitto.org:8081/mqtt",
  ];
  const TOPIC_PREFIX = "simpsons_partyhouse_v1";
  const SERVER_TTL_MS = 9500;
  const PLAYER_TTL_MS = 6500;

  const encoder = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;
  const decoder = typeof TextDecoder !== "undefined" ? new TextDecoder() : null;

  function utf8Encode(str) {
    if (encoder) return encoder.encode(str);
    const out = [];
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      if (c < 128) out.push(c);
      else if (c < 2048) out.push(192 | (c >> 6), 128 | (c & 63));
      else out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
    return new Uint8Array(out);
  }

  function utf8Decode(bytes) {
    if (decoder) return decoder.decode(bytes);
    let s = "";
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return s;
  }

  function encodeRemainingLength(len) {
    const out = [];
    let x = len;
    do {
      let digit = x % 128;
      x = Math.floor(x / 128);
      if (x > 0) digit |= 128;
      out.push(digit);
    } while (x > 0);
    return out;
  }

  function encodeMqttString(str) {
    const bytes = utf8Encode(str);
    const out = new Uint8Array(2 + bytes.length);
    out[0] = (bytes.length >> 8) & 0xff;
    out[1] = bytes.length & 0xff;
    out.set(bytes, 2);
    return out;
  }

  function buildPacket(typeByte, bodyParts) {
    let bodyLen = 0;
    for (let i = 0; i < bodyParts.length; i++) bodyLen += bodyParts[i].length;
    const rem = encodeRemainingLength(bodyLen);
    const pkt = new Uint8Array(1 + rem.length + bodyLen);
    pkt[0] = typeByte;
    for (let i = 0; i < rem.length; i++) pkt[1 + i] = rem[i];
    let off = 1 + rem.length;
    for (let i = 0; i < bodyParts.length; i++) {
      pkt.set(bodyParts[i], off);
      off += bodyParts[i].length;
    }
    return pkt;
  }

  function buildConnectPacket(clientId) {
    const varHeader = new Uint8Array([0x00, 0x04, 0x4d, 0x51, 0x54, 0x54, 0x04, 0x02, 0x00, 0x1e]);
    return buildPacket(0x10, [varHeader, encodeMqttString(clientId)]);
  }

  function buildSubscribePacket(packetId, topicFilter) {
    const varHeader = new Uint8Array([(packetId >> 8) & 0xff, packetId & 0xff]);
    const qos = new Uint8Array([0x00]);
    return buildPacket(0x82, [varHeader, encodeMqttString(topicFilter), qos]);
  }

  function buildUnsubscribePacket(packetId, topicFilter) {
    const varHeader = new Uint8Array([(packetId >> 8) & 0xff, packetId & 0xff]);
    return buildPacket(0xa2, [varHeader, encodeMqttString(topicFilter)]);
  }

  function buildPublishPacket(topic, payloadStr) {
    return buildPacket(0x30, [encodeMqttString(topic), utf8Encode(payloadStr)]);
  }

  function buildPingPacket() {
    return new Uint8Array([0xc0, 0x00]);
  }

  function concatUint8(a, b) {
    if (!a || a.length === 0) return b;
    const out = new Uint8Array(a.length + b.length);
    out.set(a, 0);
    out.set(b, a.length);
    return out;
  }

  function parseMqttBuffer(buf, onPublish, onConnack) {
    let offset = 0;
    while (offset + 2 <= buf.length) {
      const header = buf[offset];
      let mult = 1;
      let remLen = 0;
      let idx = offset + 1;
      let completeLen = false;
      while (idx < buf.length) {
        const b = buf[idx++];
        remLen += (b & 127) * mult;
        mult *= 128;
        if ((b & 128) === 0) {
          completeLen = true;
          break;
        }
        if (mult > 128 * 128 * 128) return new Uint8Array(0);
      }
      if (!completeLen) break;
      const totalLen = idx - offset + remLen;
      if (offset + totalLen > buf.length) break;

      const pktType = header & 0xf0;
      if (pktType === 0x20 && remLen >= 2) {
        if (onConnack) onConnack(buf[idx + 1]);
      } else if (pktType === 0x30 && remLen >= 2) {
        const qos = (header >> 1) & 0x03;
        const tLen = (buf[idx] << 8) | buf[idx + 1];
        const tStart = idx + 2;
        const tEnd = tStart + tLen;
        if (tEnd <= offset + totalLen) {
          const topic = utf8Decode(buf.subarray(tStart, tEnd));
          const pStart = qos > 0 ? tEnd + 2 : tEnd;
          const payload = utf8Decode(buf.subarray(pStart, offset + totalLen));
          if (onPublish) onPublish(topic, payload);
        }
      }
      offset += totalLen;
    }
    return offset === 0 ? buf : buf.subarray(offset);
  }

  function randomId(len = 8) {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let s = "";
    for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  }

  const BART_SHIRTS = [
    "#ff5a36", // Classic Bart Red-Orange
    "#3a86ff", // Blue Bart
    "#2ec4b6", // Teal Bart
    "#9b5de5", // Purple Bart
    "#ff006e", // Pink Bart
    "#52b788", // Green Bart
    "#f77f00", // Tangerine Bart
    "#e63946", // Crimson Bart
  ];

  class PartyMultiplayer {
    constructor(callbacks = {}) {
      this.cb = callbacks;
      this.clientId = "sp_" + randomId(10);
      this.nickname = this.loadSavedName();
      this.shirtColor = this.loadSavedColor();
      this.skin = this.loadSavedSkin();
      this.homerSkin = this.loadSavedHomerSkin();

      this.ws = null;
      this.brokerIdx = 0;
      this.connected = false;
      this.connecting = false;
      this.statusText = "Connecting to Springfield Online...";
      this.rxBuf = new Uint8Array(0);
      this.nextPid = 1;
      this.pingTimer = null;
      this.reconnectTimer = null;

      // BroadcastChannel mirror for same-browser multi-tab multiplayer even offline
      this.bc = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("simpsons_partyhouse_mp_v1") : null;
      if (this.bc) {
        this.bc.onmessage = (ev) => {
          const d = ev.data;
          if (!d || d.sender === this.clientId || !d.topic) return;
          this.handleMessage(d.topic, d.payload);
        };
      }

      this.servers = new Map();
      this.currentServer = null; // { id, name, isHost, hostId, maxPlayers, isLocalOnly }
      this.remotePlayers = new Map();
      this.lastHostSeenAt = Date.now();

      this.hostBeatTimer = null;
      this.pruneTimer = setInterval(() => this.pruneStale(), 1500);

      if (typeof window !== "undefined") {
        const onUnload = () => {
          if (this.currentServer) {
            this.sendRoomEvent({ type: "leave", id: this.clientId });
            if (this.currentServer.isHost && !this.currentServer.isLocalOnly && this.remotePlayers.size === 0) {
              this.publish(`${TOPIC_PREFIX}/servers/${this.currentServer.id}`, {
                sender: this.clientId,
                id: this.currentServer.id,
                closed: true,
              });
            }
          }
        };
        window.addEventListener("pagehide", onUnload);
        window.addEventListener("beforeunload", onUnload);
      }

      setTimeout(() => this.connect(), 250);
    }

    loadSavedName() {
      try {
        const saved = localStorage.getItem("partyhouse_name");
        if (saved && saved.trim()) return saved.trim().slice(0, 16);
      } catch (_) {}
      return "ElBarto" + Math.floor(10 + Math.random() * 89);
    }

    setNickname(name) {
      const clean = String(name || "").trim().slice(0, 16) || this.nickname;
      this.nickname = clean;
      try {
        localStorage.setItem("partyhouse_name", clean);
      } catch (_) {}
    }

    loadSavedColor() {
      try {
        const saved = localStorage.getItem("partyhouse_shirt");
        if (saved && BART_SHIRTS.includes(saved)) return saved;
      } catch (_) {}
      return BART_SHIRTS[0];
    }

    setShirtColor(color) {
      if (BART_SHIRTS.includes(color)) {
        this.shirtColor = color;
        try {
          localStorage.setItem("partyhouse_shirt", color);
        } catch (_) {}
      }
    }

    loadSavedSkin() {
      try {
        const saved = localStorage.getItem("partyhouse_skin");
        if (saved && saved.trim()) return saved.trim().slice(0, 24);
      } catch (_) {}
      return "bart";
    }

    setSkin(skinId) {
      const clean = String(skinId || "bart").trim().slice(0, 24) || "bart";
      this.skin = clean;
      try {
        localStorage.setItem("partyhouse_skin", clean);
      } catch (_) {}
    }

    loadSavedHomerSkin() {
      try {
        const saved = localStorage.getItem("partyhouse_homer_skin");
        if (saved && saved.trim()) return saved.trim().slice(0, 24);
      } catch (_) {}
      return "homer";
    }

    setHomerSkin(skinId) {
      const clean = String(skinId || "homer").trim().slice(0, 24) || "homer";
      this.homerSkin = clean;
      try {
        localStorage.setItem("partyhouse_homer_skin", clean);
      } catch (_) {}
    }

    connect() {
      if (this.connected || this.connecting) return;
      if (typeof WebSocket === "undefined") {
        this.statusText = "Local Tabs Mode";
        this.notifyStatus();
        return;
      }
      this.connecting = true;
      const url = BROKERS[this.brokerIdx % BROKERS.length];
      this.statusText = "Connecting to global lobby...";
      this.notifyStatus();

      let opened = false;
      try {
        const ws = new WebSocket(url, "mqtt");
        ws.binaryType = "arraybuffer";
        this.ws = ws;

        const connectTimeout = setTimeout(() => {
          if (!this.connected && this.ws === ws) {
            try { ws.close(); } catch (_) {}
          }
        }, 6000);

        ws.onopen = () => {
          opened = true;
          this.rxBuf = new Uint8Array(0);
          ws.send(buildConnectPacket(this.clientId));
        };

        ws.onmessage = (ev) => {
          if (!(ev.data instanceof ArrayBuffer)) return;
          this.rxBuf = concatUint8(this.rxBuf, new Uint8Array(ev.data));
          this.rxBuf = parseMqttBuffer(
            this.rxBuf,
            (topic, payload) => this.handleMessage(topic, payload),
            (rc) => {
              clearTimeout(connectTimeout);
              if (rc === 0) {
                this.connected = true;
                this.connecting = false;
                this.statusText = "Online • Global Servers Ready";
                this.notifyStatus();
                this.subscribe(`${TOPIC_PREFIX}/servers/+`);
                this.subscribe(`${TOPIC_PREFIX}/ping_hosts`);
                this.publish(`${TOPIC_PREFIX}/ping_hosts`, { sender: this.clientId });

                if (this.currentServer && !this.currentServer.isLocalOnly) {
                  this.subscribe(`${TOPIC_PREFIX}/room/${this.currentServer.id}/#`);
                  this.sendRoomEvent({ type: "join", id: this.clientId, name: this.nickname });
                  if (!this.currentServer.isHost) {
                    this.sendRoomEvent({ type: "request_sync", id: this.clientId });
                  }
                }
                if (this.pingTimer) clearInterval(this.pingTimer);
                this.pingTimer = setInterval(() => {
                  if (this.ws && this.ws.readyState === 1) {
                    this.ws.send(buildPingPacket());
                  }
                }, 18000);
              } else {
                try { ws.close(); } catch (_) {}
              }
            }
          );
        };

        ws.onerror = () => {};

        ws.onclose = () => {
          clearTimeout(connectTimeout);
          if (this.pingTimer) {
            clearInterval(this.pingTimer);
            this.pingTimer = null;
          }
          const wasConnected = this.connected;
          this.connected = false;
          this.connecting = false;
          if (!opened) this.brokerIdx = (this.brokerIdx + 1) % BROKERS.length;
          this.statusText = wasConnected ? "Reconnecting to online lobby..." : "Retrying broker (Local Tabs Ready)";
          this.notifyStatus();
          if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
          this.reconnectTimer = setTimeout(() => this.connect(), 3500);
        };
      } catch (_) {
        this.connecting = false;
        this.brokerIdx = (this.brokerIdx + 1) % BROKERS.length;
        this.statusText = "Local Tabs Mode";
        this.notifyStatus();
      }
    }

    subscribe(topicFilter) {
      if (!this.ws || this.ws.readyState !== 1) return;
      const pid = this.nextPid++;
      if (this.nextPid > 65000) this.nextPid = 1;
      this.ws.send(buildSubscribePacket(pid, topicFilter));
    }

    unsubscribe(topicFilter) {
      if (!this.ws || this.ws.readyState !== 1) return;
      const pid = this.nextPid++;
      if (this.nextPid > 65000) this.nextPid = 1;
      this.ws.send(buildUnsubscribePacket(pid, topicFilter));
    }

    publish(topic, obj, localOnly = false) {
      const payload = JSON.stringify(obj);
      if (!localOnly && this.ws && this.ws.readyState === 1 && this.connected) {
        try {
          this.ws.send(buildPublishPacket(topic, payload));
        } catch (_) {}
      }
      if (this.bc && !localOnly) {
        try {
          this.bc.postMessage({ sender: this.clientId, topic, payload });
        } catch (_) {}
      }
    }

    refreshServers() {
      this.publish(`${TOPIC_PREFIX}/ping_hosts`, { sender: this.clientId });
    }

    handleMessage(topic, payloadStr) {
      let data;
      try {
        data = JSON.parse(payloadStr);
      } catch (_) {
        return;
      }
      if (!data || data.sender === this.clientId) return;

      if (topic === `${TOPIC_PREFIX}/ping_hosts`) {
        if (this.currentServer && this.currentServer.isHost && !this.currentServer.isLocalOnly) {
          this.publishHostHeartbeat();
        }
        return;
      }

      const serverPrefix = `${TOPIC_PREFIX}/servers/`;
      if (topic.startsWith(serverPrefix)) {
        const srvId = topic.slice(serverPrefix.length);
        if (data.closed) {
          this.servers.delete(srvId);
        } else if (data.name && data.id) {
          this.servers.set(srvId, {
            id: data.id,
            name: String(data.name).slice(0, 28),
            hostId: data.hostId,
            hostName: String(data.hostName || "Host").slice(0, 16),
            phase: data.phase || "lobby",
            mapId: data.mapId || "simpsons_house",
            mapName: String(data.mapName || "Simpsons House").slice(0, 24),
            playerCount: Math.max(1, Number(data.playerCount) || 1),
            maxPlayers: Math.max(2, Number(data.maxPlayers) || 10),
            isBotHomer: Boolean(data.isBotHomer),
            updatedAt: Date.now(),
          });
        }
        if (this.cb.onServerListChanged) this.cb.onServerListChanged();
        return;
      }

      if (!this.currentServer || this.currentServer.isLocalOnly) return;
      const roomPrefix = `${TOPIC_PREFIX}/room/${this.currentServer.id}/`;
      if (!topic.startsWith(roomPrefix)) return;
      const sub = topic.slice(roomPrefix.length);

      if (sub.startsWith("state/")) {
        const pid = data.id;
        if (!pid || pid === this.clientId) return;
        const now = Date.now();
        if (pid === this.currentServer.hostId) {
          this.lastHostSeenAt = now;
        }
        const existing = this.remotePlayers.get(pid);
        if (existing) {
          existing.name = String(data.name || existing.name).slice(0, 16);
          existing.shirtColor = data.shirtColor || existing.shirtColor;
          existing.skin = data.skin || existing.skin || "bart";
          existing.homerSkin = data.homerSkin || existing.homerSkin || "homer";
          existing.tx = Number(data.x) || 0;
          existing.ty = Number(data.y) || 0;
          existing.tangle = Number(data.angle) || 0;
          existing.inLobby = Boolean(data.inLobby);
          existing.role = data.role || "bart";
          existing.alive = Boolean(data.alive);
          existing.hp = typeof data.hp === "number" ? data.hp : 100;
          existing.voteIdx = typeof data.voteIdx === "number" ? data.voteIdx : -1;
          existing.moving = Boolean(data.moving);
          existing.sprinting = Boolean(data.sprinting);
          existing.stunTimer = Number(data.stunTimer) || 0;
          existing.rageTimer = Number(data.rageTimer) || 0;
          existing.heldItem = data.heldItem || null;
          existing.emote = data.emote || "";
          existing.updatedAt = now;
        } else {
          const rp = {
            id: pid,
            name: String(data.name || "Bart").slice(0, 16),
            shirtColor: data.shirtColor || BART_SHIRTS[1],
            skin: data.skin || "bart",
            homerSkin: data.homerSkin || "homer",
            x: Number(data.x) || 700,
            y: Number(data.y) || 450,
            tx: Number(data.x) || 700,
            ty: Number(data.y) || 450,
            angle: Number(data.angle) || 0,
            tangle: Number(data.angle) || 0,
            inLobby: data.inLobby !== false,
            role: data.role || "bart",
            alive: Boolean(data.alive),
            hp: typeof data.hp === "number" ? data.hp : 100,
            voteIdx: typeof data.voteIdx === "number" ? data.voteIdx : -1,
            moving: false,
            sprinting: false,
            stunTimer: 0,
            rageTimer: 0,
            heldItem: data.heldItem || null,
            emote: "",
            chatText: "",
            chatTimer: 0,
            updatedAt: now,
          };
          this.remotePlayers.set(pid, rp);
          if (this.cb.onPlayerJoined) this.cb.onPlayerJoined(rp);
        }
        return;
      }

      if (sub === "round") {
        if (data.hostId) {
          this.currentServer.hostId = data.hostId;
          this.currentServer.isHost = data.hostId === this.clientId;
          this.lastHostSeenAt = Date.now();
        }
        if (this.cb.onRoundSnapshot) this.cb.onRoundSnapshot(data);
        return;
      }

      if (sub === "events") {
        if (data.type === "leave" && data.id) {
          const left = this.remotePlayers.get(data.id);
          this.remotePlayers.delete(data.id);
          if (left && this.cb.onPlayerLeft) this.cb.onPlayerLeft(left);
        } else if (data.type === "chat") {
          const rp = this.remotePlayers.get(data.id);
          if (rp) {
            rp.chatText = String(data.text || "").slice(0, 80);
            rp.chatTimer = 5.5;
          }
          if (this.cb.onChat) {
            this.cb.onChat(data.name || "Player", String(data.text || "").slice(0, 80), data.color || "#ffd90f");
          }
        } else if (data.type === "host_claim" && data.hostId) {
          this.currentServer.hostId = data.hostId;
          this.currentServer.isHost = data.hostId === this.clientId;
          this.lastHostSeenAt = Date.now();
          this.notifyStatus();
        } else if (this.cb.onRoomEvent) {
          this.cb.onRoomEvent(data);
        }
      }
    }

    hostServer(serverName, maxPlayers = 10, isLocalOnly = false) {
      this.leaveServer(true);
      if (!isLocalOnly) this.connect();
      const cleanName = String(serverName || "").trim().slice(0, 28) || `${this.nickname}'s Partyhouse`;
      const id = "ph_" + randomId(8);
      this.currentServer = {
        id,
        name: cleanName,
        isHost: true,
        hostId: this.clientId,
        maxPlayers: Math.max(2, Math.min(12, Number(maxPlayers) || 10)),
        isLocalOnly: Boolean(isLocalOnly),
      };
      this.remotePlayers.clear();
      this.lastHostSeenAt = Date.now();

      if (!isLocalOnly) {
        this.subscribe(`${TOPIC_PREFIX}/room/${id}/#`);
        this.publishHostHeartbeat();
        if (this.hostBeatTimer) clearInterval(this.hostBeatTimer);
        this.hostBeatTimer = setInterval(() => this.publishHostHeartbeat(), 3200);
      }
      this.notifyStatus();
      return this.currentServer;
    }

    joinServer(serverInfo) {
      if (!serverInfo || !serverInfo.id) return;
      this.leaveServer(true);
      this.connect();
      this.currentServer = {
        id: serverInfo.id,
        name: serverInfo.name || "Partyhouse Server",
        isHost: false,
        hostId: serverInfo.hostId || "",
        maxPlayers: serverInfo.maxPlayers || 10,
        isLocalOnly: false,
      };
      this.remotePlayers.clear();
      this.lastHostSeenAt = Date.now();
      this.subscribe(`${TOPIC_PREFIX}/room/${serverInfo.id}/#`);
      this.sendRoomEvent({ type: "join", id: this.clientId, name: this.nickname });
      this.sendRoomEvent({ type: "request_sync", id: this.clientId });
      this.notifyStatus();
    }

    leaveServer(silent = false) {
      if (!this.currentServer) return;
      const srv = this.currentServer;
      if (this.hostBeatTimer) {
        clearInterval(this.hostBeatTimer);
        this.hostBeatTimer = null;
      }
      if (!srv.isLocalOnly) {
        this.sendRoomEvent({ type: "leave", id: this.clientId });
        if (srv.isHost && this.remotePlayers.size === 0) {
          this.publish(`${TOPIC_PREFIX}/servers/${srv.id}`, {
            sender: this.clientId,
            id: srv.id,
            closed: true,
          });
        }
        this.unsubscribe(`${TOPIC_PREFIX}/room/${srv.id}/#`);
      }
      this.currentServer = null;
      this.remotePlayers.clear();
      if (!silent) this.notifyStatus();
    }

    publishHostHeartbeat() {
      if (!this.currentServer || !this.currentServer.isHost || this.currentServer.isLocalOnly) return;
      const meta = this.cb.getHostSummary ? this.cb.getHostSummary() : {};
      this.publish(`${TOPIC_PREFIX}/servers/${this.currentServer.id}`, {
        sender: this.clientId,
        id: this.currentServer.id,
        name: this.currentServer.name,
        hostId: this.clientId,
        hostName: this.nickname,
        phase: meta.phase || "lobby",
        mapId: meta.mapId || "simpsons_house",
        mapName: meta.mapName || "Simpsons House",
        playerCount: 1 + this.remotePlayers.size,
        maxPlayers: this.currentServer.maxPlayers,
        isBotHomer: Boolean(meta.isBotHomer),
      });
    }

    sendPlayerState(state) {
      if (!this.currentServer || this.currentServer.isLocalOnly) return;
      this.publish(`${TOPIC_PREFIX}/room/${this.currentServer.id}/state/${this.clientId}`, {
        sender: this.clientId,
        id: this.clientId,
        name: this.nickname,
        shirtColor: this.shirtColor,
        skin: this.skin,
        homerSkin: this.homerSkin,
        ...state,
      });
    }

    sendRoundSnapshot(snap) {
      if (!this.currentServer || !this.currentServer.isHost || this.currentServer.isLocalOnly) return;
      this.publish(`${TOPIC_PREFIX}/room/${this.currentServer.id}/round`, {
        sender: this.clientId,
        hostId: this.clientId,
        ...snap,
      });
    }

    sendRoomEvent(evt) {
      if (!this.currentServer || this.currentServer.isLocalOnly) return;
      this.publish(`${TOPIC_PREFIX}/room/${this.currentServer.id}/events`, {
        sender: this.clientId,
        ...evt,
      });
    }

    sendChat(text) {
      const clean = String(text || "").trim().slice(0, 80);
      if (!clean) return;
      this.sendRoomEvent({
        type: "chat",
        id: this.clientId,
        name: this.nickname,
        color: this.shirtColor,
        text: clean,
      });
    }

    getTotalPlayers() {
      return 1 + this.remotePlayers.size;
    }

    getAllPlayerIds() {
      const ids = [this.clientId];
      for (const id of this.remotePlayers.keys()) ids.push(id);
      ids.sort();
      return ids;
    }

    pruneStale() {
      const now = Date.now();
      let srvChanged = false;
      for (const [id, srv] of this.servers.entries()) {
        if (now - srv.updatedAt > SERVER_TTL_MS) {
          this.servers.delete(id);
          srvChanged = true;
        }
      }
      if (srvChanged && this.cb.onServerListChanged) this.cb.onServerListChanged();

      if (!this.currentServer) return;
      for (const [pid, rp] of this.remotePlayers.entries()) {
        if (now - rp.updatedAt > PLAYER_TTL_MS) {
          this.remotePlayers.delete(pid);
          if (this.cb.onPlayerLeft) this.cb.onPlayerLeft(rp);
        }
      }

      // Automatic Host Migration if current host vanished!
      if (!this.currentServer.isLocalOnly && !this.currentServer.isHost) {
        const hostMissing =
          !this.remotePlayers.has(this.currentServer.hostId) &&
          now - this.lastHostSeenAt > 5200;
        if (hostMissing) {
          const allIds = this.getAllPlayerIds();
          if (allIds[0] === this.clientId) {
            this.currentServer.isHost = true;
            this.currentServer.hostId = this.clientId;
            this.sendRoomEvent({ type: "host_claim", hostId: this.clientId });
            if (this.hostBeatTimer) clearInterval(this.hostBeatTimer);
            this.hostBeatTimer = setInterval(() => this.publishHostHeartbeat(), 3200);
            this.publishHostHeartbeat();
            this.notifyStatus();
            if (this.cb.onBecameHost) this.cb.onBecameHost();
          }
        }
      }
    }

    notifyStatus() {
      if (this.cb.onStatusChange) this.cb.onStatusChange(this.statusText, this.connected);
    }
  }

  global.PartyMultiplayer = PartyMultiplayer;
  global.BART_SHIRTS = BART_SHIRTS;
})(window);
