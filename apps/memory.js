/* memory.js — match the izzes */
(function () {
  "use strict";
  const { el, store, sound, wait, msg, pick } = Izz; const PICS = ["hair-up", "wet-hair", "peace-sign", "pom-poms", "big-bow", "cinna-phone", "strawberry-dreams", "honk"];
  Izz.app("memory", { open() {
    let up = [], moves, found, lock; const grid = el("div.mem-g"), info = el("span", ""), best = el("span", "");
    const w = Izz.win({ id: "memory", title: "Memory Match", icon: "internet-hearts", w: 372, h: "auto", small: true, resizable: false, maximizable: false, content: el("div", el("div.mem", grid), el("div.status", info, best, el("button.lk", { type: "button", onclick: fresh }, "new game"))) }); if (w.reused) return w;
    const draw = () => { info.textContent = `moves: ${moves}   pairs: ${found}/8`; const b = store.get("scores", {}).memory; best.textContent = "best: " + (b || "-"); };
    function fresh() { up = []; moves = found = 0; lock = false; const d = [...PICS, ...PICS]; for (let i = d.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [d[i], d[j]] = [d[j], d[i]]; } grid.replaceChildren(...d.map((p, i) => { const c = el("button.mem-c", { type: "button", "aria-label": "card " + (i + 1), onclick: () => flip(c) }, el("span.mem-i", el("span.mem-b"), el("img", { src: `assets/images/thumbs/${p}.jpg`, alt: "", draggable: false }))); c.p = p; return c; })); draw(); }
    async function flip(c) { if (lock || c.classList.contains("up")) return; c.classList.add("up"); sound("click", 0.3); up.push(c); if (up.length < 2) return; moves++; lock = true; const [a, b] = up; up = []; if (a.p === b.p) { found++; await wait(260); a.classList.add("ok"); b.classList.add("ok"); sound("boop", 0.4); Izz.sparkle(b, 5); if (a.p === "honk") sound("honk", 0.5); } else { await wait(760); a.classList.remove("up"); b.classList.remove("up"); } lock = false; draw(); if (found === 8) { const s = store.get("scores", {}), rec = !s.memory || moves < s.memory; if (rec) { s.memory = moves; store.set("scores", s); } draw(); sound("tada"); msg({ title: "Izz says...", text: `u matched all the izzes in ${moves} moves!!\n${rec ? "new high score omg" : pick(["ur brain is huge", "that's too many izzes honestly"])}`, buttons: ["again!", "ok"], sound: false }).then((b) => b === 0 && !w.closed && fresh()); } }
    fresh(); return w;
  } });
})();
