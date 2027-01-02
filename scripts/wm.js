/* wm.js — the window manager. Izz.win({...}) makes a real draggable XP window */
(function () {
  "use strict";
  const { el, $, $$, clamp } = Izz;
  const wins = (Izz.wins = []);
  let z = 100, seq = 0;
  const layer = () => $("#windows");
  const area = () => ({ w: innerWidth, h: innerHeight - $("#taskbar").offsetHeight });
  Izz.workArea = area;

  Izz.win = function (o) {
    // single instance apps just come back to the front
    if (o.id) { const old = wins.find((w) => w.id === o.id); if (old) { old.restore(); old.focus(); return Object.assign(old, { reused: true }); } }
    const w = { id: o.id || "w" + ++seq, title: o.title, icon: o.icon || "program-window", opts: o, min: false, max: false };
    const a = area(), saved = o.remember ? Izz.store.get("geo", {})[o.id] : null;
    const full = Izz.isMobile() && !o.small;
    let W = o.w || 480, H = o.h || 360;
    if (saved && o.resizable !== false) { W = saved.w; H = saved.h; }
    W = Math.min(W, a.w - (Izz.isMobile() ? 12 : 8)); if (H !== "auto") H = Math.min(H, a.h - 8);

    const btn = (c, label, fn) => el("button.tb-btn." + c, { type: "button", "aria-label": label, title: label, onclick: (e) => { e.stopPropagation(); fn(); } });
    w.titleEl = el("span.tb-title", o.title);
    w.iconEl = el("img.tb-icon", { src: Izz.icon(w.icon), width: 16, height: 16, alt: "", draggable: false, ondblclick: (e) => { e.stopPropagation(); w.close(); } });
    const ctl = el("div.tb-ctl", o.minimizable === false ? null : btn("min", "Minimize", () => w.minimize()), o.minimizable === false && o.maximizable === false ? null : (w.maxBtn = btn("max", "Maximize", () => w.toggleMax())), o.closable === false ? null : btn("close", "Close", () => w.close()));
    if (w.maxBtn && o.maximizable === false) w.maxBtn.disabled = true;
    w.bar = el("div.titlebar", w.iconEl, w.titleEl, ctl);
    w.body = el("div.win-body" + (o.cls ? "." + o.cls : ""));
    w.node = el("section.xpw" + (o.dialog ? ".dialog" : ""), { role: "dialog", "aria-label": o.title, tabindex: -1, "data-win": w.id }, w.bar, w.body);
    if (o.menu) w.body.append(menubar(o.menu, w));
    if (o.content) w.body.append(o.content);
    Object.assign(w.node.style, { width: W + "px", height: H === "auto" ? "auto" : H + "px" });
    if (o.resizable === false) w.node.classList.add("fixed"); else if (!full) addGrips(w);
    layer().append(w.node);

    // position
    const rw = w.node.offsetWidth, rh = w.node.offsetHeight;
    let X = o.x, Y = o.y;
    if (saved) { X = saved.x; Y = saved.y; }
    if (X == null) { const n = (seq++ % 7) * 26; X = o.dialog || Izz.isMobile() ? (a.w - rw) / 2 + (o.nudge || 0) : clamp((a.w - rw) / 2 - 80 + n, 4, a.w); Y = o.dialog ? (a.h - rh) * 0.4 + (o.nudge || 0) : clamp((a.h - rh) / 2 - 70 + n, 4, a.h); }
    w.move = (x, y) => { w.x = Math.round(x); w.y = Math.round(y); w.node.style.left = w.x + "px"; w.node.style.top = w.y + "px"; };
    w.move(clamp(X, 2 - 0, Math.max(2, a.w - rw - 2)), clamp(Y, 2, Math.max(2, a.h - rh - 2)));

    w.setTitle = (t) => { w.title = t; w.titleEl.textContent = t; w.node.setAttribute("aria-label", t); if (w.task) w.task.lastChild.textContent = t; };
    w.setIcon = (i) => { w.iconEl.src = Izz.icon(i); if (w.task) w.task.firstChild.src = Izz.icon(i); };
    w.focus = (quiet) => {
      if (w.closed) return;
      w.node.style.zIndex = ++z; wins.forEach((v) => { v.node.classList.toggle("active", v === w); v.task && v.task.classList.toggle("active", v === w && !v.min); v.task && v === w && v.task.classList.remove("flash"); });
      Izz.state.active = w; if (!quiet && !w.node.contains(document.activeElement)) w.node.focus({ preventScroll: true }); o.onFocus && o.onFocus();
    };
    w.minimize = () => { if (o.minimizable === false) return; w.min = true; w.node.classList.add("minimized"); w.task && w.task.classList.remove("active"); Izz.sound("minimize", 0.35); focusTop(); o.onMinimize && o.onMinimize(); };
    w.restore = () => { if (w.min) { w.min = false; w.node.classList.remove("minimized"); Izz.sound("restore", 0.35); o.onRestore && o.onRestore(); } };
    w.toggleMax = (force) => { if (o.maximizable === false || o.resizable === false) return; w.max = force == null ? !w.max : force; w.node.classList.toggle("maximized", w.max); o.onResize && o.onResize(); };
    w.close = (force) => {
      if (w.closed) return; if (!force && o.onBeforeClose && o.onBeforeClose() === false) return;
      w.closed = true; w.node.remove(); w.task && w.task.remove(); wins.splice(wins.indexOf(w), 1); o.onClose && o.onClose(); Izz.emit("closed", w.id); focusTop();
      if (w.opener && w.opener.isConnected) w.opener.focus({ preventScroll: true });
    };
    w.shake = () => { w.node.classList.remove("shake"); void w.node.offsetWidth; w.node.classList.add("shake"); setTimeout(() => w.node.classList.remove("shake"), 650); };
    w.flash = () => { if (w.task && Izz.state.active !== w) w.task.classList.add("flash"); };
    w.saveGeo = () => { if (!o.remember || w.max || Izz.isMobile()) return; const g = Izz.store.get("geo", {}); g[o.id] = { x: w.x, y: w.y, w: w.node.offsetWidth, h: w.node.offsetHeight }; Izz.store.set("geo", g); };

    w.node.addEventListener("pointerdown", () => { if (Izz.state.active !== w) w.focus(true); }, true);
    w.bar.addEventListener("dblclick", (e) => { if (!e.target.closest("button,.tb-icon")) w.toggleMax(); });
    drag(w);
    if (o.task !== false) {
      w.task = el("button.task", { type: "button", onclick: () => { if (w.min) { w.restore(); w.focus(); } else if (Izz.state.active === w) w.minimize(); else w.focus(); } }, el("img", { src: Izz.icon(w.icon), width: 16, height: 16, alt: "" }), el("span", o.title));
      w.task.addEventListener("contextmenu", (e) => { e.preventDefault(); e.stopPropagation(); Izz.menu(e.clientX, e.clientY, [{ label: "Restore", off: !w.min && !w.max, fn: () => { w.restore(); w.toggleMax(false); w.focus(); } }, { label: "Minimize", off: w.min || o.minimizable === false, fn: () => w.minimize() }, "-", { label: "Close", bold: true, fn: () => w.close() }]); });
      $("#tasks").append(w.task);
    }
    wins.push(w);
    if (full) w.toggleMax(true);
    w.opener = document.activeElement; w.focus();
    requestAnimationFrame(() => { if (w.closed || w.max) return; const b = area(); if (Izz.isMobile() && o.x == null) w.move((b.w - w.node.offsetWidth) / 2, (b.h - w.node.offsetHeight) * 0.4); w.move(clamp(w.x, 2, Math.max(2, b.w - w.node.offsetWidth - 2)), clamp(w.y, 2, Math.max(2, b.h - w.node.offsetHeight - 2))); });
    return w;
  };

  function focusTop() {
    const v = wins.filter((w) => !w.min && !w.opts.dock).sort((a, b) => b.node.style.zIndex - a.node.style.zIndex)[0];
    if (v) v.focus(true); else { Izz.state.active = null; $$(".task.active").forEach((t) => t.classList.remove("active")); }
  }
  Izz.minimizeAll = () => { const open = wins.filter((w) => !w.min && w.opts.minimizable !== false); if (open.length) { Izz.state.hidden = open; open.forEach((w) => w.minimize()); } else (Izz.state.hidden || []).filter((w) => !w.closed).forEach((w) => { w.restore(); w.focus(true); }); };
  Izz.topZ = () => ++z;

  function drag(w) {
    w.bar.addEventListener("pointerdown", (e) => {
      if (e.button || e.target.closest("button") || w.max) return;
      const sx = e.clientX - w.x, sy = e.clientY - w.y; w.bar.setPointerCapture(e.pointerId); document.body.classList.add("dragging");
      const mv = (ev) => { const a = area(); w.move(clamp(ev.clientX - sx, 60 - w.node.offsetWidth, a.w - 40), clamp(ev.clientY - sy, 0, a.h - 24)); };
      const up = () => { w.bar.removeEventListener("pointermove", mv); w.bar.removeEventListener("pointerup", up); w.bar.removeEventListener("pointercancel", up); document.body.classList.remove("dragging"); w.saveGeo(); w.opts.onMove && w.opts.onMove(); };
      w.bar.addEventListener("pointermove", mv); w.bar.addEventListener("pointerup", up); w.bar.addEventListener("pointercancel", up);
    });
  }
  function addGrips(w) {
    const minW = w.opts.minW || 220, minH = w.opts.minH || 130;
    ["n", "s", "e", "w", "ne", "nw", "se", "sw"].forEach((d) => {
      const g = el("i.grip.g-" + d); w.node.append(g);
      g.addEventListener("pointerdown", (e) => {
        if (w.max || e.button) return; e.preventDefault(); g.setPointerCapture(e.pointerId); document.body.classList.add("dragging");
        const r = { x: w.x, y: w.y, w: w.node.offsetWidth, h: w.node.offsetHeight }, sx = e.clientX, sy = e.clientY;
        const mv = (ev) => {
          const dx = ev.clientX - sx, dy = ev.clientY - sy; let { x, y, w: W, h: H } = r;
          if (d.includes("e")) W = Math.max(minW, r.w + dx); if (d.includes("s")) H = Math.max(minH, r.h + dy);
          if (d.includes("w")) { W = Math.max(minW, r.w - dx); x = r.x + r.w - W; } if (d.includes("n")) { H = Math.max(minH, r.h - dy); y = Math.max(0, r.y + r.h - H); }
          w.node.style.width = W + "px"; w.node.style.height = H + "px"; w.move(x, y); w.opts.onResize && w.opts.onResize();
        };
        const up = () => { g.removeEventListener("pointermove", mv); g.removeEventListener("pointerup", up); g.removeEventListener("pointercancel", up); document.body.classList.remove("dragging"); w.saveGeo(); };
        g.addEventListener("pointermove", mv); g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up);
      });
    });
  }

  /* ---------- menus ---------- */
  let openMenu = null;
  Izz.closeMenu = () => { if (openMenu) { openMenu.remove(); openMenu = null; $$(".mb-item.on").forEach((n) => n.classList.remove("on")); } };
  // items: "-" or {label, fn, off, check, bold, sub:[...], key}
  Izz.menu = function (x, y, items, opts = {}) {
    Izz.closeMenu();
    const build = (list) => el("ul.menu", { role: "menu" }, list.filter(Boolean).map((i) => {
      if (i === "-") return el("li.sep", { role: "separator" });
      const li = el("li" + (i.off ? ".off" : "") + (i.bold ? ".bold" : "") + (i.check ? ".check" : "") + (i.sub ? ".has-sub" : ""), { role: "menuitem", tabindex: i.off ? null : -1 }, i.icon ? el("img", { src: Izz.icon(i.icon), width: 16, height: 16, alt: "" }) : null, el("span", i.label), i.key ? el("kbd", i.key) : null);
      if (i.sub) { li.append(build(i.sub)); li.addEventListener("click", (e) => { if (e.target.closest(".menu") === li.parentNode) { e.stopPropagation(); li.classList.toggle("open"); } }); }
      else if (!i.off) li.addEventListener("click", (e) => { e.stopPropagation(); Izz.closeMenu(); i.fn && i.fn(); });
      else li.addEventListener("click", (e) => e.stopPropagation());
      return li;
    }));
    const m = (openMenu = build(items)); m.classList.add("root"); document.body.append(m);
    const r = m.getBoundingClientRect(); if (x + r.width > innerWidth) x = Math.max(0, innerWidth - r.width - 2); if (y + r.height > innerHeight) y = Math.max(0, opts.up ? y - r.height : innerHeight - r.height - 2);
    m.style.left = x + "px"; m.style.top = y + "px"; if (x > innerWidth - r.width * 2.1) m.classList.add("flip");
    const f = m.querySelector("li[tabindex]"); if (opts.keyboard && f) f.focus();
    return m;
  };
  document.addEventListener("pointerdown", (e) => { if (openMenu && !e.target.closest(".menu") && !e.target.closest(".mb-item")) Izz.closeMenu(); }, true);
  document.addEventListener("keydown", (e) => {
    if (openMenu) {
      const it = [...openMenu.querySelectorAll("li[tabindex]")].filter((n) => n.offsetParent), i = it.indexOf(document.activeElement);
      if (e.key === "Escape") { Izz.closeMenu(); e.preventDefault(); } else if (e.key === "ArrowDown") { (it[i + 1] || it[0]).focus(); e.preventDefault(); } else if (e.key === "ArrowUp") { (it[i - 1] || it[it.length - 1]).focus(); e.preventDefault(); } else if (e.key === "Enter" && i >= 0) { it[i].click(); e.preventDefault(); }
      return;
    }
    if (e.key === "Escape" && Izz.state.active && Izz.state.active.opts.dialog && Izz.state.active.opts.closable !== false) Izz.state.active.close();
  });
  function menubar(menu, w) {
    return el("div.menubar", { role: "menubar" }, Object.keys(menu).map((k) => {
      const show = () => { const r = b.getBoundingClientRect(), items = typeof menu[k] === "function" ? menu[k](w) : menu[k]; Izz.menu(r.left, r.bottom, items); b.classList.add("on"); };
      const b = el("button.mb-item", { type: "button", role: "menuitem", onclick: () => { b.classList.contains("on") ? Izz.closeMenu() : show(); }, onpointerenter: (e) => { if (e.pointerType === "mouse" && $(".mb-item.on", w.node) && !b.classList.contains("on")) show(); } }, k); return b;
    }));
  }

  /* ---------- dialogs ---------- */
  // Izz.msg({title,text,icon,buttons:["OK"],input}) -> promise(index | {button,value})
  Izz.msg = function (o) {
    return new Promise((ok) => {
      let done = false; const fin = (v) => { if (!done) { done = true; w.close(true); ok(v); } };
      const inp = o.input != null ? el("input.field", { type: o.password ? "password" : "text", value: o.input, maxlength: o.maxlength || 60, autocomplete: "off", "aria-label": o.title }) : null;
      const bs = (o.buttons || ["OK"]).map((b, i) => el("button.btn", { type: "button", onclick: () => fin(inp ? { button: i, value: inp.value } : i) }, b));
      const ic = o.icon === false ? null : el("img.msg-ic", { src: o.image || Izz.icon(o.icon || "butterfly", 32), width: 32, height: 32, alt: "" });
      const w = Izz.win({ title: o.title || "Izz says...", icon: o.winIcon || "butterfly", w: o.w || 330, h: "auto", dialog: true, small: true, resizable: false, minimizable: false, maximizable: false, nudge: o.nudge, x: o.x, y: o.y, task: o.task || false, onClose: () => { if (!done) { done = true; ok(inp ? { button: -1, value: "" } : -1); } }, content: el("div.msg", el("div.msg-row", ic, el("div.msg-text", String(o.text).split("\n").map((t) => el("p", t)), inp)), el("div.msg-btns", bs)) });
      if (inp) { inp.addEventListener("keydown", (e) => { if (e.key === "Enter") bs[0].click(); }); inp.focus(); inp.select(); } else bs[0].focus();
      if (o.sound !== false) Izz.sound(o.sound || ({ error: "critical", warning: "exclamation", help: "default" }[o.icon] || "ding"), 0.45);
    });
  };

  addEventListener("resize", () => {
    const a = area();
    wins.forEach((w) => { if (w.max) return; if (Izz.isMobile() && !w.opts.small) { w.toggleMax(true); return; } w.move(clamp(w.x, 60 - w.node.offsetWidth, Math.max(2, a.w - Math.min(w.node.offsetWidth, a.w))), clamp(w.y, 0, Math.max(0, a.h - 40))); w.opts.onResize && w.opts.onResize(); });
  });
})();
