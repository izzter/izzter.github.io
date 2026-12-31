/* ============================================================
   SECRETS: all the Easter eggs.
   !! SPOILERS BELOW !! (you made the site though, so go ahead)

   Each secret: id: [name, picture, hint]
   Feel free to rewrite the names and hints.
   ============================================================ */

const SECRETS = {
  pets:    ["certified petter",   ART.mascot,   "Someone on the deck would like some attention. A lot of it."],
  paws:    ["paws at you",        ART.paw,      "Poke the DJ. Keep poking."],
  scratch: ["wicka wicka",        ART.roll,     "The record isn't just for looking at."],
  wish:    ["star catcher",       ART.star,     "Hang around the top of the page and watch the sky."],
  crumbs:  ["clean plate",        ART.crumbBit, "Someone ate a cinnamon roll in here. Five crumbs are scattered around the page."],
  sleepy:  ["let sleeping cats lie", ART.mascot, "What happens on the deck when you do nothing at all?"],
  rave:    ["lights lights lights", ART.record, "Somebody can't leave the light switch alone."],
  guest:   ["guest dj",           ART.record,   "The deck has an eject button. Bring your own tune."],
  score:   ["bun runner",         ART.rider,    "Get " + SITE.game.secretScore + " points in Bun run."],
  konami:  ["old school",         ART.heart,    "Up, up, down, down... you know the rest. The toy's buttons count."],
  meow:    ["cat behaviour",      ART.paw,      "What would a snow leopard hat say? Type it anywhere."],
  roll:    ["do a barrel...",     ART.roll,     "Type the kind of bun this whole website is about. Eight letters."],
  counter: ["number go up",       ART.star,     "The numbers at the very bottom look a bit loose."],
};

let found = store.get("found", []).filter((id) => SECRETS[id]);

function drawBook() {
  $("found").textContent = found.length;
  $("book").innerHTML = Object.entries(SECRETS).map(([id, [name, art]]) => {
    const got = found.includes(id);
    return `<button type="button" data-id="${id}" class="${got ? "got" : ""}">${art}${got ? esc(name) : "???"}</button>`;
  }).join("");
}
$("book").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) toast(found.includes(b.dataset.id) ? "You found this one!" : "Hint: " + SECRETS[b.dataset.id][2]);
};

function unlock(id) {
  if (found.includes(id)) return;
  found.push(id); store.set("found", found); drawBook();
  toast(`Secret found: ${SECRETS[id][0]}! (${found.length}/13)`, SECRETS[id][1], true);
  if (found.length === 13) setTimeout(() => {
    rain([ART.roll, ART.heart, ART.star, ART.paw], 70);
    openBig(`<img src="${esc(PET.awake || "pics/icon.svg")}" width="260" alt="">`, "You found all 13! You're officially the best visitor.");
  }, 1500);
}
drawBook();

// ---------- effects ----------
function rain(arts, n = 40) {
  if (calm) n = 0;
  for (let i = 0; i < n; i++) {
    const d = document.createElement("div"), z = 34 + Math.random() * 50, x = Math.random() * 100;
    d.innerHTML = arts[i % arts.length];
    d.style.cssText = `left:${x}vw;top:-100px;width:${z}px;height:${z}px`;
    $("fx").append(d);
    d.animate([{ transform: "none" }, { transform: `translate(${Math.random() * 160 - 80}px,115vh) rotate(${Math.random() * 720 - 360}deg)` }],
      { duration: 2200 + Math.random() * 2200, delay: Math.random() * 1400, easing: "ease-in", fill: "backwards" }).onfinish = () => d.remove();
  }
}

function pawWalk() {
  unlock("meow");
  if (calm) return;
  for (let i = 0; i < 18; i++) {
    const d = document.createElement("div");
    d.innerHTML = ART.paw;
    d.style.cssText = `left:${i * 6}vw;top:${62 - i * 2.500 + (i % 2) * 9}vh;width:54px;height:54px;rotate:66deg;opacity:0`;
    $("fx").append(d);
    d.animate([{ opacity: 0, scale: 1.500 }, { opacity: 1, scale: 1, offset: .1 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 2400, delay: i * 130 }).onfinish = () => d.remove();
  }
}

function barrelRoll() {
  unlock("roll");
  rain([ART.roll]);
  if (!calm) document.querySelector("main").animate([{ transform: "none" }, { transform: "rotate(360deg)" }], { duration: 1500, easing: "ease-in-out" });
  // spin around the middle of what's on screen, not the middle of the whole page
  document.querySelector("main").style.transformOrigin = `50% ${scrollY + innerHeight / 2}px`;
}

// ---------- pet the mascot / the mascot falls asleep ----------
let pets = 0, idle;
const rest = () => {
  clearTimeout(idle);
  idle = setTimeout(() => $("pet").classList.add("sleep"), 30000);
};
["pointermove", "keydown", "scroll", "touchstart"].forEach((ev) => addEventListener(ev, rest, { passive: true }));
rest();
$("pet").onclick = () => {
  const c = $("pet");
  if (c.classList.contains("sleep")) { c.classList.remove("sleep"); toast(`You woke up ${PET.name}. You are forgiven.`); unlock("sleepy"); }
  if (++pets % 10 === 0) { unlock("pets"); c.classList.remove("flip"); void c.offsetWidth; c.classList.add("flip"); setTimeout(() => c.classList.remove("flip"), 800); }
  if (calm) return;
  const h = document.createElement("div"), r = c.getBoundingClientRect();
  h.innerHTML = ART.heart;
  h.style.cssText = `left:${r.left + Math.random() * r.width}px;top:${r.top}px;width:28px;height:28px`;
  $("fx").append(h);
  h.animate([{ opacity: 1 }, { opacity: 0, transform: "translateY(-90px)" }], 900).onfinish = () => h.remove();
};

// ---------- poke Izz 5 times ----------
let pokes = 0;
$("me").onclick = () => {
  if (++pokes < 5) return;
  pokes = 0; unlock("paws");
  openBig(`<video src="pics/paws-at-you.mp4" autoplay loop muted playsinline></video>`, "paws at you");
};

// ---------- shooting star ----------
if (!calm) setInterval(() => {
  if (document.hidden) return;
  $("wish").classList.remove("fly"); void $("wish").offsetWidth; $("wish").classList.add("fly");
}, 16000);
$("wish").onpointerdown = () => { $("wish").classList.remove("fly"); rain([ART.star], 24); unlock("wish"); };

// ---------- five hidden crumbs: [section, distance from left, distance from top] ----------
let bits = new Set(store.get("bits", []));
[["top", "47%", "84px"], ["about", "94%", "24px"], ["links", "46%", "56px"], ["game", "88%", "72px"], ["secrets", "71%", "calc(100% - 52px)"]].forEach(([sec, x, y], i) => {
  if (bits.has(i)) return;
  const b = document.createElement("button");
  b.className = "bit"; b.type = "button"; b.setAttribute("aria-label", "A crumb");
  b.style.left = `min(${x}, 100% - 46px)`; b.style.top = y;
  b.innerHTML = ART.crumbBit;
  b.onclick = () => {
    b.remove(); bits.add(i); store.set("bits", [...bits]);
    if (bits.size === 5) unlock("crumbs"); else toast(`Crumb found! ${5 - bits.size} to go.`, ART.crumbBit);
  };
  $(sec).append(b);
});

// ---------- LED switch: flip it 6 times fast for rave mode ----------
const RAVE = [["#1c0540", "#ff3fa8"], ["#062a5c", "#25c4e8"], ["#40063c", "#ff8a3d"], ["#0a3a3a", "#3fe0a0"], ["#1c0540", "#b21bd6"]];
let flips = [], raving = 0;
function startRave() {          // slow colour fades on purpose, no strobing
  let i = 0;
  const step = () => { const [a, b] = RAVE[i++ % RAVE.length], s = document.body.style; s.setProperty("--sky1", a); s.setProperty("--sky2", b); s.setProperty("--pink", b); };
  step(); raving = setInterval(step, 1600);
}
function stopRave() { clearInterval(raving); ["--sky1", "--sky2", "--pink"].forEach((v) => document.body.style.removeProperty(v)); }
$("led").onclick = () => {
  setLED(!document.body.classList.contains("led"));
  stopRave();
  const now = Date.now();
  flips = [...flips.filter((t) => now - t < 4000), now];
  if (flips.length >= 6) { flips = []; setLED(true); startRave(); unlock("rave"); }
};

// ---------- visit counter ----------
let bumps = 0;
$("counter").onclick = () => {
  if (++bumps < 7) { $("counter").textContent = String(visits + bumps * 1111).padStart(7, "0"); return; }
  $("counter").textContent = "0001337"; unlock("counter");
};

// ---------- secret words + the old cheat code ----------
const WORDS = { meow: pawWalk, nya: pawWalk, cinnamon: barrelRoll };
const CODE = "ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a";
let typed = "", combo = [], cheat = false;     // cheat = extra hearts in the game
function pressed(key) {
  combo = [...combo, key.length === 1 ? key.toLowerCase() : key].slice(-10);
  if (combo.join(" ") === CODE) { cheat = true; rain([ART.heart]); unlock("konami"); toast("Cheat on: 9 hearts in Bun run."); }
}
addEventListener("keydown", (e) => {
  if (e.target.matches?.("input:not([type=range])") || e.ctrlKey || e.metaKey) return;
  pressed(e.key);
  if (e.key.length !== 1) return;
  typed = (typed + e.key.toLowerCase()).slice(-12);
  for (const w in WORDS) if (typed.endsWith(w)) { typed = ""; WORDS[w](); }
});
$("wordForm").onsubmit = (e) => {
  e.preventDefault();
  const f = WORDS[$("word").value.trim().toLowerCase()];
  f ? f() : toast("Hmm, that's not it.", ART.star);
  $("word").value = "";
};

$("reset").onclick = () => { found = []; store.set("found", []); store.set("bits", []); drawBook(); toast("Secrets forgotten. Refresh to hide the crumbs again."); };

// ---------- for the nosy people who open the console ----------
console.log("%c hi nosy! ", "font:900 28px sans-serif;background:#ff8fc1;color:#26406e;border-radius:12px", "\nNice inspecting. I respect it. Try typing: treat()");
window.treat = () => { rain([ART.roll, ART.paw]); return "nom"; };
