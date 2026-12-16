// Simpsons Partyhouse — Procedural Placeholder Sound Effects (Web Audio API)
// Designed so custom .mp3/.wav audio files can be swapped into CUSTOM_FILES later.

(function (global) {
  class PartyAudio {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.volume = 0.45;
      // Future drop-in hook: map sound names -> file URLs / data URIs
      this.customBuffers = new Map();
      // Uploaded voice taunt clips (works on GitHub Pages & local file://)
      this.tauntSets = {
        bart: [
          { src: "assets/sounds/bart-simpson.mp3", text: "BART SIMPSON!" },
          { src: "assets/sounds/ay-caramba.mp3", text: "AY CARAMBA!" },
        ],
        lisa: [
          { src: "assets/sounds/lisa-room.mp3", text: "IF ANYONE WANTS ME, I'LL BE IN MY ROOM." },
        ],
        moe: [
          { src: "assets/sounds/moe-bum.mp3", text: "CHECK THE REAR, I KNOW I GOT A LEAKY BUM!" },
        ],
      };
      this.synthTauntSets = {
        homer: { sfx: "rage", lines: ["WHY YOU LITTLE!!", "D'OH! GET BACK HERE!"] },
        sideshow_bob: { sfx: "winHomer", lines: ["HELLO, BART...", "NO ONE ESCAPES SIDESHOW BOB!"] },
        willie: { sfx: "lunge", lines: ["GREASE ME UP!!", "GET OUTTA ME SHED!"] },
        skinner: { sfx: "countdown", lines: ["SIMPSON!! DETENTION!", "AURORA BOREALIS?!"] },
        wiggum: { sfx: "rage", lines: ["BAKE 'EM AWAY, TOYS!", "FREEZE, KID!"] },
      };
      this.tauntAudioPools = {};
      Object.keys(this.tauntSets).forEach((key) => {
        this.tauntAudioPools[key] = this.tauntSets[key].map((clip) => {
          const a = new Audio(clip.src);
          a.preload = "auto";
          return a;
        });
      });
      try {
        const saved = localStorage.getItem("partyhouse_muted");
        if (saved === "1") this.muted = true;
      } catch (_) {}
    }

    unlock() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    setMuted(m) {
      this.muted = Boolean(m);
      try {
        localStorage.setItem("partyhouse_muted", this.muted ? "1" : "0");
      } catch (_) {}
    }

    toggleMute() {
      this.setMuted(!this.muted);
      return this.muted;
    }

    playSkinTaunt(soundSet = "bart", forcedIdx) {
      if (this.tauntSets[soundSet]) {
        const clips = this.tauntSets[soundSet];
        const pool = this.tauntAudioPools[soundSet];
        const idx =
          typeof forcedIdx === "number" && forcedIdx >= 0 && forcedIdx < clips.length
            ? forcedIdx
            : Math.floor(Math.random() * clips.length);
        const clip = clips[idx];
        if (!this.muted && clip) {
          try {
            const base = pool && pool[idx];
            const inst = base ? base.cloneNode() : new Audio(clip.src);
            inst.volume = Math.min(1, Math.max(0.25, this.volume * 1.75));
            inst.play().catch(() => {});
          } catch (_) {}
        }
        return { setKey: soundSet, idx, text: clip ? clip.text : "AY CARAMBA!" };
      }

      const synth = this.synthTauntSets[soundSet] || this.synthTauntSets.homer;
      const lines = synth.lines;
      const idx =
        typeof forcedIdx === "number" && forcedIdx >= 0 && forcedIdx < lines.length
          ? forcedIdx
          : Math.floor(Math.random() * lines.length);
      this.play(synth.sfx);
      return { setKey: soundSet, idx, text: lines[idx] };
    }

    playBartTaunt(forcedIdx) {
      return this.playSkinTaunt("bart", forcedIdx);
    }

    tone(type, f1, f2, dur, gain = 0.25, delay = 0) {
      if (this.muted) return;
      this.unlock();
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(25, f1), now);
      if (f2 !== f1) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(25, f2), now + dur);
      }
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gain * this.volume, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    noise(dur, gain = 0.22, filterFreq = 900, delay = 0) {
      if (this.muted) return;
      this.unlock();
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(filterFreq, now);
      filter.Q.setValueAtTime(1.1, now);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(gain * this.volume, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(filter);
      filter.connect(g);
      g.connect(this.ctx.destination);
      src.start(now);
      src.stop(now + dur + 0.02);
    }

    play(name) {
      if (this.muted) return;
      this.unlock();
      if (!this.ctx) return;

      if (this.customBuffers.has(name)) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.customBuffers.get(name);
        const g = this.ctx.createGain();
        g.gain.value = this.volume;
        src.connect(g);
        g.connect(this.ctx.destination);
        src.start();
        return;
      }

      switch (name) {
        case "dash":
          this.noise(0.16, 0.26, 1300);
          this.tone("triangle", 260, 620, 0.14, 0.24);
          break;
        case "slingshot":
          this.tone("triangle", 190, 520, 0.09, 0.28);
          this.tone("sine", 680, 320, 0.11, 0.18, 0.05);
          break;
        case "stun":
          // Cartoon bonk + boing ("D'oh!")
          this.tone("sawtooth", 280, 110, 0.22, 0.34);
          this.tone("sine", 220, 460, 0.12, 0.22, 0.08);
          this.tone("sine", 460, 180, 0.16, 0.22, 0.18);
          break;
        case "lunge":
          this.tone("sawtooth", 145, 78, 0.18, 0.3);
          this.noise(0.12, 0.25, 450);
          break;
        case "rage":
          this.tone("sawtooth", 110, 260, 0.28, 0.3);
          this.tone("square", 165, 330, 0.28, 0.18, 0.05);
          break;
        case "hit":
          this.noise(0.14, 0.42, 700);
          this.tone("square", 240, 85, 0.2, 0.34);
          this.tone("sawtooth", 180, 72, 0.25, 0.24, 0.04);
          break;
        case "knockout":
          // Sad cartoon trombone wah-wah-waaah
          this.tone("sawtooth", 311, 293, 0.2, 0.28, 0);
          this.tone("sawtooth", 277, 261, 0.2, 0.28, 0.21);
          this.tone("sawtooth", 246, 175, 0.45, 0.32, 0.42);
          break;
        case "prank":
          this.tone("triangle", 523, 659, 0.11, 0.26, 0);
          this.tone("triangle", 659, 784, 0.11, 0.26, 0.1);
          this.tone("square", 1046, 1175, 0.18, 0.2, 0.2);
          break;
        case "pickup":
          this.tone("sine", 540, 810, 0.09, 0.24, 0);
          this.tone("sine", 810, 1080, 0.12, 0.24, 0.08);
          break;
        case "donut":
          this.tone("triangle", 320, 440, 0.08, 0.25, 0);
          this.tone("triangle", 280, 390, 0.08, 0.25, 0.11);
          this.tone("sine", 340, 520, 0.14, 0.22, 0.22);
          break;
        case "door":
          this.noise(0.11, 0.32, 340);
          this.tone("triangle", 150, 72, 0.11, 0.28);
          break;
        case "smash":
          this.noise(0.24, 0.48, 520);
          this.tone("sawtooth", 130, 50, 0.24, 0.38);
          break;
        case "bounce":
          this.tone("sine", 180, 620, 0.18, 0.3);
          this.tone("triangle", 260, 740, 0.16, 0.2, 0.05);
          break;
        case "vote":
          this.tone("sine", 620, 880, 0.1, 0.2);
          break;
        case "countdown":
          this.tone("square", 660, 660, 0.08, 0.18);
          break;
        case "roundStart":
          // Bright Simpsons-inspired Lydian cartoon horn sting!
          this.tone("triangle", 523.25, 523.25, 0.14, 0.28, 0.0);
          this.tone("triangle", 659.25, 659.25, 0.14, 0.28, 0.13);
          this.tone("triangle", 739.99, 739.99, 0.16, 0.3, 0.26);
          this.tone("triangle", 880.0, 783.99, 0.28, 0.32, 0.42);
          break;
        case "winBarts":
          this.tone("triangle", 523, 523, 0.12, 0.26, 0.0);
          this.tone("triangle", 659, 659, 0.12, 0.26, 0.12);
          this.tone("triangle", 784, 784, 0.12, 0.26, 0.24);
          this.tone("triangle", 1046, 1046, 0.35, 0.3, 0.36);
          break;
        case "winHomer":
          this.tone("sawtooth", 220, 220, 0.16, 0.24, 0.0);
          this.tone("sawtooth", 277, 277, 0.16, 0.24, 0.16);
          this.tone("sawtooth", 330, 330, 0.18, 0.26, 0.32);
          this.tone("sawtooth", 196, 147, 0.42, 0.3, 0.5);
          break;
        default:
          this.tone("sine", 440, 520, 0.08, 0.15);
      }
    }
  }

  global.PartyAudio = new PartyAudio();
})(window);
