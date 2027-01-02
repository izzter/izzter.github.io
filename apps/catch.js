/* catch.js — Star Catcher. catch pretty things, avoid emails */
(function () {
  "use strict";
  const { el, store, sound, clamp, pick, emo } = Izz; const GOOD = [["star", 10], ["red-heart", 10], ["red-lips", 15], ["bunny", 25], ["rainbow", 20]], BAD = ["mail", "web-calendar", "scheduled"];
  const im = (s) => { const i = new Image(); i.src = s; return i; };
  Izz.app("catch", { open() {
    const W = 340, H = 430, cv = el("canvas.ct", { width: W, height: H, tabindex: 0 }), g = cv.getContext("2d"), me = im("assets/images/cutouts/buddy-still.png"), bg = im("assets/wallpapers/thumb-bliss-pink.jpg"), good = GOOD.map(([n, p]) => ({ i: im(emo(n)), p })), bad = [im("assets/icons/32/mail.png"), im("assets/icons/32/web-calendar.png")];
    let st = "menu", x = W / 2, tx = x, items = [], pops = [], score = 0, lives = 3, lvl = 0, spawn = 0, raf, last = 0, keys = {}, ouch = 0, combo = 0;
    const start = () => { st = "play"; items = []; pops = []; score = lvl = combo = 0; lives = 3; spawn = 0.5; sound("message", 0.4); };
    const w = Izz.win({ id: "catch", title: "Star Catcher", icon: "favorite", w: W + 6, h: "auto", small: true, resizable: false, maximizable: false, content: cv, onClose: () => { cancelAnimationFrame(raf); removeEventListener("keydown", kd); removeEventListener("keyup", ku); } }); if (w.reused) return w;
    const mv = (e) => { const r = cv.getBoundingClientRect(); tx = (e.clientX - r.left) * W / r.width; }; cv.addEventListener("pointermove", mv); cv.addEventListener("pointerdown", (e) => { mv(e); if (st !== "play") start(); });
    const kd = (e) => { if (Izz.state.active !== w) return; if (e.key === "ArrowLeft" || e.key === "ArrowRight") { keys[e.key] = 1; e.preventDefault(); } if ((e.key === " " || e.key === "Enter") && st !== "play") { start(); e.preventDefault(); } }, ku = (e) => delete keys[e.key]; addEventListener("keydown", kd); addEventListener("keyup", ku);
    const txt = (s, a, b, z = 16, c = "#fff", al = "center") => { g.font = `${z}px Silk, monospace`; g.textAlign = al; g.lineWidth = 4; g.strokeStyle = "#7a0f4c"; g.lineJoin = "round"; g.strokeText(s, a, b); g.fillStyle = c; g.fillText(s, a, b); };
    function frame(t) {
      raf = requestAnimationFrame(frame); const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t; if (w.min) return; g.imageSmoothingEnabled = false; if (bg.complete) g.drawImage(bg, 20, 0, 75, 90, 0, 0, W, H);
      if (st === "play") {
        lvl += dt; spawn -= dt; if (keys.ArrowLeft) tx = clamp(tx - 420 * dt, 0, W); if (keys.ArrowRight) tx = clamp(tx + 420 * dt, 0, W); x += (clamp(tx, 30, W - 30) - x) * Math.min(1, dt * 14);
        if (spawn <= 0) { spawn = Math.max(0.3, 0.95 - lvl * 0.011); const b = Math.random() < Math.min(0.42, 0.16 + lvl * 0.004), q = pick(good); items.push({ x: 20 + Math.random() * (W - 40), y: -24, v: 95 + Math.random() * 60 + lvl * 2.6, b, i: b ? pick(bad) : q.i, p: q.p, s: Math.random() * 6 }); }
        items = items.filter((o) => { o.y += o.v * dt; o.x += Math.sin(o.y / 34 + o.s) * 0.7; if (o.y > H - 92 && o.y < H - 12 && Math.abs(o.x - x) < 42) { if (o.b) { lives--; combo = 0; ouch = 0.4; sound("lose", 0.4); pops.push({ x: o.x, y: o.y, t: "ew work", l: 1 }); if (lives <= 0) over(); } else { combo++; const p = o.p * (1 + Math.floor(combo / 10)); score += p; sound("boop", 0.25); pops.push({ x: o.x, y: o.y, t: "+" + p, l: 0.8 }); } return false; } if (o.y > H + 20) { if (!o.b) combo = 0; return false; } return true; });
      }
      items.forEach((o) => g.drawImage(o.i, Math.round(o.x - 16), Math.round(o.y - 16), 32, 32)); ouch = Math.max(0, ouch - dt); if (me.complete) { const mh = 96, mw = me.width * mh / me.height; g.drawImage(me, Math.round(x - mw / 2 + (ouch ? Math.sin(t / 20) * 6 : 0)), H - mh, mw, mh); }
      pops = pops.filter((p) => { p.l -= dt; p.y -= 40 * dt; txt(p.t, p.x, p.y, 16, "#fff3a8"); return p.l > 0; }); txt(String(score), 10, 24, 16, "#fff", "left"); txt("♥".repeat(Math.max(0, lives)), W - 10, 24, 16, "#ffb3da", "right"); if (combo >= 10) txt("x" + (1 + Math.floor(combo / 10)), W / 2, 24, 16, "#fff3a8");
      if (st !== "play") { g.fillStyle = "rgba(122,15,76,.45)"; g.fillRect(0, 0, W, H); const hi = store.get("scores", {}).catch || 0; if (st === "menu") { txt("star", W / 2, 120, 40); txt("catcher", W / 2, 160, 40); txt("catch pretty things", W / 2, 215); txt("dodge emails + calendars", W / 2, 240); txt("click to start", W / 2, 300, 16, "#fff3a8"); } else { txt("game over", W / 2, 140, 32); txt("score " + score, W / 2, 190, 24, "#fff3a8"); txt(score >= hi && score ? "new high score!!" : "best " + hi, W / 2, 220); txt("click 2 go again", W / 2, 290, 16, "#ffb3da"); } }
    }
    function over() { st = "over"; const s = store.get("scores", {}); if (score > (s.catch || 0)) { s.catch = score; store.set("scores", s); sound("tada"); Izz.sparkle(cv, 16); } } frame(0); cv.focus({ preventScroll: true }); return w;
  } });
})();
