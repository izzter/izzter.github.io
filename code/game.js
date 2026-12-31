/* ============================================================
   GAME: Bun run. One button, lots of baked goods.
   Easy settings (hearts, speed) are in EDIT-ME.js.
   ============================================================ */
{
  const c = $("gc"), g = c.getContext("2d"), W = 480, H = 300;
  g.scale(2, 2);
  const pic = (s) => { const i = new Image(); i.src = "data:image/svg+xml," + encodeURIComponent(s); return i; };
  const P = { rider: pic(ART.rider), roll: pic(ART.roll), record: pic(ART.record), storm: pic(ART.storm), heart: pic(ART.heart) };

  if (PET.game) { const i = new Image(); i.onload = () => { P.rider = i; }; i.src = PET.game; }   // your mascot, once it has loaded

  let mode = "ready", y = 150, vy = 0, up = false, score = 0, hearts = 3, safe = 0, dist = 0, things = [], pops = [], gap = 0, streak = 0, best = store.get("best", 0), endedAt = 0, seen = false;
  let sound = store.get("gsound", true), ac;
  $("best").textContent = best;

  function beep(f, d = .12, type = "triangle", to = f) {
    if (!sound || !window.AudioContext) return;
    ac ||= new AudioContext(); ac.resume();
    const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime;
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d);
    v.gain.setValueAtTime(.12, t); v.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(v).connect(ac.destination); o.start(); o.stop(t + d);
  }
  const labelSound = () => { $("gsound").textContent = "game sound: " + (sound ? "on" : "off"); $("gsound").setAttribute("aria-pressed", sound); };
  $("gsound").onclick = () => { sound = !sound; store.set("gsound", sound); labelSound(); };
  labelSound();

  function start() {
    mode = "play"; y = 150; vy = 0; score = 0; hearts = cheat ? 9 : SITE.game.hearts; safe = 1; dist = 0; things = []; pops = []; gap = 120; streak = 0;
    c.style.touchAction = "none"; beep(392, .1); setTimeout(() => beep(587, .16), 90);
  }
  function over() {
    mode = "over"; up = false; endedAt = performance.now(); c.style.touchAction = "";
    beep(330, .5, "triangle", 110);
  }
  function hold(on) {
    if (!on) { up = false; return; }
    if (mode === "ready" || (mode === "over" && performance.now() - endedAt > 500)) start();
    else if (mode === "pause") mode = "play";
    up = true;
  }

  // ---------- controls ----------
  c.onpointerdown = (e) => { if (e.button) return; c.setPointerCapture(e.pointerId); hold(true); };
  c.onpointerup = c.onpointercancel = () => hold(false);
  c.oncontextmenu = (e) => e.preventDefault();
  document.querySelectorAll("[data-k]").forEach((b) => {
    const k = b.dataset.k, go = k === "a" || k === "ArrowUp";
    b.onpointerdown = () => { pressed(k); if (go) hold(true); };
    b.onpointerup = b.onpointerleave = b.onpointercancel = () => { if (go) hold(false); };
    b.oncontextmenu = (e) => e.preventDefault();
  });
  const flyKey = (e) => e.key === " " || e.key === "ArrowUp";
  addEventListener("keydown", (e) => {
    if (!flyKey(e) || (e.target !== c && !(seen && mode === "play" && e.target === document.body))) return;
    e.preventDefault(); if (!e.repeat) hold(true);
  });
  addEventListener("keyup", (e) => { if (flyKey(e)) hold(false); });
  addEventListener("blur", () => { up = false; if (mode === "play") mode = "pause"; });

  // ---------- what comes next ----------
  function spawn() {
    const level = Math.min(1, dist / 9000), r = Math.random();
    if (r < .5) {                                     // a wavy trail of rolls
      const n = 4 + Math.floor(Math.random() * 4), mid = 80 + Math.random() * 140, amp = Math.random() * 45, ph = Math.random() * 6;
      for (let i = 0; i < n; i++) things.push({ k: "roll", x: W + 40 + i * 36, y: mid + Math.sin(ph + i * .7) * amp, s: 28 });
      if (Math.random() < .35 + level * .4) things.push({ k: "storm", x: W + 60 + n * 18, y: mid > 150 ? 50 : 250, s: 62 });
      gap = n * 36 + 90;
    } else if (r < .86) {                             // storm clouds, always with room to pass
      const hole = 70 + Math.random() * 160;
      things.push({ k: "storm", x: W + 50, y: hole > 150 ? hole - 118 : hole + 118, s: 64, bob: level > .3 ? Math.random() * 12 : 0 });
      things.push({ k: "roll", x: W + 50, y: hole, s: 28 });
      gap = 190 - level * 50;
    } else {                                          // a treat
      things.push({ k: hearts < 3 && Math.random() < .5 ? "heart" : "record", x: W + 40, y: 60 + Math.random() * 180, s: 36 });
      gap = 130;
    }
  }

  function step(dt) {
    const v = (165 + Math.min(150, dist / 60)) * SITE.game.speed;
    dist += v * dt; gap -= v * dt; if (gap <= 0) spawn();
    vy += (up ? -760 : 620) * dt; vy = Math.max(-250, Math.min(270, vy)); y += vy * dt;
    if (y < 34) { y = 34; vy = 0; } if (y > H - 38) { y = H - 38; vy = 0; }
    safe = Math.max(0, safe - dt);
    for (const o of things) {
      o.x -= v * dt;
      const oy = o.y + (o.bob ? Math.sin(dist / 60) * o.bob : 0);
      if (o.gone || Math.hypot(o.x - 92, oy - y) > 24 + o.s * (o.k === "storm" ? .3 : .55)) continue;
      if (o.k === "storm") {
        if (safe) continue;
        hearts--; safe = 1.600; streak = 0; vy = 120; beep(180, .3, "sawtooth", 60); pops.push({ x: 92, y, t: 0, s: "ouch" });
        if (hearts <= 0) return over();
        continue;
      }
      o.gone = true;
      const pts = o.k === "roll" ? 1 : o.k === "record" ? 5 : 0;
      if (o.k === "heart") hearts++;
      score += pts; streak++;
      if (score > best) { best = score; store.set("best", best); $("best").textContent = best; }
      pops.push({ x: o.x, y: oy, t: 0, s: pts ? "+" + pts : "+heart" });
      beep([523, 587, 659, 784, 880, 1047][streak % 6], .14);
      if (score >= SITE.game.secretScore) unlock("score");
    }
    things = things.filter((o) => !o.gone && o.x > -60);
    pops.forEach((p) => { p.t += dt; }); pops = pops.filter((p) => p.t < .7);
  }

  // ---------- drawing ----------
  const SKIES = [["#6fc3f7", "#d8f2ff", "#ffffff"], ["#ff9fc6", "#ffe3b8", "#fff4f8"], ["#33106b", "#d047dd", "#c583f2"]];   // day, sunset, LED night
  const puff = (x, y, s) => { g.beginPath(); g.arc(x, y, 22 * s, 0, 7); g.arc(x + 28 * s, y - 12 * s, 28 * s, 0, 7); g.arc(x + 62 * s, y, 24 * s, 0, 7); g.rect(x, y, 62 * s, 22 * s); g.fill(); };
  const say = (t, x, y, z, a = "center") => { g.font = z + "px Puffy, sans-serif"; g.textAlign = a; g.lineJoin = "round"; g.lineWidth = 6; g.strokeStyle = "#fff"; g.strokeText(t, x, y); g.fillStyle = "#26406e"; g.fillText(t, x, y); };
  const put = (k, x, y, w, rot = 0) => { const i = P[k]; if (!i.complete || !i.width) return; g.save(); g.translate(x, y); g.rotate(rot); if (k === "rider") w = Math.min(w, w * 1.250 * i.width / i.height); const h = w * i.height / i.width; g.drawImage(i, -w / 2, -h / 2, w, h); g.restore(); };

  function draw(t) {
    const S = SKIES[document.body.classList.contains("led") ? 2 : Math.floor(score / 25) % 3], sky = g.createLinearGradient(0, 0, 0, H), d = mode === "ready" ? (calm ? 0 : t / 20) : dist;
    sky.addColorStop(0, S[0]); sky.addColorStop(1, S[1]); g.fillStyle = sky; g.fillRect(0, 0, W, H);
    g.fillStyle = S[2];
    g.globalAlpha = .4; for (let i = 0; i < 4; i++) puff(((i * 170 - d * .15) % 680 + 680) % 680 - 90, 60 + i % 3 * 46, .7);
    g.globalAlpha = .65; for (let i = 0; i < 4; i++) puff(((i * 190 - d * .35) % 760 + 760) % 760 - 130, 190 + i % 2 * 34, 1.200);
    g.globalAlpha = 1; for (let i = 0; i < 6; i++) puff(((i * 118 - d * .8) % 708 + 708) % 708 - 130, H - 4, 1.300);
    for (const o of things) put(o.k, o.x, o.y + (o.bob ? Math.sin(dist / 60) * o.bob : 0), o.s, o.k === "record" || o.k === "roll" ? dist / 90 : 0);
    if (mode !== "over" && !(safe && mode === "play" && Math.floor(t / 110) % 2)) put("rider", 92, mode === "ready" ? 160 + (calm ? 0 : Math.sin(t / 400) * 8) : y, 68, vy / 1400);
    for (const p of pops) { g.globalAlpha = 1 - p.t / .7; say(p.s, p.x, p.y - 20 - p.t * 40, 17); g.globalAlpha = 1; }
    if (mode !== "ready") { say(String(score), W - 16, 36, 26, "right"); if (hearts > 4) { put("heart", 24, 26, 21); say("x" + hearts, 40, 33, 19, "left"); } else for (let i = 0; i < hearts; i++) put("heart", 24 + i * 25, 26, 21); }
    if (mode === "ready") { say("bun run", 290, 128, 44); say("hold to fly", 290, 168, 20); put("roll", 220, 214, 34, t / 900 * !calm); put("record", 290, 214, 34); put("heart", 360, 214, 30); }
    if (mode === "pause") say("paused, tap to carry on", W / 2, 150, 22);
    if (mode === "over") { say(score && score >= best ? "new best: " + score : "you got " + score, W / 2, 132, 36); say("tap to go again", W / 2, 172, 20); put("rider", W / 2, 236, 70, .3); }
  }

  let last = 0;
  const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen && mode === "play") { mode = "pause"; up = false; } });
  eye.observe(c);
  (function loop(t = 0) {
    requestAnimationFrame(loop);
    const dt = Math.min(.034, (t - last) / 1000); last = t;
    if (!seen) return;
    if (mode === "play") step(dt);
    draw(t);
  })();
}
