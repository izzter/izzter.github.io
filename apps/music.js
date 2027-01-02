/* music.js — Webamp (real Winamp in the browser) with the pink skin, plus the My Music playlist window */
(function () {
  "use strict";
  const { el, $, $$, config: C, sound, msg } = Izz; const M = C.music; let amp = null, host = null, win = null, tracks = [], booting = null, logo = 0, logoT = 0;
  const abs = (u) => new URL(u, location.href).href;
  async function exists(u) { if (location.protocol === "file:") return true; try { const r = await fetch(u, { method: "HEAD" }); return r.ok && !/text\/html/.test(r.headers.get("content-type") || ""); } catch (e) { return false; } }

  /* Webamp wears a fake "window" so the taskbar and layering treat it like any other program */
  function shell() {
    host = el("div.amp-host", { style: { position: "absolute", inset: 0, pointerEvents: "none" } }); $("#windows").append(host);
    const w = (win = { id: "winamp", title: "Winamp", node: host, min: false, max: false, opts: { minimizable: true, small: true }, x: 0, y: 0, move() {}, setTitle(t) { w.task.lastChild.textContent = t; } });
    w.focus = (q) => { host.style.zIndex = Izz.topZ(); Izz.wins.forEach((v) => { v.node.classList.toggle("active", v === w); v.task && v.task.classList.toggle("active", v === w && !v.min); }); Izz.state.active = w; };
    w.minimize = () => { w.min = true; host.hidden = true; w.task.classList.remove("active"); sound("minimize", 0.35); }; w.restore = () => { w.min = false; host.hidden = false; }; w.toggleMax = () => {}; w.close = () => amp && amp.close();
    w.task = el("button.task", { type: "button", onclick: () => { if (w.min) { w.restore(); w.focus(); } else if (Izz.state.active === w) w.minimize(); else w.focus(); } }, el("img", { src: Izz.icon("music-file"), width: 16, height: 16, alt: "" }), el("span", "Winamp"));
    w.task.addEventListener("contextmenu", (e) => { e.preventDefault(); e.stopPropagation(); Izz.menu(e.clientX, e.clientY, [{ label: "Play / Pause", fn: toggle }, { label: "Next", fn: () => amp.nextTrack() }, { label: "Stop", fn: () => amp.stop() }, "-", { label: "Close", bold: true, fn: () => amp.close() }]); });
    $("#tasks").append(w.task); Izz.wins.push(w); host.addEventListener("pointerdown", () => w.focus(), true);
    // the little lightning logo
    host.addEventListener("click", (e) => { if (!e.target.closest("#about")) return; e.preventDefault(); e.stopPropagation(); const n = Date.now(); logo = n - logoT < 1500 ? logo + 1 : 1; logoT = n; Izz.sparkle(e.target.closest("#about"), 3); if (logo >= 5) { logo = 0; drop(); } }, true);
  }
  function drop() { Izz.secret("dj"); sound("tada", 0.5); document.documentElement.classList.add("party"); Izz.rain(["assets/gifs/glitter-heart.gif", "assets/gifs/glitter-star.gif"], 24); Izz.buddySay && Izz.buddySay("DJ IZZ IN THE BOOTH!! *airhorn* *airhorn* *drops laptop*"); if (amp.getMediaStatus() !== "PLAYING") amp.play(); setTimeout(() => document.documentElement.classList.remove("party"), 9000); }
  const toggle = () => (amp.getMediaStatus() === "PLAYING" ? amp.pause() : amp.play());

  async function boot() {
    if (amp) { if (!host.isConnected || amp._shut) { amp._shut = false; shellAgain(); amp.reopen(); } win.restore(); win.focus(); return; }
    if (booting) return booting;
    booting = (async () => {
      await Izz.load("scripts/lib/webamp.bundle.min.js"); if (!window.Webamp.browserIsSupported()) throw new Error("webamp unsupported");
      const ok = await Promise.all(M.playlist.map((t) => exists(t.file))); tracks = M.playlist.filter((t, i) => !t.hidden && ok[i]);
      shell(); const small = Izz.isMobile(), L = (Izz.state.layout || {}).music || { x: 40, y: 80 }, z = small ? Math.min(1.36, (innerWidth - 10) / 275) : 1; if (z !== 1) host.style.zoom = z;
      const X = small ? Math.max(2, Math.round((innerWidth / z - 275) / 2)) : L.x, Y = small ? Math.round(innerHeight / z - 116 - 232 - 60) : L.y;
      amp = new window.Webamp({ initialSkin: { url: abs(M.skin) }, initialTracks: tracks.map((t) => ({ url: abs(t.file), metaData: { title: t.title, artist: t.artist }, ...(t.duration ? { duration: t.duration } : {}) })), enableHotkeys: false, enableMediaSession: true, zIndex: 1, windowLayout: { main: { position: { left: X, top: Y } }, playlist: { position: { left: X, top: Y + 116 }, size: { extraWidth: 0, extraHeight: 0 } }, equalizer: { position: { left: X, top: Y - 116 }, closed: true } } });
      await amp.renderInto(host); const node = $("#webamp"); if (node && !host.contains(node)) host.append(node); host.classList.add("ready");
      const put = (Y2) => amp.store.dispatch({ type: "UPDATE_WINDOW_POSITIONS", absolute: true, positions: { main: { x: X, y: Y2 }, playlist: { x: X, y: Y2 + 116 }, equalizer: { x: X, y: Y2 - 116 } } }); put(Y); setTimeout(() => put(Y), 60);
      amp.onMinimize(() => win.minimize()); amp.onClose(() => { amp._shut = true; win.task.remove(); const i = Izz.wins.indexOf(win); if (i >= 0) Izz.wins.splice(i, 1); host.hidden = true; draw(); });
      amp.onTrackDidChange((t) => { Izz.state.track = t; const m = t && t.metaData; win.setTitle(m && m.title ? `${m.artist ? m.artist + " - " : ""}${m.title}` : "Winamp"); draw(); }); amp.__onStateChange && amp.__onStateChange(() => { const s = amp.getMediaStatus(); if (s !== boot.s) { boot.s = s; draw(); } });
      win.focus();
    })(); try { await booting; } finally { booting = null; }
  }
  function shellAgain() { host.hidden = false; $("#tasks").append(win.task); Izz.wins.push(win); win.min = false; }
  Izz.pauseMusic = () => amp && amp.getMediaStatus() === "PLAYING" && amp.pause();

  /* ---------- My Music window ---------- */
  let box = null, list, art, now;
  const files = el("input", { type: "file", accept: "audio/*,.mp3", multiple: true, hidden: true }); files.addEventListener("change", () => { add(files.files); files.value = ""; });
  async function add(fl) { const a = [...fl].filter((f) => /^audio\//.test(f.type) || /\.(mp3|ogg|wav|m4a|flac)$/i.test(f.name)); if (!a.length) return; await boot(); const first = amp.getPlaylistTracks().length; amp.appendTracks(a.map((f) => ({ blob: f, defaultName: f.name.replace(/\.[^.]+$/, "") }))); setTimeout(() => { amp.setCurrentTrack(first); amp.play(); draw(); }, 200); Izz.buddySay && Izz.buddySay("ooh good taste. (only u can hear this btw, it stays on ur computer)"); }
  function draw() {
    if (!box || box.closed || !amp) return; const pl = amp.getPlaylistTracks(), cur = Izz.state.track || (pl[0] && { ...pl[0], metaData: pl[0].metaData || { title: pl[0].title, artist: pl[0].artist } }), playing = amp.getMediaStatus() === "PLAYING";
    const conf = cur && M.playlist.find((t) => abs(t.file) === cur.url), m = (cur && cur.metaData) || {}; art.src = (conf && conf.art) || m.albumArtUrl || "assets/icons/48/cd-music.png"; art.classList.toggle("none", !((conf && conf.art) || m.albumArtUrl));
    now.replaceChildren(el("small", playing ? "now playing" : "up next"), el("b", m.title || (cur && cur.defaultName) || "nothing yet"), el("span", m.artist || ""));
    list.replaceChildren(...pl.map((t, i) => { const mm = t.metaData || t, on = cur && ((t.id != null && t.id === cur.id) || (t.url && t.url === cur.url)); return el("button.song" + (on ? ".on" : ""), { type: "button", onclick: () => { amp.setCurrentTrack(i); amp.play(); draw(); } }, el("img", { src: Izz.icon("music-file"), width: 16, height: 16, alt: "" }), el("span", mm.title || t.title || t.defaultName || "untitled"), el("small", mm.artist || t.artist || "")); }));
    const gone = M.playlist.filter((t) => !t.hidden && !tracks.includes(t)); gone.forEach((t) => list.append(el("div.song.off", { title: "the mp3 isn't in the music folder yet" }, el("img", { src: Izz.icon("music-file"), width: 16, height: 16, alt: "" }), el("span", t.title), el("small", t.artist + " · izz hasn't uploaded this one yet"))));
    $$(".mm-pp", box.node).forEach((b) => (b.textContent = playing ? "pause" : "play"));
  }
  function window_() {
    list = el("div.sunk.songs"); art = el("img.art", { alt: "album art", draggable: false, src: "assets/icons/48/cd-music.png" }); now = el("div.mm-now"); const b = (t, f, c = "") => el("button.btn" + c, { type: "button", onclick: f }, t);
    box = Izz.win({ id: "music", title: "My Music", icon: "my-music", w: 380, h: 410, minW: 300, minH: 330, x: Izz.isMobile() ? null : Math.max(20, innerWidth * 0.3), y: Izz.isMobile() ? null : 70, content: el("div.mm", el("div.mm-top", art, el("div.mm-side", now, el("div.mm-ctl", b("|<", () => { amp.previousTrack(); }), b("play", toggle, ".mm-pp"), b("stop", () => amp.stop()), b(">|", () => amp.nextTrack())))), list, el("div.mm-foot", b("add ur own mp3s", () => files.click()), b("show winamp", () => boot())), el("p.mm-note", "drop mp3s anywhere on the desktop too. they stay on ur computer, nobody else hears them."), files) }); draw();
  }
  Izz.app("music", { async open({ quiet, play, files: fl } = {}) {
    try { await boot(); } catch (e) { msg({ title: "Winamp", text: "winamp wouldn't start :(\n" + (location.protocol === "file:" ? "it needs a real web server (see the README). it'll work once the site's uploaded!" : "maybe try refreshing?"), icon: "error" }); return; }
    if (fl) return add(fl); if (!quiet) window_();
    if (play != null) { const want = M.playlist[play], i = tracks.indexOf(want); if (i >= 0) { amp.setCurrentTrack(i); amp.play(); } else msg({ title: "Winamp", text: `${want ? want.title : "that song"} isn't in the music folder yet.\nimagine it. it sounds amazing.`, icon: "music-file" }); }
  } });
})();
