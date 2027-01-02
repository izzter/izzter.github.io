/* core.js — tiny helpers, saved settings, sound, app registry */
(function () {
  "use strict";
  const C = window.CONFIG;
  const Izz = (window.Izz = { config: C, apps: {}, state: {} });

  /* ---------- dom ---------- */
  Izz.$ = (s, r = document) => r.querySelector(s);
  Izz.$$ = (s, r = document) => [...r.querySelectorAll(s)];
  // el("div.cls", {onclick, title, style:{}}, child, child...)
  Izz.el = function (sel, props, ...kids) {
    const [tag, ...cls] = sel.split(".");
    const n = document.createElement(tag || "div");
    if (cls.length) n.className = cls.join(" ");
    if (props && (props.nodeType || typeof props !== "object" || Array.isArray(props))) { kids.unshift(props); props = null; }
    for (const k in props || {}) {
      const v = props[k];
      if (v == null || v === false) continue;
      if (k === "style" && typeof v === "object") for (const p in v) p.startsWith("--") ? n.style.setProperty(p, v[p]) : (n.style[p] = v[p]);
      else if (k === "html") n.innerHTML = v;
      else if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2), v);
      else if (k in n && k !== "list" && k !== "form" && typeof v !== "string") n[k] = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    n.append(...kids.flat(9).filter((x) => x != null && x !== false));
    return n;
  };
  Izz.img = (src, w, h, alt = "", extra = {}) => Izz.el("img", { src, width: w, height: h || w, alt, draggable: false, ...extra });
  Izz.icon = (name, s = 16) => {
    if (/[/.]/.test(name)) return name;
    return `assets/icons/${s}/${name}.png`;
  };
  Izz.emo = (n) => `assets/icons/emoticons/${n}.${Izz.GIF_EMO.includes(n) ? "gif" : "png"}`;
  Izz.GIF_EMO = ["winking-smile", "crying-face", "sleepy-smile", "party-smile", "eye-rolling-smile", "birthday-cake", "lightning"];
  Izz.pick = (a) => a[Math.floor(Math.random() * a.length)];
  Izz.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  Izz.wait = (ms) => new Promise((r) => setTimeout(r, ms));
  Izz.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  Izz.isMobile = () => innerWidth < 700;
  Izz.safeUrl = (u) => (/^(https?:|mailto:)/i.test(u || "") ? u : "");

  /* ---------- saved stuff (localStorage, falls back to memory) ---------- */
  const mem = {};
  Izz.store = {
    get(k, d) { try { const v = localStorage.getItem("izz." + k); return v == null ? (k in mem ? mem[k] : d) : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem("izz." + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { delete mem[k]; try { localStorage.removeItem("izz." + k); } catch (e) {} },
    clearAll() { for (const k in mem) delete mem[k]; try { Object.keys(localStorage).filter((k) => k.startsWith("izz.")).forEach((k) => localStorage.removeItem(k)); } catch (e) {} }
  };

  /* ---------- events ---------- */
  const subs = {};
  Izz.on = (e, f) => { (subs[e] = subs[e] || []).push(f); return () => (subs[e] = subs[e].filter((x) => x !== f)); };
  Izz.emit = (e, d) => (subs[e] || []).forEach((f) => f(d));

  /* ---------- settings ---------- */
  const prefersStill = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const defaults = { theme: C.defaultTheme || "pink", wallpaper: C.defaultWallpaper || "", fit: "fill", cursor: "xp", glitter: true, sounds: C.soundsOnByDefault !== false, calm: prefersStill, buddy: C.desktopCompanion !== false, balloons: true };
  Izz.settings = Object.assign({}, defaults, Izz.store.get("settings", {}));
  Izz.THEMES = {
    pink: { name: "Pink XP", wall: "bliss-pink" },
    black: { name: "Black & Pink", wall: "bliss-black" },
    blue: { name: "Pastel Blue", wall: "bliss-blue" },
    night: { name: "Purple Night", wall: "bliss-night" }
  };
  Izz.WALLS = [["", "(theme default)"], ["bliss-pink", "Bliss (pink)"], ["bliss-black", "Bliss (black)"], ["bliss-blue", "Bliss (blue)"], ["bliss-night", "Bliss (night)"], ["tulips-pink", "Tulips"], ["moonflower-pink", "Moon flower"], ["azul-pink", "Azul"], ["autumn-pink", "Autumn"], ["bliss-original", "Bliss (boring)"]];
  Izz.applySettings = function () {
    const s = Izz.settings, r = document.documentElement;
    if (!Izz.THEMES[s.theme]) s.theme = "pink";
    r.dataset.theme = Izz.state.themeOverride || s.theme; r.dataset.cursor = s.cursor;
    r.classList.toggle("calm", !!s.calm); r.classList.toggle("no-glitter", !s.glitter || !!s.calm);
    const d = Izz.$("#desktop");
    if (d) {
      const w = Izz.state.wallOverride || s.wallpaper || Izz.THEMES[s.theme].wall;
      d.style.backgroundImage = `url("${w === "my-painting" ? Izz.store.get("painting", "") : `assets/wallpapers/${w}.jpg`}")`;
      d.dataset.fit = s.fit;
    }
    Izz.emit("settings", s);
  };
  Izz.set = function (k, v) { Izz.settings[k] = v; Izz.store.set("settings", Izz.settings); Izz.applySettings(); };

  /* ---------- sound ---------- */
  const cache = {};
  Izz.sound = function (name, vol = 0.5) {
    if (!Izz.settings.sounds) return;
    try {
      const a = cache[name] || (cache[name] = new Audio(`assets/sounds/${name}.mp3`));
      const p = a.paused ? a : a.cloneNode(); p.volume = vol; p.currentTime = 0;
      const r = p.play(); if (r) r.catch(() => {});
    } catch (e) {}
  };

  /* ---------- lazy script loading ---------- */
  const loading = {};
  Izz.load = (src) => loading[src] || (loading[src] = new Promise((ok, no) => {
    const s = document.createElement("script"); s.src = src; s.onload = ok;
    s.onerror = () => { delete loading[src]; no(new Error("couldn't load " + src)); }; document.head.append(s);
  }));

  /* ---------- app registry ----------
     Izz.app(id, {title, icon, file?, open(args)}) ; file = lazily loaded script that calls Izz.app again with open() */
  Izz.app = (id, def) => { Izz.apps[id] = Object.assign(Izz.apps[id] || { id }, def); };
  Izz.open = async function (id, args) {
    const a = Izz.apps[id]; if (!a) return;
    if (!a.open) {
      document.documentElement.classList.add("busy");
      try { await Izz.load(a.file); } catch (e) { Izz.msg({ title: a.title, text: "this program got lost on the way here :(\ntry again in a sec?", icon: "error" }); return; }
      finally { document.documentElement.classList.remove("busy"); }
    }
    Izz.emit("open", id);
    return a.open(args || {});
  };
  Izz.copy = async function (text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {
      const t = Izz.el("textarea", { style: { position: "fixed", opacity: 0 } }); t.value = text; document.body.append(t); t.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e2) {} t.remove(); return ok;
    }
  };
})();
