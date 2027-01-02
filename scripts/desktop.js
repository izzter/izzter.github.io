/* desktop.js — icons, start menu, taskbar, tray, context menu, log off, screensaver */
(function () {
  "use strict";
  const { el, $, $$, config: C, store, sound, pick, msg, wait, clamp } = Izz;

  /* ---------- programs ---------- */
  const A = (id, title, icon, file, more) => Izz.app(id, { title, icon, file, ...more });
  const folder = (id, title, icon) => A(id, title, icon, "apps/explorer.js");
  folder("computer", "My Computer", "this-computer"); folder("socials", "My Socials", "internet-hearts"); folder("pictures", "My Pictures", "my-pictures"); folder("games", "Games", "controller"); folder("bin", "Recycle Bin", "recycle-bin-full");
  A("profile", "Internet Explorer", "internet-explorer", "apps/ie.js"); A("viewer", "Picture Viewer", "picture-file", "apps/viewer.js"); A("music", "My Music", "my-music", "apps/music.js"); A("msn", "MSN Messenger", "messenger", "apps/msn.js");
  A("notepad", "Notepad", "notepad", "apps/notepad.js"); A("control", "Control Panel", "control-panel", "apps/control.js"); A("guestbook", "Guestbook", "repertoire", "apps/guestbook.js"); A("paint", "Paint", "paint", "apps/paint.js"); A("cmd", "Command Prompt", "command-line", "apps/cmd.js");
  A("mines", "Pink Minesweeper", "minesweeper", "apps/minesweeper.js"); A("memory", "Memory Match", "internet-hearts", "apps/memory.js"); A("pet", "Mochi (virtual pet)", "cellular-phone", "apps/pet.js"); A("catch", "Star Catcher", "favorite", "apps/catch.js");
  A("secrets", "Izz's Little Secrets", "key", "apps/secrets-app.js"); A("finale", "4 u.exe", "hearts", "apps/finale.js");
  const cam = (id, title, src, icon, w, h) => Izz.app(id, { title, icon, open: () => Izz.win({ id, title, icon, w, h: "auto", small: true, resizable: false, maximizable: false, cls: "flush", content: el("img.cam", { src, alt: title, draggable: false, style: { aspectRatio: `${w}/${h}` } }), ...(Izz.state.layout || {})[id] }) });
  cam("izzcam", "IzzCam - Live", "assets/gifs/izzcam.gif", "digital-recorder", 268, 272); cam("honkcam", "honk.exe", "assets/gifs/honk.gif", "windows-catalog", 300, 302); cam("pawscam", "paws.gif", "assets/gifs/paws.gif", "digital-camera", 272, 304);
  Izz.app("run", { title: "Run", icon: "run", open: run });
  Izz.app("about", { title: "About", icon: "about", open: () => msg({ title: "About this computer", image: "assets/icons/48/this-computer.png", text: "Izz OS XP (Extra Pink)\nversion 2006.8.14\n\nregistered to: izz\nmemory: goldfish\nprocessor: overthinking\nglitter: 98% used" }) });

  /* ---------- desktop icons ---------- */
  const desk = $("#desktop"), grid = $("#icons");
  function items() {
    const list = C.desktopShortcuts.filter((s) => !s.hidden && (s.url || Izz.apps[s.app])).map((s) => s.app ? { id: s.app, label: s.label || Izz.apps[s.app].title, icon: s.icon || Izz.apps[s.app].icon, open: () => Izz.open(s.app) } : { id: "x-" + s.label, label: s.label, icon: s.icon || "web-page", shortcut: true, open: () => Izz.safeUrl(s.url) && window.open(Izz.safeUrl(s.url), "_blank", "noopener") });
    Izz.restoredOnDesk().forEach((b) => list.push({ id: "r-" + b.name, label: b.name, icon: b.icon, restored: b, open: b.open || (() => Izz.open("notepad", { file: b.file })) }));
    if (store.get("finale", false)) list.push({ id: "finale", label: "4 u.exe", icon: "hearts", open: () => Izz.open("finale") });
    return list;
  }
  Izz.drawIcons = function () {
    grid.textContent = ""; const pos = Izz.isMobile() ? {} : store.get("icons", {}); const H = innerHeight - 40, free = [];
    const cw = 84, ch = 86, rows = Math.max(1, Math.floor((H - 12) / ch)); let n = 0;
    items().forEach((it) => {
      const ic = el("button.d-icon", { type: "button", "data-id": it.id, title: "" }, el("span.ic", el("img", { src: Izz.icon(it.icon, 48), width: 48, height: 48, alt: "", draggable: false }), it.shortcut ? el("img.sc", { src: "assets/icons/shortcut.png", alt: "", draggable: false }) : null), el("span.lb", it.label));
      if (!Izz.isMobile()) {
        let p = pos[it.id]; if (!p) { p = { x: 8 + Math.floor(n / rows) * cw, y: 10 + (n % rows) * ch }; n++; }
        ic.style.left = clamp(p.x, 0, innerWidth - 76) + "px"; ic.style.top = clamp(p.y, 0, H - 70) + "px";
      }
      wire(ic, it); grid.append(ic);
    });
  };
  function select(ic, add) { if (!add) $$(".d-icon.sel").forEach((n) => n.classList.remove("sel")); ic && ic.classList.add("sel"); }
  function wire(ic, it) {
    let touch = false, moved = false;
    ic.addEventListener("pointerdown", (e) => {
      if (e.button) return; touch = e.pointerType !== "mouse"; moved = false; e.stopPropagation(); Izz.closeStart(); if (!ic.classList.contains("sel")) select(ic, e.ctrlKey);
      if (touch || Izz.isMobile()) return;
      const sx = e.clientX, sy = e.clientY, group = $$(".d-icon.sel").map((n) => ({ n, x: n.offsetLeft, y: n.offsetTop })); ic.setPointerCapture(e.pointerId);
      const mv = (ev) => { if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 5) return; moved = true; group.forEach((g) => { g.n.classList.add("drag"); g.n.style.left = g.x + ev.clientX - sx + "px"; g.n.style.top = clamp(g.y + ev.clientY - sy, 0, innerHeight - 100) + "px"; }); };
      const up = (ev) => {
        ic.removeEventListener("pointermove", mv); ic.removeEventListener("pointerup", up); ic.removeEventListener("pointercancel", up); group.forEach((g) => g.n.classList.remove("drag")); if (!moved) return;
        const bin = $('.d-icon[data-id="bin"]'), b = bin && bin.getBoundingClientRect();
        if (b && it.id !== "bin" && ev.clientX > b.left && ev.clientX < b.right && ev.clientY > b.top && ev.clientY < b.bottom) {
          group.forEach((g) => { g.n.style.left = g.x + "px"; g.n.style.top = g.y + "px"; });
          if (it.restored) return Izz.rebin(it.restored.name);
          Izz.secret("binned"); msg({ title: "Recycle Bin", text: pick([`"${it.label}" bit the recycle bin and ran away.`, `ow!! "${it.label}" is load-bearing. put it back.`, `no. that's mine. get ur own "${it.label}".`]), icon: "error" }); return;
        }
        const pos = store.get("icons", {}); group.forEach((g) => (pos[g.n.dataset.id] = { x: g.n.offsetLeft, y: g.n.offsetTop })); store.set("icons", pos);
      };
      ic.addEventListener("pointermove", mv); ic.addEventListener("pointerup", up); ic.addEventListener("pointercancel", up);
    });
    let hold; ic.addEventListener("touchstart", (e) => { const t = e.touches[0]; hold = setTimeout(() => { moved = true; iconMenu(t); }, 550); }, { passive: true }); ["touchend", "touchmove", "touchcancel"].forEach((n) => ic.addEventListener(n, () => clearTimeout(hold), { passive: true }));
    ic.addEventListener("click", (e) => { if (touch && !moved) { it.open(); touch = false; } else if (e.detail === 0) it.open(); });
    ic.addEventListener("dblclick", () => { if (!touch) { sound("click", 0.3); it.open(); } });
    ic.addEventListener("contextmenu", (e) => { e.preventDefault(); e.stopPropagation(); clearTimeout(hold); moved = true; iconMenu(e); });
    const iconMenu = (e) => { select(ic); Izz.menu(e.clientX, e.clientY, [{ label: "Open", bold: true, fn: it.open }, "-", it.restored ? { label: "Put back in the bin", fn: () => Izz.rebin(it.restored.name) } : { label: "Delete", fn: () => msg({ title: "Confirm File Delete", text: `are u sure u want to send "${it.label}" to the Recycle Bin?`, icon: "recycle-bin-empty", buttons: ["Yes", "No"] }).then((b) => { if (b === 0) { Izz.secret("binned"); msg({ title: "Error Deleting File", text: `"${it.label}" bit the recycle bin and ran away.\nnice try :3`, icon: "error" }); } }) }, { label: "Rename", fn: () => msg({ title: "Rename", text: "what should it be called?", icon: "rename", input: it.label, maxlength: 40, buttons: ["OK", "Cancel"] }).then((r) => { if (r.button === 0 && r.value.trim()) ic.querySelector(".lb").textContent = r.value.trim(); }) }, "-", { label: "Properties", fn: () => msg({ title: it.label + " Properties", text: `Type: Shortcut to something lovely\nLocation: C:\\Izz\\Desktop\nSize: pretty big actually\nCreated: 14 August 2006`, image: Izz.icon(it.icon, 32) }) }]); };
  }

  /* rubber band selection + empty desktop clicks */
  desk.addEventListener("pointerdown", (e) => {
    if (e.target !== desk && e.target !== grid) return; Izz.closeStart(); select(null); if (e.button || e.pointerType !== "mouse") return;
    const sx = e.clientX, sy = e.clientY; let box = null;
    const mv = (ev) => { if (!box) { box = el("div.band"); desk.append(box); } const x = Math.min(sx, ev.clientX), y = Math.min(sy, ev.clientY), w = Math.abs(ev.clientX - sx), h = Math.abs(ev.clientY - sy); Object.assign(box.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" }); $$(".d-icon").forEach((n) => { const r = n.getBoundingClientRect(); n.classList.toggle("sel", r.left < x + w && r.right > x && r.top < y + h && r.bottom > y); }); };
    const up = () => { box && box.remove(); removeEventListener("pointermove", mv); removeEventListener("pointerup", up); }; addEventListener("pointermove", mv); addEventListener("pointerup", up);
  });

  /* ---------- right click ---------- */
  let refreshes = 0;
  const deskMenu = (e) => Izz.menu(e.clientX, e.clientY, [
    { label: "Arrange Icons", sub: [{ label: "Auto Arrange", fn: () => { store.del("icons"); Izz.drawIcons(); } }, { label: "By Cuteness", fn: () => { const p = {}; $$(".d-icon").forEach((n) => (p[n.dataset.id] = { x: 20 + Math.random() * (innerWidth - 130), y: 10 + Math.random() * (innerHeight - 150) })); store.set("icons", p); Izz.drawIcons(); } }] },
    { label: "Refresh", fn: () => { refreshes++; grid.style.visibility = "hidden"; setTimeout(() => (grid.style.visibility = ""), 90); if (refreshes === 10) { Izz.secret("refresh"); Izz.buddySay && Izz.buddySay("are u ok"); } } },
    "-", { label: "Change wallpaper", sub: wallMenu() }, { label: "Change theme", sub: Object.keys(Izz.THEMES).map((k) => ({ label: Izz.THEMES[k].name, check: Izz.settings.theme === k, fn: () => Izz.set("theme", k) })) },
    { label: "Interface sounds", check: Izz.settings.sounds, fn: toggleSound }, { label: "Glitter", check: Izz.settings.glitter, fn: () => Izz.set("glitter", !Izz.settings.glitter) },
    "-", { label: "New", sub: [{ label: "Text Document", icon: "text", fn: () => Izz.open("notepad", { blank: true }) }, { label: "Painting", icon: "bitmap-file", fn: () => Izz.open("paint") }, { label: "Friend", icon: "messenger", fn: () => Izz.open("msn") }] },
    "-", { label: "Properties", fn: () => Izz.open("control", { tab: "display" }) }
  ]);
  const wallMenu = () => [...Izz.WALLS, ...(Izz.hasSecret("wallpaper") ? [["secret-izz", "final_FINAL_actual_final"]] : []), ...(store.get("painting") ? [["my-painting", "My painting"]] : [])].map(([k, n]) => ({ label: n, check: Izz.settings.wallpaper === k, fn: () => Izz.set("wallpaper", k) }));
  desk.addEventListener("contextmenu", (e) => { if (e.target === desk || e.target === grid) { e.preventDefault(); deskMenu(e); } });
  document.addEventListener("contextmenu", (e) => { if (!e.defaultPrevented && !/INPUT|TEXTAREA/.test(e.target.tagName) && !e.target.closest("a[href]")) e.preventDefault(); });
  let lp; desk.addEventListener("touchstart", (e) => { if (e.target !== desk && e.target !== grid) return; const t = e.touches[0]; lp = setTimeout(() => deskMenu({ clientX: t.clientX, clientY: t.clientY }), 550); }, { passive: true }); ["touchend", "touchmove", "touchcancel"].forEach((n) => desk.addEventListener(n, () => clearTimeout(lp), { passive: true }));

  /* ---------- start menu ---------- */
  const start = $("#start"), sm = $("#startmenu");
  function buildStart() {
    const row = (id, big, label, sub, fn) => el("button.sm-item" + (big ? ".big" : ""), { type: "button", onclick: () => { Izz.closeStart(); fn ? fn() : Izz.open(id); } }, el("img", { src: Izz.icon(Izz.apps[id].icon, big ? 32 : 16), width: big ? 32 : 24, height: big ? 32 : 24, alt: "" }), el("span", sub ? [el("b", label), el("small", sub)] : label || Izz.apps[id].title));
    const all = el("button.sm-item.all", { type: "button", onclick: (e) => { e.stopPropagation(); const r = all.getBoundingClientRect(); Izz.menu(Izz.isMobile() ? 20 : r.right - 20, r.top, ["profile", "msn", "music", "pictures", "notepad", "paint", "guestbook", "socials"].map((i) => ({ label: Izz.apps[i].title, icon: Izz.apps[i].icon, fn: () => { Izz.closeStart(); Izz.open(i); } })).concat("-", { label: "Games", icon: "controller", sub: ["mines", "memory", "pet", "catch"].map((i) => ({ label: Izz.apps[i].title, icon: Izz.apps[i].icon, fn: () => { Izz.closeStart(); Izz.open(i); } })) }, { label: "Cameras", icon: "digital-recorder", sub: ["izzcam", "honkcam", "pawscam"].map((i) => ({ label: Izz.apps[i].title, icon: Izz.apps[i].icon, fn: () => { Izz.closeStart(); Izz.open(i); } })) }, { label: "Izz's Little Secrets", icon: "key", fn: () => { Izz.closeStart(); Izz.open("secrets"); } }), { up: true }); } }, el("b", "All Programs"), el("img", { src: "assets/icons/all-programs.png", width: 22, height: 22, alt: "" }));
    sm.replaceChildren(
      el("div.sm-head", Izz.face(C.profilePicture, 48, { nose: false }), el("b", C.displayName)),
      el("div.sm-cols", el("div.sm-left", row("profile", 1, "Internet", "my myspace-ish page"), row("msn", 1, "MSN Messenger", "talk to me!!"), el("hr"), row("music", 1, "Music"), row("pictures", 1, "Pictures"), row("paint", 1, "Paint"), row("guestbook", 1, "Guestbook"), el("i.grow"), el("hr"), all),
        el("div.sm-right", row("socials", 0, "My Socials"), row("pictures", 0, "My Pictures"), row("music", 0, "My Music"), row("games", 0, "My Games"), row("computer", 0, "My Computer"), el("hr"), row("control", 0, "Control Panel"), row("secrets", 0, "My Little Secrets"), el("hr"), row("notepad", 0, "My Notes"), row("about", 0, "About Izz OS"), row("run", 0, "Run..."))),
      el("div.sm-foot", el("button", { type: "button", onclick: () => { Izz.closeStart(); logoff(); } }, el("img", { src: "assets/icons/32/log-off-button.png", width: 24, height: 24, alt: "" }), "Log Off"), el("button", { type: "button", onclick: () => { Izz.closeStart(); shutdown(); } }, el("img", { src: "assets/icons/32/power-off-button.png", width: 24, height: 24, alt: "" }), "Turn Off Computer")));
  }
  Izz.closeStart = () => { sm.hidden = true; start.classList.remove("on"); start.setAttribute("aria-expanded", "false"); };
  start.addEventListener("click", (e) => { e.stopPropagation(); if (sm.hidden) { buildStart(); sm.hidden = false; sm.style.zIndex = 99000; start.classList.add("on"); start.setAttribute("aria-expanded", "true"); sound("menu", 0.4); sm.querySelector("button").focus({ preventScroll: true }); } else Izz.closeStart(); });
  document.addEventListener("pointerdown", (e) => { if (!sm.hidden && !e.target.closest("#startmenu,#start,.menu")) Izz.closeStart(); }, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !sm.hidden) { Izz.closeStart(); start.focus(); } });
  $$("#quick button").forEach((b) => b.addEventListener("click", () => b.dataset.open === "desktop" ? Izz.minimizeAll() : Izz.open(b.dataset.open)));

  /* ---------- run ---------- */
  function run() {
    msg({ title: "Run", winIcon: "run", icon: "run", text: "Type the name of a program, folder, or website, and izz will open it for you.", input: "", buttons: ["OK", "Cancel"], w: 350, sound: false }).then((r) => {
      if (r.button !== 0) return; const v = r.value.trim().toLowerCase().replace(/\.exe$/, ""); if (!v) return;
      const map = { cmd: "cmd", command: "cmd", mspaint: "paint", paint: "paint", winmine: "mines", iexplore: "profile", control: "control", explorer: "computer", winamp: "music", honk: "honkcam", msnmsgr: "msn", calc: null };
      if (v === "bonzibuddy" || v === "bonzi") return Izz.bonzi(); if (v === "izz") return Izz.called(); if (v === "clown") return Izz.clownMode(!Izz.state.clown);
      if (/\.[a-z]{2,}|^www/.test(v)) return Izz.open("profile", { url: v });
      const id = map[v] || (Izz.apps[v] && v !== "finale" ? v : null); if (id) Izz.open(id); else msg({ title: r.value, text: `izz cannot find '${r.value}'.\nmake sure u typed it correctly, or that it's real.`, icon: "error" });
    });
  }

  /* ---------- tray ---------- */
  const clock = $("#clock"); Izz.now = () => new Date(Date.now() + (Izz.state.clockShift || 0));
  function tick() { const d = Izz.now(); clock.textContent = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); clock.title = d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
  Izz.tick = tick; tick(); setInterval(tick, 1000);
  clock.addEventListener("click", () => {
    const d = Izz.now(); if (d.getHours() === 0) { Izz.secret("midnight"); msg({ title: "Izz says...", text: "it's MIDNIGHT. go 2 bed.\n(i'm also awake. do as i say not as i do)", icon: "web-calendar", buttons: ["5 more minutes"] }); return; }
    const first = new Date(d.getFullYear(), d.getMonth(), 1).getDay(), days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const cells = [..."SMTWTFS"].map((x) => el("b", x)).concat(Array(first).fill(0).map(() => el("i")), Array.from({ length: days }, (_, i) => el(i + 1 === d.getDate() ? "em" : "span", String(i + 1))));
    Izz.win({ id: "clock", title: "Date and Time Properties", icon: "web-calendar", w: 250, h: "auto", dialog: true, small: true, resizable: false, minimizable: false, maximizable: false, x: innerWidth - 262, y: innerHeight - 310, content: el("div.cal", el("b", d.toLocaleDateString([], { month: "long", year: "numeric" })), el("div.cal-g", cells), el("p", d.getHours() < 5 || d.getHours() > 22 ? "it's late. hi. same." : "nothing in izz's calendar today except \"be cute\"")) });
  });
  const spk = $("#tray-sound"); function toggleSound() { Izz.set("sounds", !Izz.settings.sounds); if (Izz.settings.sounds) sound("ding"); }
  spk.addEventListener("click", toggleSound); Izz.on("settings", (s) => { spk.firstElementChild.src = Izz.icon(s.sounds ? "sound" : "mute-sound"); spk.title = s.sounds ? "Sounds on (click to mute)" : "Muted (click for sounds)"; spk.setAttribute("aria-pressed", String(!s.sounds)); });
  $("#tray-secrets").addEventListener("click", () => Izz.open("secrets")); $("#tray-msn").addEventListener("click", () => Izz.open("msn"));
  const cnt = () => { $("#tray-secrets").title = `Little Secrets: ${Izz.secretCount()}/${Izz.SECRETS.length}`; }; cnt(); Izz.on("secret", cnt); Izz.on("fs", Izz.drawIcons); Izz.on("finale", Izz.drawIcons);

  let bal; Izz.balloon = function (title, text, fn, icon = "about") {
    bal && bal.remove(); const b = (bal = el("div.balloon", { role: "status" }, el("button.bx", { type: "button", "aria-label": "close", onclick: (e) => { e.stopPropagation(); b.remove(); } }, "×"), el("b", el("img", { src: Izz.icon(icon), width: 16, height: 16, alt: "" }), title), el("p", text)));
    b.addEventListener("click", () => { b.remove(); fn && fn(); }); document.body.append(b); sound("balloon", 0.35); setTimeout(() => b.remove(), 9000);
  };
  (function later() { setTimeout(() => { if (Izz.settings.balloons && !document.hidden && !$(".saver,.login,.bsod")) { const [t, x] = pick(C.trayMessages); Izz.balloon(t, x); } later(); }, 110000 + Math.random() * 90000); })();

  /* ---------- decorative star: double click = wish ---------- */
  const star = $("#wish"); let st = 0; star.addEventListener("click", () => { const n = Date.now(); if (n - st < 450) { st = 0; wish(); } else st = n; });
  function wish() { Izz.sparkle(star, 14); sound("secret", 0.4); const first = Izz.secret("wish"); Izz.buddySay && Izz.buddySay(first ? "u made a wish!! i saw what it was. good choice" : pick(["ur wish is in the post (3-5 business days)", "granted. probably.", "that one's gonna cost u a compliment"])); }

  /* ---------- log off / shut down ---------- */
  function loginScreen() {
    const go = async () => { s.querySelector(".lg-msg").textContent = "loading ur personal settings..."; u.disabled = true; sound("logon", 0.5); await wait(1100); s.classList.add("bye"); await wait(350); s.remove(); };
    const u = el("button.lg-user", { type: "button", onclick: go }, el("img", { src: C.loginPicture, width: 80, height: 80, alt: "" }), el("span", el("b", C.shortName), el("small.lg-msg", "click to log back in"))), s = el("div.login", el("div.lg-top"), el("div.lg-mid", el("div.lg-l", el("img", { src: "assets/icons/xp-logo.png", width: 190, alt: "Windows XP" }), el("p", "to begin, click the cute one")), el("div.lg-r", u, el("button.lg-user.guest", { type: "button", onclick: () => msg({ title: "the toaster", text: "the toaster is already logged in\nand would like some privacy.", icon: "error" }) }, el("img", { src: "assets/icons/48/mystery-disk.png", width: 48, height: 48, alt: "" }), el("span", el("b", "the toaster"), el("small", "1 program running"))))), el("div.lg-bot", el("button", { type: "button", onclick: shutdown }, el("img", { src: "assets/icons/32/power-off-button.png", width: 28, height: 28, alt: "" }), "Turn off izz")));
    document.body.append(s); u.focus();
  }
  async function logoff() { sound("logoff", 0.5); Izz.pauseMusic && Izz.pauseMusic(); loginScreen(); }
  function shutdown() {
    const done = (f) => { ov.remove(); f && f(); };
    const b = (ic, t, f) => el("button", { type: "button", onclick: () => done(f) }, el("img", { src: ic, width: 34, height: 34, alt: "" }), t);
    const ov = el("div.shade", el("div.turnoff", el("div.to-h", "Turn off computer"), el("div.to-b", b("assets/icons/48/display.png", "Stand By", saver), b("assets/icons/shutdown.png", "Turn Off", bye), b("assets/icons/restart.png", "Restart", () => { bye("desktop.html"); })), el("div.to-f", el("button.btn", { type: "button", onclick: () => done() }, "Cancel")))); document.body.append(ov); ov.querySelector(".btn").focus();
    ov.addEventListener("keydown", (e) => { if (e.key === "Escape") done(); });
  }
  async function bye(to) { sound("shutdown", 0.5); document.body.append(el("div.login.off", el("div.lg-top"), el("div.lg-mid", el("div.lg-c", el("img", { src: "assets/icons/xp-logo.png", width: 190, alt: "" }), el("p", to ? "izz is restarting... (just needs a sec)" : pick(["saving ur lip gloss...", "izz is shutting down... bye bye <3", "putting the nose away..."])))), el("div.lg-bot"))); await wait(2300); location.href = typeof to === "string" ? to : "index.html"; }
  Izz.logoff = logoff; Izz.shutdown = shutdown;

  /* ---------- screensaver ---------- */
  let idle; const IDLE = 60000;
  const poke = () => { clearTimeout(idle); idle = setTimeout(() => { if (!document.hidden) saver(); else poke(); }, IDLE); };
  function saver() {
    if ($(".saver,.login,.bsod")) return poke(); Izz.secret("asleep");
    const s = el("button.saver", { type: "button", "aria-label": "wake up" }, el("span", "honk-uuu... honk-uuu...")), faces = ["buddy-still.png", "izz-mirror.webp", "izz-peace.webp"].map((f, i) => { const n = el("img", { src: "assets/images/cutouts/" + f, alt: "", draggable: false }); n.p = { x: 100 + i * 180, y: 80 + i * 110, dx: 1.5 + i * 0.35, dy: 1.2 + i * 0.3 }; s.append(n); return n; });
    let on = true; const fr = () => { if (!on) return; faces.forEach((n) => { const p = n.p, w = n.offsetWidth, h = n.offsetHeight; p.x += p.dx; p.y += p.dy; if (p.x < 0 || p.x + w > innerWidth) { p.dx *= -1; p.x = clamp(p.x, 0, Math.max(0, innerWidth - w)); } if (p.y < 0 || p.y + h > innerHeight) { p.dy *= -1; p.y = clamp(p.y, 0, Math.max(0, innerHeight - h)); } n.style.transform = `translate(${p.x}px,${p.y}px)`; }); requestAnimationFrame(fr); };
    document.body.append(s); if (!Izz.settings.calm) fr(); else faces.forEach((n) => (n.style.transform = `translate(${n.p.x}px,${n.p.y}px)`));
    setTimeout(() => { const wake = () => { on = false; s.remove(); evs.forEach((v) => removeEventListener(v, wake, true)); poke(); }, evs = ["pointerdown", "keydown", "pointermove"]; evs.forEach((v) => addEventListener(v, wake, true)); }, 700);
  }
  Izz.saver = saver; ["pointermove", "pointerdown", "keydown", "wheel", "touchstart"].forEach((v) => addEventListener(v, poke, { passive: true })); poke();

  /* ---------- boot ---------- */
  Izz.applySettings(); Izz.drawIcons();
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(Izz.drawIcons, 150); });
  if (store.get("meanie", false)) setTimeout(() => Izz.secret("meanie"), 2500);
  const W = innerWidth, H = innerHeight - 30, L = (Izz.state.layout = {});
  // the arrival arrangement: a bit messy on purpose
  const left = W > 1250 ? 196 : 104;
  L.profile = { x: left, y: Math.round(H * 0.035), w: Math.min(Math.round(W * 0.475), 860), h: Math.round(H * 0.8) };
  L.msn = { x: W - 262, y: Math.round(H * 0.05), w: 236, h: Math.min(430, Math.round(H * 0.56)) };
  L.izzcam = { x: Math.min(L.profile.x + L.profile.w - 46, W - 560), y: Math.round(H * 0.19) };
  L.music = { x: W - 275 - 40, y: H - 116 * 2 - 26 };
  const sw = Math.min(580, W - 24), sh = Math.min(462, H - 60);
  L.socials = Izz.isMobile() ? { x: 6, y: 46, w: W - 12, h: Math.min(500, H - 190) } : { x: W > 1000 ? Math.max(left + 40, W - 275 - 56 - sw) : W - sw - 12, y: Math.min(Math.round(H * 0.37), H - sh - 14), w: sw, h: sh };
  async function arrive() {
    if (Izz.isMobile()) { await wait(400); for (const id of C.openOnArrivalPhone || ["socials"]) if (Izz.apps[id]) await Izz.open(id, { arrival: true }); }
    else for (const id of C.openOnArrival) { if (Izz.apps[id] && !(W < 1000 && id === "izzcam")) { await Izz.open(id, { arrival: true }); await wait(160); } }
    if (C.music.autoOpen && !Izz.isMobile() && W > 1000) (window.requestIdleCallback || setTimeout)(async () => { const front = Izz.state.active; await Izz.open("music", { quiet: true }); if (front && !front.closed && !front.min && Izz.state.active && Izz.state.active.id === "winamp") front.focus(); }, { timeout: 1500 });
  }
  if (!new URLSearchParams(location.search).has("blank")) arrive();
})();

/* drop mp3s anywhere on the desktop -> music player (stays on the visitor's computer) */
(function () {
  const has = (e) => e.dataTransfer && [...(e.dataTransfer.types || [])].includes("Files");
  addEventListener("dragover", (e) => { if (has(e)) e.preventDefault(); });
  addEventListener("drop", (e) => { if (!has(e) || e.defaultPrevented || e.target.closest("#webamp")) return; e.preventDefault(); Izz.open("music", { files: e.dataTransfer.files, quiet: true }); });
})();
