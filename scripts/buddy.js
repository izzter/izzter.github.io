/* buddy.js — IzzBuddy (the desktop companion) + the taskbar cat */
(function () {
  "use strict";
  const { el, $, store, pick, sound, wait, clamp, msg } = Izz;
  const JOKES = ["why did the computer go to the doctor? it had a virus. and it was ME. i was the virus.", "knock knock. (honk)", "what's a clown's favourite file type? .gif. it's pronounced honk.", "i told my mirror i was pretty and it said \"404\". rude.", "how many mercy mains does it take to change a lightbulb? i'm already flying towards it. cover me.", "i would tell u a UDP joke but u might not get it :3"];
  const TIPS = ["psst. the address bar in internet explorer actually works", "my nose is clickable. just saying", "u can drop ur own mp3s on the music player. nobody else hears them", "if u leave me alone for a minute i fall asleep", "the recycle bin is full of things i regret. go look", "there's a star on the desktop. it does wishes", "Start > Run > cmd. feel like a hacker for no reason", "don't restore anything ending in .dll. or do. i'm not ur mum", "draw me something in paint?? pls??", "u can drag windows off the edge. they don't mind"];
  const SONG = ["la la la~ i don't know the words~", "*hums something very pink*", "honk honk hoooonk~ (remix)"];
  let box, bub, hideT;
  const b = (Izz.buddy = {});
  function build() {
    box = el("div.buddy", { "aria-live": "polite" }); const img = el("img", { src: "assets/gifs/buddy.gif", width: 128, alt: "tiny Izz waving", draggable: false });
    const body = el("button.b-body", { type: "button", "aria-label": "IzzBuddy" }, img); box.append(body); document.body.append(box); place();
    let moved = false;
    body.addEventListener("pointerdown", (e) => {
      if (e.button) return; moved = false; const r = box.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top, sx = e.clientX, sy = e.clientY; body.setPointerCapture(e.pointerId);
      const mv = (v) => { if (!moved && Math.hypot(v.clientX - sx, v.clientY - sy) < 6) return; moved = true; box.style.left = clamp(v.clientX - dx, 0, innerWidth - 110) + "px"; box.style.top = clamp(v.clientY - dy, 0, innerHeight - 150) + "px"; box.style.right = box.style.bottom = "auto"; flip(); };
      const up = () => { body.removeEventListener("pointermove", mv); body.removeEventListener("pointerup", up); body.removeEventListener("pointercancel", up); if (moved && Math.random() < 0.3) say(pick(["wheeee", "put me DOWN", "ooh. nice view"])); };
      body.addEventListener("pointermove", mv); body.addEventListener("pointerup", up); body.addEventListener("pointercancel", up);
    });
    body.addEventListener("click", () => { if (!moved) bub ? hush() : menu(); });
  }
  function place() { const m = Izz.isMobile(), L = (Izz.state.layout || {}).profile || { x: 200 }; Object.assign(box.style, m ? { left: "6px", right: "auto" } : { left: Math.max(94, L.x - 96) + "px", right: "auto" }, { bottom: "34px", top: "auto" }); flip(); }
  function flip() { if (!box) return; const r = box.getBoundingClientRect(); box.classList.toggle("left", r.left < 190); box.classList.toggle("under", r.top < 150); }
  const hush = () => { clearTimeout(hideT); bub && bub.remove(); bub = null; };
  function say(text, ms) { if (!box || !Izz.settings.buddy) return; hush(); flip(); bub = el("div.b-say", el("p", text)); box.append(bub); hideT = setTimeout(hush, ms || 2600 + text.length * 55); }
  function menu() {
    hush(); flip(); const o = (t, f) => el("button", { type: "button", onclick: (e) => { e.stopPropagation(); f(); } }, t); sound("boop", 0.3);
    bub = el("div.b-say", el("p", pick(["what do u want to do? :3", "hi!! need something?", "it looks like ur trying to hang out with me"])), el("div.b-opts", o("tell me a joke", () => say(pick(JOKES))), o("give me a hint", () => say(pick(TIPS))), o("sing!", () => { sound("message"); say(pick(SONG)); Izz.sparkle(box, 8); }), o("go away", leave))); box.append(bub);
  }
  async function leave() { say("fine. i'll be in control panel if u miss me </3", 2200); await wait(2000); box.classList.add("bye"); await wait(500); Izz.set("buddy", false); }
  Izz.buddySay = say; Izz.buddyPlace = () => box && place();
  Izz.on("settings", (s) => { if (s.buddy && !box && Izz.state.ready) { build(); } else if (!s.buddy && box) { hush(); box.remove(); box = null; } });

  /* bonzibuddy.exe */
  Izz.bonzi = async function () {
    const first = Izz.secret("bonzi"); if (!Izz.settings.buddy) Izz.set("buddy", true);
    say("oh my god. u actually ran it. ok. i'm ur bonzibuddy now. forever.", 4200); await wait(1500); if (Izz.settings.calm) return;
    const clones = Array.from({ length: 7 }, (_, i) => { const c = el("img.b-clone", { src: "assets/gifs/buddy.gif", width: 90 + Math.random() * 60, alt: "", style: { left: 4 + Math.random() * 82 + "vw", top: 6 + Math.random() * 62 + "vh" } }); setTimeout(() => { document.body.append(c); sound("boop", 0.3); }, i * 240); c.addEventListener("click", () => { Izz.sparkle(c, 8); sound("honk", 0.4); c.remove(); }); return c; });
    await wait(7000); clones.forEach((c, i) => setTimeout(() => { c.classList.add("bye"); setTimeout(() => c.remove(), 500); }, i * 120)); if (first) say("ok the others had to go home. i'm staying tho");
  };

  /* ---------- the cat (oneko!) ---------- */
  const CAT = { idle: [[3, 3]], alert: [[7, 3]], wash: [[5, 0], [6, 0], [7, 0]], sleep: [[2, 0], [2, 1]], E: [[3, 0], [3, 1]], W: [[4, 2], [4, 3]], tired: [[3, 2]] };
  let cat;
  async function stroll() {
    if (cat || document.hidden || Izz.settings.calm) return; const dir = Math.random() < 0.5 ? 1 : -1; let x = dir > 0 ? -34 : innerWidth + 2, f = 0, gone = false, pet = false;
    cat = el("button.cat", { type: "button", "aria-label": "a small cat", onclick: async () => { if (pet) return; pet = true; Izz.secret("cat"); sound("meow", 0.5); Izz.sparkle(cat, 8); show("alert"); await wait(700); for (let i = 0; i < 9 && cat; i++) { f++; show("wash"); await wait(220); } pet = false; } });
    const show = (s) => { const [a, b_] = CAT[s][f % CAT[s].length]; cat && (cat.style.backgroundPosition = `${-a * 32}px ${-b_ * 32}px`); };
    document.body.append(cat); let nap = Math.random() < 0.5 ? innerWidth * (0.25 + Math.random() * 0.5) : null;
    while (!gone && cat) {
      if (!pet) {
        f++; x += dir * 9; cat.style.left = x + "px"; show(dir > 0 ? "E" : "W");
        if (nap != null && Math.abs(x - nap) < 9) { nap = null; show("tired"); await wait(500); for (let i = 0; i < 12 && !pet; i++) { f = i >> 1; show("sleep"); await wait(330); } }
        gone = dir > 0 ? x > innerWidth + 10 : x < -44;
      }
      await wait(110);
    }
    cat && cat.remove(); cat = null;
  }
  Izz.cat = stroll; setTimeout(stroll, 22000); setInterval(() => Math.random() < 0.6 && stroll(), 48000);

  addEventListener("resize", () => box && place());
  setTimeout(async () => {
    Izz.state.ready = true; if (!Izz.settings.buddy) return; build(); const seen = store.get("met", 0); store.set("met", seen + 1); await wait(900);
    say(seen ? pick(["u came back!!!", "welcome home :3", "oh thank god. i was so bored", "hehe it's u again"]) : "haiii!! i'm ur bonzibuddy now. click me if u get lost, or if u just want to :3", 7000);
  }, Izz.isMobile() ? 1800 : 3600);
})();
