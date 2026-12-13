(() => {
  "use strict";

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const staticMode = new URLSearchParams(window.location.search).get("static") === "1";

  // Exact RGB palettes aligned with lumen-bar/src/media/mod.rs
  const PALETTES = {
    starlight: {
      name: "星夜流金",
      c1: [115, 158, 255],
      c2: [189, 122, 255],
      c3: [255, 219, 122],
    },
    aurora: {
      name: "极光棱镜",
      c1: [46, 230, 245],
      c2: [122, 133, 255],
      c3: [166, 255, 219],
    },
    amber: {
      name: "琥珀暖光",
      c1: [255, 148, 71],
      c2: [250, 92, 148],
      c3: [255, 230, 158],
    },
  };

  const STYLE_LABELS = {
    prism: "棱镜光柱",
    aurora: "极光双波",
    filaments: "光子丝弦",
    stardust: "星尘光阵",
    liquid: "液态玻璃",
    pulse: "星轨脉冲",
  };
  const STYLE_ORDER = ["prism", "aurora", "filaments", "stardust", "liquid", "pulse"];
  const LAYOUT_ORDER = ["standard", "optical", "compact"];
  const LAYOUT_LABELS = {
    standard: "标准平铺",
    optical: "光学主角",
    compact: "极简紧凑",
  };
  const LYRICS_ORDER = ["inline", "floating", "off"];
  const LYRICS_LABELS = {
    inline: "歌词: 行内",
    floating: "歌词: 悬浮",
    off: "歌词: 关闭",
  };

  const TRACKS = [
    {
      title: "星降る海",
      artist: "Aqu3ra feat. 早見沙織",
      app: "网易云",
      palette: PALETTES.starlight,
      bpm: 118,
      duration: 42,
      lyrics: [
        { t: 0, text: "星降る海へ 溶けてゆく光", trans: "向着繁星坠落之海 缓缓融化的微光" },
        { t: 7, text: "指先でなぞる 静かな波音", trans: "用指尖轻描 寂静流淌的浪声" },
        { t: 14, text: "夜空の向こう 響くメロディ", trans: "夜空彼端 悠然回响的旋律" },
        { t: 21, text: "透明な風が そっと頬を撫でた", trans: "透明的晚风 轻轻拂过脸颊" },
        { t: 28, text: "瞬く星屑 すべて抱きしめて", trans: "将闪烁的星尘 尽数拥入怀中" },
        { t: 35, text: "終わらない夢を 今ここで歌おう", trans: "在此刻 唱响永不落幕的梦" },
      ],
    },
    {
      title: "Aurora Resonance",
      artist: "Lumen Acoustic Lab",
      app: "酷狗音乐",
      palette: PALETTES.aurora,
      bpm: 124,
      duration: 36,
      lyrics: [
        { t: 0, text: "Shimmering prisms across the midnight glass", trans: "折射棱镜在午夜玻璃间流转" },
        { t: 6, text: "Forty-eight frequencies breathing in the dark", trans: "四十八段频率在夜色中呼吸" },
        { t: 12, text: "Silent desktop glows with liquid aurora light", trans: "静谧桌面泛起液态极光微芒" },
        { t: 18, text: "Every bass pulse ripples round the rim", trans: "每一次低频脉动沿流光边框荡漾" },
        { t: 24, text: "Zero clutter, pure native optical craft", trans: "零冗余干扰，纯粹的原生光学工艺" },
        { t: 30, text: "Drifting effortlessly through the soundscape", trans: "在澄澈声景中自在漫游" },
      ],
    },
    {
      title: "Amber Dusk (Lo-Fi Session)",
      artist: "Nocturne Tape",
      app: "Chrome",
      palette: PALETTES.amber,
      bpm: 96,
      duration: 36,
      lyrics: [
        { t: 0, text: "Warm amber sunset melts onto the keys", trans: "琥珀色余晖温柔洒落键盘之上" },
        { t: 6, text: "Raindrops tapping softly on the windowpane", trans: "细雨轻叩窗棂，节奏舒缓" },
        { t: 12, text: "Coffee steam rises with the mellow chord", trans: "咖啡热气伴随柔和和弦袅袅升起" },
        { t: 18, text: "Late-night coding under a golden horizon", trans: "在流金地平线下安静写下每一行代码" },
        { t: 24, text: "Gentle filaments swaying in slow motion", trans: "纤细光子丝弦在慢拍中轻盈摇曳" },
        { t: 30, text: "Peaceful focus until the morning light", trans: "沉浸专注，直至晨光微露" },
      ],
    },
  ];

  const DEFAULT_STATE = {
    playing: true,
    trackIndex: 0,
    trackTime: 4.5,
    layout: "standard",
    style: "prism",
    theme: "auto",
    lyricsMode: "inline",
    showTranslation: true,
    spectrumEnabled: true,
    mirror: true,
    windowPulse: true,
    dnd: true,
    sensitivity: 1.0,
    drawerOpen: false,
    menuOpen: false,
    audioOn: false,
  };

  const state = { ...DEFAULT_STATE };

  // DOM References
  const stageDesktop = document.getElementById("stage-desktop");
  const pill = document.getElementById("lumen-pill");
  const borderTrackRect = document.getElementById("border-track-rect");
  const borderRect = document.getElementById("border-progress-rect");
  const pillTitle = document.getElementById("pill-title");
  const pillAppTag = document.getElementById("pill-app-tag");
  const pillArtist = document.getElementById("pill-artist");
  const inlineKaraokeWrap = document.getElementById("inline-karaoke-wrap");
  const inlineLyricBase = document.getElementById("inline-lyric-base");
  const inlineLyricSweep = document.getElementById("inline-lyric-sweep");
  const floatingLyrics = document.getElementById("floating-lyrics");
  const floatingLyricBase = document.getElementById("floating-lyric-base");
  const floatingLyricSweep = document.getElementById("floating-lyric-sweep");
  const floatingLyricTrans = document.getElementById("floating-lyric-trans");
  const iconPause = document.getElementById("icon-pause");
  const iconPlay = document.getElementById("icon-play");
  const audioDrawer = document.getElementById("audio-drawer");
  const drawerToggleText = document.getElementById("drawer-toggle-text");
  const opticalMenu = document.getElementById("optical-menu");
  const toastEl = document.getElementById("lumen-toast");
  const heroCanvas = document.getElementById("hero-spectrum");
  const miniCanvases = Array.from(document.querySelectorAll(".mini-spectrum"));
  const btnSpectrumToggle = document.getElementById("btn-spectrum-toggle");
  const btnDrawerToggle = document.getElementById("btn-drawer-toggle");
  const quickLyricsCycle = document.getElementById("quick-lyrics-cycle");
  const quickDrawerBtn = document.getElementById("quick-drawer-btn");
  const quickMenuBtn = document.getElementById("quick-menu-btn");
  const sensValEl = document.getElementById("sensitivity-value");

  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1900);
  }

  function rgbStr(arr) {
    return `rgb(${arr[0]}, ${arr[1]}, ${arr[2]})`;
  }

  function currentPalette() {
    if (state.theme === "auto") return TRACKS[state.trackIndex].palette;
    return PALETTES[state.theme] || PALETTES.starlight;
  }

  function applyPalette() {
    const p = currentPalette();
    const root = document.documentElement.style;
    root.setProperty("--accent-1", rgbStr(p.c1));
    root.setProperty("--accent-2", rgbStr(p.c2));
    root.setProperty("--accent-3", rgbStr(p.c3));
    root.setProperty("--accent-1-rgb", p.c1.join(", "));
    root.setProperty("--accent-2-rgb", p.c2.join(", "));
    root.setProperty("--accent-3-rgb", p.c3.join(", "));
  }

  function syncUI() {
    const track = TRACKS[state.trackIndex];
    pill.dataset.layout = state.layout;
    pill.classList.toggle("spectrum-off", !state.spectrumEnabled);
    pill.classList.toggle("drawer-open", state.drawerOpen);
    stageDesktop.classList.toggle("menu-open", state.menuOpen);

    pillTitle.textContent = track.title;
    pillAppTag.textContent = track.app;
    pillArtist.textContent = track.artist;

    iconPause.hidden = !state.playing;
    iconPlay.hidden = state.playing;

    btnSpectrumToggle.classList.toggle("active", state.spectrumEnabled);
    btnSpectrumToggle.classList.toggle("off", !state.spectrumEnabled);
    btnDrawerToggle.classList.toggle("active", state.drawerOpen);
    drawerToggleText.textContent = state.drawerOpen ? "<" : "+2";
    audioDrawer.hidden = !state.drawerOpen;
    opticalMenu.hidden = !state.menuOpen;

    floatingLyrics.hidden = state.lyricsMode !== "floating";
    inlineKaraokeWrap.hidden = state.lyricsMode !== "inline";
    pillArtist.hidden = state.lyricsMode === "inline";

    quickLyricsCycle.textContent = LYRICS_LABELS[state.lyricsMode];
    quickDrawerBtn.classList.toggle("active", state.drawerOpen);
    quickMenuBtn.classList.toggle("active", state.menuOpen);
    sensValEl.textContent = `${state.sensitivity.toFixed(1)}x`;

    document.querySelectorAll("[data-layout]").forEach((el) => {
      if (el.tagName === "BUTTON") {
        el.classList.toggle("active", el.dataset.layout === state.layout);
      }
    });
    document.querySelectorAll("[data-quick-layout]").forEach((el) => {
      el.classList.toggle("active", el.dataset.quickLayout === state.layout);
    });
    document.querySelectorAll("[data-style]").forEach((el) => {
      if (el.tagName === "BUTTON") {
        el.classList.toggle("active", el.dataset.style === state.style);
      }
    });
    document.querySelectorAll("[data-card-style]").forEach((el) => {
      el.classList.toggle("active", el.dataset.cardStyle === state.style);
    });
    document.querySelectorAll("[data-theme]").forEach((el) => {
      if (el.tagName === "BUTTON") {
        el.classList.toggle("active", el.dataset.theme === state.theme);
      }
    });
    document.querySelectorAll("[data-quick-theme]").forEach((el) => {
      el.classList.toggle("active", el.dataset.quickTheme === state.theme);
    });
    document.querySelectorAll("[data-dot-theme]").forEach((el) => {
      el.classList.toggle("active", el.dataset.dotTheme === state.theme);
    });
    document.querySelectorAll("[data-lyrics]").forEach((el) => {
      el.classList.toggle("active", el.dataset.lyrics === state.lyricsMode);
    });

    document.getElementById("toggle-spectrum-chip").classList.toggle("active", state.spectrumEnabled);
    document.getElementById("toggle-mirror-chip").classList.toggle("active", state.mirror);
    document.getElementById("toggle-pulse-chip").classList.toggle("active", state.windowPulse);
    document.getElementById("toggle-dnd-chip").classList.toggle("active", state.dnd);
    document.getElementById("toggle-trans-chip").classList.toggle("active", state.showTranslation);
    document.getElementById("menu-drawer-toggle").classList.toggle("active", state.drawerOpen);

    applyPalette();
    updateLyrics();
    updateBorderProgress();
  }

  function updateLyrics() {
    const track = TRACKS[state.trackIndex];
    const lines = track.lyrics;
    let idx = 0;
    for (let i = 0; i < lines.length; i++) {
      if (state.trackTime >= lines[i].t) idx = i;
    }
    const cur = lines[idx];
    const nextT = idx + 1 < lines.length ? lines[idx + 1].t : track.duration;
    const span = Math.max(0.5, nextT - cur.t);
    const pct = Math.max(0, Math.min(100, ((state.trackTime - cur.t) / span) * 100));

    inlineLyricBase.textContent = cur.text;
    inlineLyricSweep.textContent = cur.text;
    inlineLyricSweep.style.width = `${pct.toFixed(1)}%`;

    floatingLyricBase.textContent = cur.text;
    floatingLyricSweep.textContent = cur.text;
    floatingLyricSweep.style.width = `${pct.toFixed(1)}%`;
    floatingLyricTrans.textContent = state.showTranslation ? cur.trans : "";
    floatingLyricTrans.hidden = !state.showTranslation;
  }

  function updateBorderProgress() {
    if (!borderRect || !borderTrackRect || !pill) return;
    const w = Math.max(20, pill.clientWidth - 2);
    const h = Math.max(20, pill.clientHeight - 2);
    borderTrackRect.setAttribute("width", String(w));
    borderTrackRect.setAttribute("height", String(h));
    borderRect.setAttribute("width", String(w));
    borderRect.setAttribute("height", String(h));

    const r = 13;
    const perimeter = 2 * (w + h - 4 * r) + 2 * Math.PI * r;
    const progress = state.trackTime / TRACKS[state.trackIndex].duration;
    borderRect.style.strokeDasharray = `${perimeter}`;
    borderRect.style.strokeDashoffset = `${perimeter * (1 - progress)}`;
  }

  // Optional Web Audio Soft Synth Beat (Zero external audio files)
  let audioCtx = null;
  let beatTimer = null;
  let stepIndex = 0;
  const CHORD_NOTES = [261.63, 329.63, 392.0, 493.88, 293.66, 349.23, 440.0, 523.25];

  function triggerSynthBeat() {
    if (!audioCtx || !state.playing || !state.audioOn) return;
    const now = audioCtx.currentTime;

    if (stepIndex % 4 === 0) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    }

    const freq = CHORD_NOTES[stepIndex % CHORD_NOTES.length];
    const pluck = audioCtx.createOscillator();
    const pGain = audioCtx.createGain();
    pluck.type = "triangle";
    pluck.frequency.setValueAtTime(freq, now);
    pGain.gain.setValueAtTime(0.045, now);
    pGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.32);
    pluck.connect(pGain).connect(audioCtx.destination);
    pluck.start(now);
    pluck.stop(now + 0.34);

    stepIndex = (stepIndex + 1) % 16;
  }

  function setAudioEnabled(on) {
    state.audioOn = on;
    const btn = document.getElementById("btn-audio-toggle");
    const label = document.getElementById("audio-toggle-label");
    btn.setAttribute("aria-pressed", String(on));
    label.textContent = on ? "关闭模拟节拍音效" : "开启模拟节拍音效";

    if (on) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx && !audioCtx) audioCtx = new Ctx();
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
      clearInterval(beatTimer);
      beatTimer = setInterval(triggerSynthBeat, 260);
      showToast("已开启轻柔模拟节拍音效");
    } else {
      clearInterval(beatTimer);
      beatTimer = null;
    }
  }

  // 48-Band Procedural FFT Spectrum Generator & Optical Renderer
  const BANDS = 48;
  const bands = new Float32Array(BANDS);
  const peaks = new Float32Array(BANDS);

  function updateBands(timeSec, dt) {
    const track = TRACKS[state.trackIndex];
    const beatFreq = (track.bpm / 60) * Math.PI;
    const beatPulse = Math.pow(Math.max(0, Math.sin(timeSec * beatFreq)), 4);

    for (let i = 0; i < BANDS; i++) {
      const x = i / (BANDS - 1);
      let target;
      if (state.playing) {
        const bass = Math.exp(-x * 4.2) * (0.48 + 0.52 * beatPulse);
        const mid =
          Math.exp(-Math.pow((x - 0.38) * 3.8, 2)) *
          (0.32 + 0.32 * Math.sin(timeSec * 3.7 + i * 0.45));
        const high =
          Math.exp(-Math.pow((x - 0.78) * 4.5, 2)) *
          (0.18 + 0.22 * Math.cos(timeSec * 6.4 - i * 0.7));
        const shimmer = 0.08 * Math.sin(timeSec * 9.2 + i * 1.13) * Math.cos(timeSec * 2.1 + i * 0.2);
        target = Math.max(0.05, (bass + mid + high + shimmer) * state.sensitivity);
      } else {
        target = 0.06 + 0.04 * Math.sin(timeSec * 1.4 + i * 0.25);
      }

      const clamped = Math.min(1, target);
      const rate = clamped > bands[i] ? 14 : 6.5;
      bands[i] += (clamped - bands[i]) * Math.min(1, dt * rate);
      if (bands[i] > peaks[i]) {
        peaks[i] = bands[i];
      } else {
        peaks[i] = Math.max(bands[i], peaks[i] - dt * 0.55);
      }
    }

    const bassEnergy = (bands[1] + bands[2] + bands[3] + bands[4]) * 0.25;
    pill.style.setProperty("--beat", state.windowPulse && state.playing ? bassEnergy.toFixed(3) : "0");
  }

  function drawSpectrum(canvas, style, timeSec, useMirror) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const pal = currentPalette();
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, rgbStr(pal.c1));
    grad.addColorStop(0.55, rgbStr(pal.c2));
    grad.addColorStop(1, rgbStr(pal.c3));

    const baseline = useMirror ? h * 0.68 : h * 0.92;
    const maxAmp = useMirror ? h * 0.58 : h * 0.82;

    if (style === "prism") {
      const count = 24;
      const gap = 2.5;
      const barW = Math.max(2, (w - gap * (count - 1)) / count);
      for (let i = 0; i < count; i++) {
        const val = bands[i * 2];
        const barH = Math.max(3, val * maxAmp);
        const x = i * (barW + gap);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, baseline - barH, barW, barH, 2);
        ctx.fill();

        const pkY = baseline - peaks[i * 2] * maxAmp - 3;
        ctx.fillStyle = rgbStr(pal.c3);
        ctx.fillRect(x, Math.max(2, pkY), barW, 2);

        if (useMirror) {
          ctx.save();
          ctx.globalAlpha = 0.25;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.roundRect(x, baseline + 2, barW, barH * 0.36, 2);
          ctx.fill();
          ctx.restore();
        }
      }
    } else if (style === "aurora") {
      for (let layer = 0; layer < 2; layer++) {
        ctx.beginPath();
        ctx.moveTo(0, baseline);
        for (let i = 0; i < BANDS; i++) {
          const x = (i / (BANDS - 1)) * w;
          const phase = layer === 0 ? 1 : 0.72;
          const shift = layer === 0 ? 0 : Math.sin(timeSec * 2.4 + i * 0.2) * 5;
          const y = baseline - bands[i] * maxAmp * phase - shift;
          if (i === 0) ctx.lineTo(x, y);
          else {
            const px = ((i - 1) / (BANDS - 1)) * w;
            ctx.quadraticCurveTo(px, y, (px + x) * 0.5, y);
          }
        }
        ctx.lineTo(w, baseline);
        ctx.closePath();
        const fillG = ctx.createLinearGradient(0, 0, 0, h);
        fillG.addColorStop(0, `rgba(${(layer === 0 ? pal.c1 : pal.c2).join(",")}, 0.58)`);
        fillG.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = fillG;
        ctx.fill();
        ctx.strokeStyle = layer === 0 ? rgbStr(pal.c1) : rgbStr(pal.c3);
        ctx.lineWidth = layer === 0 ? 1.8 : 1.2;
        ctx.stroke();
      }
    } else if (style === "filaments") {
      for (let strand = 0; strand < 3; strand++) {
        ctx.beginPath();
        for (let i = 0; i < BANDS; i++) {
          const x = (i / (BANDS - 1)) * w;
          const midY = h * 0.52;
          const amp = bands[i] * (h * 0.38) * (1 - strand * 0.22);
          const wave = Math.sin(i * 0.42 + timeSec * (3.2 + strand)) * amp;
          const y = midY + wave;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = strand === 0 ? grad : strand === 1 ? rgbStr(pal.c2) : rgbStr(pal.c3);
        ctx.globalAlpha = 1 - strand * 0.28;
        ctx.lineWidth = 2 - strand * 0.45;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (style === "stardust") {
      const cols = 20;
      const rows = 6;
      const cellW = w / cols;
      const cellH = (baseline - 4) / rows;
      for (let c = 0; c < cols; c++) {
        const val = bands[Math.floor((c / cols) * BANDS)];
        const lit = Math.max(1, Math.round(val * rows));
        for (let r = 0; r < lit; r++) {
          const cx = c * cellW + cellW * 0.5;
          const cy = baseline - r * cellH - cellH * 0.5;
          ctx.fillStyle = r === lit - 1 ? rgbStr(pal.c3) : grad;
          ctx.beginPath();
          ctx.arc(cx, cy, Math.min(cellW, cellH) * 0.28, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (style === "liquid") {
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let i = 0; i < BANDS; i++) {
        const x = (i / (BANDS - 1)) * w;
        const smooth =
          (bands[Math.max(0, i - 1)] + bands[i] * 2 + bands[Math.min(BANDS - 1, i + 1)]) * 0.25;
        const y = baseline - smooth * maxAmp * 0.9 - Math.sin(timeSec * 2 + i * 0.18) * 3;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      const lg = ctx.createLinearGradient(0, 0, w, h);
      lg.addColorStop(0, `rgba(${pal.c1.join(",")}, 0.55)`);
      lg.addColorStop(0.5, `rgba(${pal.c2.join(",")}, 0.45)`);
      lg.addColorStop(1, `rgba(${pal.c3.join(",")}, 0.5)`);
      ctx.fillStyle = lg;
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.65)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else if (style === "pulse") {
      const midY = h * 0.52;
      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(w, midY);
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < BANDS; i++) {
        const x = (i / (BANDS - 1)) * w;
        const sign = i % 2 === 0 ? 1 : -1;
        const y = midY + sign * bands[i] * (h * 0.42);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.stroke();

      const orbIdx = Math.floor((timeSec * 14) % BANDS);
      const ox = (orbIdx / (BANDS - 1)) * w;
      const oy = midY + (orbIdx % 2 === 0 ? 1 : -1) * bands[orbIdx] * (h * 0.42);
      ctx.fillStyle = rgbStr(pal.c3);
      ctx.beginPath();
      ctx.arc(ox, oy, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Event Bindings
  function cycleLayout() {
    const next = LAYOUT_ORDER[(LAYOUT_ORDER.indexOf(state.layout) + 1) % LAYOUT_ORDER.length];
    state.layout = next;
    syncUI();
    showToast(`布局已切换：${LAYOUT_LABELS[next]}`);
  }

  document.getElementById("pill-art").addEventListener("click", cycleLayout);
  document.getElementById("btn-layout-cycle").addEventListener("click", cycleLayout);

  document.getElementById("btn-play").addEventListener("click", () => {
    state.playing = !state.playing;
    syncUI();
    showToast(state.playing ? "继续播放" : "已暂停（待机呼吸模式）");
  });

  function switchTrack(delta, toastPrefix) {
    state.trackIndex = (state.trackIndex + delta + TRACKS.length) % TRACKS.length;
    state.trackTime = 0;
    syncUI();
    const t = TRACKS[state.trackIndex];
    showToast(`${toastPrefix}：${t.app} · ${t.title}`);
  }

  document.getElementById("btn-prev").addEventListener("click", () => switchTrack(-1, "上一曲"));
  document.getElementById("btn-next").addEventListener("click", () => switchTrack(1, "下一曲"));

  document.getElementById("pill-info").addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      switchTrack(e.deltaY > 0 ? 1 : -1, "已切换媒体应用");
    },
    { passive: false }
  );

  const specWrap = document.getElementById("pill-spectrum-wrap");
  function cycleStyle(delta) {
    if (!state.spectrumEnabled) return;
    state.style = STYLE_ORDER[(STYLE_ORDER.indexOf(state.style) + delta + STYLE_ORDER.length) % STYLE_ORDER.length];
    syncUI();
    showToast(`光学频谱：${STYLE_LABELS[state.style]}`);
  }

  specWrap.addEventListener("click", () => cycleStyle(1));
  specWrap.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      cycleStyle(e.deltaY > 0 ? 1 : -1);
    },
    { passive: false }
  );

  btnSpectrumToggle.addEventListener("click", () => {
    state.spectrumEnabled = !state.spectrumEnabled;
    syncUI();
    showToast(state.spectrumEnabled ? "已开启频谱显示" : "已关闭频谱显示");
  });

  function toggleDrawer() {
    state.drawerOpen = !state.drawerOpen;
    syncUI();
  }
  btnDrawerToggle.addEventListener("click", toggleDrawer);
  quickDrawerBtn.addEventListener("click", toggleDrawer);
  document.getElementById("menu-drawer-toggle").addEventListener("click", toggleDrawer);

  function toggleMenu(force) {
    state.menuOpen = typeof force === "boolean" ? force : !state.menuOpen;
    syncUI();
  }

  pill.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    toggleMenu();
  });
  quickMenuBtn.addEventListener("click", () => toggleMenu());
  document.getElementById("menu-close").addEventListener("click", () => toggleMenu(false));

  document.getElementById("menu-reset-btn").addEventListener("click", () => {
    Object.assign(state, { ...DEFAULT_STATE, audioOn: state.audioOn, menuOpen: true });
    syncUI();
    showToast("已恢复默认光学配置");
  });

  // Optical Menu & Quick Controls
  document.querySelectorAll("[data-layout], [data-quick-layout]").forEach((btn) => {
    if (btn.tagName !== "BUTTON") return;
    btn.addEventListener("click", () => {
      state.layout = btn.dataset.layout || btn.dataset.quickLayout;
      syncUI();
      showToast(`布局已切换：${LAYOUT_LABELS[state.layout]}`);
    });
  });

  document.querySelectorAll("[data-style], [data-card-style]").forEach((btn) => {
    if (btn.tagName !== "BUTTON") return;
    btn.addEventListener("click", () => {
      state.style = btn.dataset.style || btn.dataset.cardStyle;
      state.spectrumEnabled = true;
      syncUI();
      showToast(`光学频谱：${STYLE_LABELS[state.style]}`);
    });
  });

  document.querySelectorAll("[data-theme], [data-quick-theme], [data-dot-theme]").forEach((btn) => {
    if (btn.tagName !== "BUTTON") return;
    btn.addEventListener("click", () => {
      state.theme = btn.dataset.theme || btn.dataset.quickTheme || btn.dataset.dotTheme;
      syncUI();
      const label = state.theme === "auto" ? "封面动态取色" : PALETTES[state.theme].name;
      showToast(`配色主题：${label}`);
    });
  });

  document.querySelectorAll("[data-lyrics]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lyricsMode = btn.dataset.lyrics;
      syncUI();
    });
  });

  quickLyricsCycle.addEventListener("click", () => {
    state.lyricsMode = LYRICS_ORDER[(LYRICS_ORDER.indexOf(state.lyricsMode) + 1) % LYRICS_ORDER.length];
    syncUI();
  });

  document.getElementById("toggle-spectrum-chip").addEventListener("click", () => {
    state.spectrumEnabled = !state.spectrumEnabled;
    syncUI();
  });
  document.getElementById("toggle-mirror-chip").addEventListener("click", () => {
    state.mirror = !state.mirror;
    syncUI();
  });
  document.getElementById("toggle-pulse-chip").addEventListener("click", () => {
    state.windowPulse = !state.windowPulse;
    syncUI();
  });
  document.getElementById("toggle-dnd-chip").addEventListener("click", () => {
    state.dnd = !state.dnd;
    syncUI();
  });
  document.getElementById("toggle-trans-chip").addEventListener("click", () => {
    state.showTranslation = !state.showTranslation;
    syncUI();
  });

  function stepSensitivity(delta) {
    state.sensitivity = Math.max(0.5, Math.min(1.8, Math.round((state.sensitivity + delta) * 10) / 10));
    syncUI();
    showToast(`频谱灵敏度：${state.sensitivity.toFixed(1)}x`);
  }
  document.getElementById("sens-dec").addEventListener("click", () => stepSensitivity(-0.1));
  document.getElementById("sens-inc").addEventListener("click", () => stepSensitivity(0.1));

  document.getElementById("btn-audio-toggle").addEventListener("click", () => {
    setAudioEnabled(!state.audioOn);
  });

  // Inline Multi-Source Audio Pills (drag slider + click mute + wheel ±5%)
  document.querySelectorAll(".source-pill").forEach((pillEl) => {
    const wash = pillEl.querySelector(".source-wash");
    const bar = pillEl.querySelector(".source-bar");
    const valEl = pillEl.querySelector(".source-val");
    let vol = parseInt(pillEl.dataset.vol || "70", 10);
    let muted = false;
    let dragging = false;
    let moved = false;
    let startX = 0;

    function renderVol() {
      const displayVol = muted ? 0 : vol;
      wash.style.width = `${displayVol}%`;
      bar.style.width = `${displayVol}%`;
      valEl.textContent = muted ? "静音" : `${vol}%`;
      pillEl.classList.toggle("muted", muted);
    }

    function setFromClientX(clientX) {
      const rect = pillEl.getBoundingClientRect();
      const pct = Math.round(Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)) * 100);
      vol = pct;
      muted = pct === 0;
      renderVol();
    }

    pillEl.addEventListener("pointerdown", (e) => {
      dragging = true;
      moved = false;
      startX = e.clientX;
      pillEl.setPointerCapture(e.pointerId);
    });

    pillEl.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      if (Math.abs(e.clientX - startX) > 4) moved = true;
      if (moved) setFromClientX(e.clientX);
    });

    pillEl.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      if (!moved) {
        muted = !muted;
        renderVol();
      }
    });

    pillEl.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        vol = Math.max(0, Math.min(100, vol + (e.deltaY < 0 ? 5 : -5)));
        muted = vol === 0;
        renderVol();
      },
      { passive: false }
    );
  });

  // Copy PowerShell Build Command
  const copyBtn = document.getElementById("copy-build-cmd");
  copyBtn.addEventListener("click", async () => {
    const code = document.getElementById("build-cmd-code").textContent;
    try {
      await navigator.clipboard.writeText(code);
      copyBtn.textContent = "已复制 ✓";
      setTimeout(() => (copyBtn.textContent = "复制命令"), 1600);
    } catch {
      copyBtn.textContent = "请手动复制";
    }
  });

  // Live Taskbar Clock
  function updateClock() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const tEl = document.getElementById("tray-time");
    const dEl = document.getElementById("tray-date");
    if (tEl) tEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    if (dEl) dEl.textContent = `${now.getFullYear()}/${pad(now.getMonth() + 1)}/${pad(now.getDate())}`;
  }
  updateClock();
  setInterval(updateClock, 15000);

  // Main Animation Loop
  let lastTs = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    const timeSec = now / 1000;

    if (state.playing) {
      state.trackTime += dt;
      if (state.trackTime >= TRACKS[state.trackIndex].duration) {
        state.trackTime = 0;
      }
      updateLyrics();
    }

    updateBorderProgress();
    updateBands(timeSec, dt);

    if (state.spectrumEnabled) {
      drawSpectrum(heroCanvas, state.style, timeSec, state.mirror);
    }
    miniCanvases.forEach((cv) => {
      drawSpectrum(cv, cv.dataset.style, timeSec, true);
    });

    if (!reducedMotion && !staticMode) {
      requestAnimationFrame(frame);
    }
  }

  syncUI();
  updateBands(1.2, 0.05);
  updateBorderProgress();
  drawSpectrum(heroCanvas, state.style, 1.2, state.mirror);
  miniCanvases.forEach((cv) => drawSpectrum(cv, cv.dataset.style, 1.2, true));

  if (!reducedMotion && !staticMode) {
    requestAnimationFrame(frame);
  }
})();
