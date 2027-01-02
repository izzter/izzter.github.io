/* pet.js — Mochi, a very small cat (the classic neko sprite) who lives in a pink plastic egg */
(function () {
  "use strict";
  const { el, store, sound, clamp, pick, msg } = Izz;
  const S = { sit: [[3, 3]], alert: [[7, 3]], wash: [[5, 0], [6, 0], [7, 0]], sleep: [[2, 0], [2, 1]], tired: [[3, 2]], E: [[3, 0], [3, 1]], W: [[4, 2], [4, 3]], S_: [[6, 3], [7, 2]] };
  Izz.app("pet", { open() {
    const d = store.get("pet", { food: 70, fun: 60, zzz: 80, love: 10, at: Date.now() }); const h = (Date.now() - d.at) / 36e5; d.food = clamp(d.food - h * 4, 5, 100); d.fun = clamp(d.fun - h * 5, 5, 100); d.zzz = clamp(d.zzz + h * 6, 5, 100); d.love = clamp(d.love - h * 0.5, 0, 100);
    let mode = "sit", until = 0, f = 0, x = 50, dir = 1, food = null; const cat = el("button.pet-cat", { type: "button", "aria-label": "pet Mochi", onclick: () => act("pet") }), say = el("div.pet-say", "mochi is looking at u"), prop = el("img.pet-prop", { alt: "", hidden: true, width: 28, height: 28 }), scr = el("div.pet-s", cat, prop, say);
    const bars = Object.fromEntries([["food", "yum"], ["fun", "fun"], ["zzz", "zzz"], ["love", "love"]].map(([k, l]) => [k, el("i")])), barRow = el("div.pet-bars", Object.keys(bars).map((k) => el("div", el("span", { food: "yum", fun: "fun", zzz: "zzz", love: "love" }[k]), el("b", bars[k]))));
    const B = (t, k) => el("button.pet-b", { type: "button", onclick: () => act(k) }, el("i"), t), w = Izz.win({ id: "pet", title: "Mochi", icon: "cellular-phone", w: 254, h: "auto", small: true, resizable: false, maximizable: false, cls: "petwin", content: el("div.egg", el("div.egg-t", "mochi pet"), scr, barRow, el("div.pet-btns", B("feed", "food"), B("play", "fun"), B("nap", "zzz"))), onClose: () => { clearInterval(tm); save(); } }); if (w.reused) return w;
    const save = () => { d.at = Date.now(); store.set("pet", d); }, ui = () => { for (const k in bars) bars[k].style.width = d[k] + "%"; }, set = (m, ms, t) => { mode = m; until = Date.now() + ms; if (t) say.textContent = t; }; const love = (n) => { const was = d.love; d.love = clamp(d.love + n, 0, 100); if (d.love >= 100 && was < 100) { Izz.secret("pet"); set("alert", 3000, "mochi loves u the MOST"); Izz.sparkle(scr, 16); } };
    function act(k) {
      if (mode === "sleep" && k !== "zzz") { set("alert", 1200, "mochi woke up >:("); d.zzz = clamp(d.zzz - 5, 0, 100); ui(); return; }
      if (k === "food") { if (d.food > 94) return set("sit", 1500, "mochi is FULL full"); d.food = clamp(d.food + 22, 0, 100); love(5); prop.src = Izz.emo(pick(["pizza", "birthday-cake", "coffee-cup"])); prop.hidden = false; setTimeout(() => (prop.hidden = true), 1500); set("wash", 1900, "nom nom nom"); sound("boop", 0.35); }
      else if (k === "fun") { if (d.zzz < 14) return set("tired", 1800, "too sleepy to play"); if (d.food < 12) return set("tired", 1800, "too hungry to play"); d.fun = clamp(d.fun + 20, 0, 100); d.zzz = clamp(d.zzz - 9, 0, 100); d.food = clamp(d.food - 6, 0, 100); love(6); set("run", 2600, "ZOOMIES"); sound("meow", 0.4); }
      else if (k === "zzz") { set("sleep", 5000, "honk-uuu..."); d.zzz = clamp(d.zzz + 35, 0, 100); love(3); }
      else { love(d.fun > 15 ? 4 : 1); set("wash", 1100, pick(["purr", "purrrrr", "*headbonk*", "again. AGAIN", "u have been chosen"])); sound("meow", 0.3); Izz.sparkle(cat, 3); } ui(); save();
    }
    const tick = () => { f++; if (mode === "run") { x += dir * 6; if (x > 84 || x < 12) dir *= -1; } if (Date.now() > until && mode !== "sit") { mode = "sit"; say.textContent = d.food < 25 ? "mochi is hungry :(" : d.fun < 25 ? "mochi is bored" : d.zzz < 20 ? "mochi is sleepy" : pick(["mochi is looking at u", "mochi is plotting", "mochi sees a ghost", "mochi is baby"]); } else if (mode === "sit" && f % 26 === 0 && Math.random() < 0.5) set("wash", 1400); const s = S[mode === "run" ? (dir > 0 ? "E" : "W") : mode]; const [a, b] = s[(mode === "sleep" ? f >> 2 : f) % s.length]; cat.style.backgroundPosition = `${-a * 96}px ${-b * 96}px`; cat.style.left = x + "%"; if (f % 80 === 0) { d.food = clamp(d.food - 1, 0, 100); d.fun = clamp(d.fun - 1, 0, 100); ui(); } }; const tm = setInterval(tick, 150); ui(); tick(); return w;
  } });
})();
