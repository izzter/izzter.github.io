/* ============================================================
   SITE: takes everything from EDIT-ME.js and puts it on the page.
   You shouldn't need to change this file.
   ============================================================ */

const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;   // visitor asked for less movement
const CANDY = ["#ffb3d3", "#9fdcff", "#ffe08a", "#c9b8ff", "#a9f0dc", "#ffc59e"];

// Makes text safe to put on the page
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");

// Remembers things in the visitor's own browser (high score, secrets found...)
const store = {
  get(k, or) { try { const v = JSON.parse(localStorage.getItem("izz-" + k)); return v ?? or; } catch { return or; } },
  set(k, v) { try { localStorage.setItem("izz-" + k, JSON.stringify(v)); } catch {} },
};

// Little pop-up message
function toast(text, art, big) {
  const p = document.createElement("p");
  if (art) p.innerHTML = art;
  if (big) p.className = "big";
  p.append(text);
  $("toasts").append(p);
  while ($("toasts").children.length > 3) $("toasts").firstChild.remove();
  setTimeout(() => p.remove(), 4500);
}

// If EDIT-ME.js has a typo, say so instead of showing a broken page
if (typeof SITE === "undefined") {
  const p = document.createElement("p");
  p.className = "oops";
  p.textContent = "Oops! There's a typo in EDIT-ME.js. It's usually a missing comma or quote mark near your last change.";
  document.body.prepend(p);
  throw new Error("EDIT-ME.js has a typo in it. The red error above this one tells you which line.");
}

// ---------- basics ----------
document.title = SITE.tabTitle;
$("tagline").textContent = SITE.tagline;
$("intro").textContent = SITE.intro;
$("sky").innerHTML = ART.sky;
$("wish").innerHTML = ART.star;
$("disc").innerHTML = ART.roll;
$("pet").innerHTML = ART.mascot;
$("pet").setAttribute("aria-label", "Pet " + PET.name);
if (PET.icon) document.querySelector("link[rel=icon]").href = PET.icon;
for (const f of [PET.awake, PET.asleep, PET.game, PET.icon]) if (f) { const i = new Image(); i.onerror = () => console.warn(`Can't find your mascot picture "${f}". Check the spelling and CAPITALS.`); i.src = f; }

// ---------- puffy logo (dots on any "i" become stars) ----------
function drawLogo() {
  const name = SITE.name, flat = esc(name.replace(/i/g, "ı"));
  const t = (extra) => `<text x="24" y="196" font-family="Puffy, sans-serif" font-size="210" ${extra}>${flat}</text>`;
  $("logo").innerHTML = `<svg viewBox="0 0 500 250" role="img" aria-label="${esc(name)}">
    <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd3e6"/><stop offset=".5" stop-color="#ff8fc1"/><stop offset="1" stop-color="#ff5fa8"/></linearGradient>
    <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient><clipPath id="lc">${t("")}</clipPath></defs>
    <g stroke-linejoin="round" paint-order="stroke">${t('fill="#26406e" stroke="#26406e" stroke-width="46" transform="translate(0 12)"')}${t('fill="#26406e" stroke="#26406e" stroke-width="46"')}${t('fill="#fff" stroke="#fff" stroke-width="30"')}${t('fill="url(#lg)" stroke="#e2558f" stroke-width="5"')}</g>
    <g clip-path="url(#lc)"><path d="M0 40H900V128C700 96 200 160 0 116z" fill="url(#gl)" opacity=".75"/></g><g id="dots"></g></svg>`;
  const s = $("logo").firstChild, text = s.querySelector("g text"), w = text.getComputedTextLength();
  s.setAttribute("viewBox", `0 0 ${Math.max(300, w + 52)} 250`);
  [...name].forEach((c, i) => {
    if (c !== "i") return;
    const b = text.getExtentOfChar(i), x = b.x + b.width / 2;
    $("dots").innerHTML += `<path transform="translate(${x - 36} 2) rotate(-10 36 36)" d="M36 5l9 19 21 3-15 15 4 21-19-10-19 10 4-21L6 27l21-3z" fill="#ffd97a" stroke="#fff" stroke-width="22" stroke-linejoin="round" paint-order="stroke" style="outline:0"/>`;
  });
  s.querySelectorAll("#dots path").forEach((p) => { const o = p.cloneNode(); o.setAttribute("stroke", "#26406e"); o.setAttribute("stroke-width", 36); $("dots").prepend(o); });
}
drawLogo();
document.fonts?.load("210px Puffy", "ız").then(drawLogo).catch(() => {});

// ---------- scrolling strip ----------
{
  const line = SITE.ticker.map((t) => `<span>${esc(t)}${ART.star}</span>`).join("");
  $("ticker").firstElementChild.innerHTML = line.repeat(6);
}

// ---------- about me ----------
$("aboutPic").src = SITE.about.photo;
$("aboutCap").textContent = SITE.about.photoCaption;
$("aboutHead").textContent = SITE.about.heading;
$("aboutText").innerHTML = SITE.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
$("facts").innerHTML = SITE.about.facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("");
$("loves").innerHTML = SITE.about.loves.map((l) => `<li>${esc(l)}</li>`).join("");

// The windows can be dragged around by their title bars (mouse only)
document.querySelectorAll(".win").forEach((w) => {
  let x = 0, y = 0;
  w.firstElementChild.onpointerdown = (e) => {
    if (e.pointerType !== "mouse") return;
    const sx = e.clientX - x, sy = e.clientY - y, bar = e.currentTarget;
    bar.setPointerCapture(e.pointerId); w.style.zIndex = 5; w.style.position = "relative";
    bar.onpointermove = (m) => { x = m.clientX - sx; y = m.clientY - sy; w.style.translate = `${x}px ${y}px`; };
    bar.onpointerup = bar.onpointercancel = () => { bar.onpointermove = null; };
  };
});

// ---------- links ----------
SITE.links.forEach((l, i) => {
  const ready = !!l.url, el = document.createElement(ready ? "a" : "button");
  if (ready) { el.href = l.url; if (!/^mailto:/.test(l.url)) { el.target = "_blank"; el.rel = "noopener me"; } }
  else { el.type = "button"; el.onclick = () => toast(l.name + " link is coming soon!", ART.star); }
  el.style.setProperty("--t", CANDY[i % CANDY.length]);
  el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${LINK_ICONS[l.icon] || LINK_ICONS.star}"/></svg><span><b>${esc(l.name)}</b><small>${ready ? esc(l.note) : "coming soon"}</small></span>`;
  $("linkList").append(el);
});

// ---------- pics ----------
const openBig = (html, caption) => {
  const d = $("big");
  d.querySelector("img,video").outerHTML = html;
  d.querySelector("p").textContent = caption || "";
  d.showModal();
};
$("big").onclick = (e) => { if (e.target === $("big") || e.target.tagName === "BUTTON") $("big").close(); };
SITE.pics.forEach((p, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.style.setProperty("--t", CANDY[i % CANDY.length]);
  b.innerHTML = `<img src="${esc(p.file)}" alt="${esc("izz: " + p.caption)}"><span>${esc(p.caption)}</span>${[ART.star, ART.heart, ART.paw][i % 3]}`;
  b.onclick = () => openBig(`<img src="${esc(p.file)}" alt="${esc("izz: " + p.caption)}">`, p.caption);
  $("strip").append(b);
});
$("picL").onclick = () => $("strip").scrollBy({ left: -340, behavior: calm ? "auto" : "smooth" });
$("picR").onclick = () => $("strip").scrollBy({ left: 340, behavior: calm ? "auto" : "smooth" });

// ---------- footer ----------
$("footText").textContent = SITE.footer.text;
$("badges").innerHTML = SITE.footer.badges.map((b, i) => `<span style="--t:${CANDY[i % CANDY.length]}">${esc(b)}</span>`).join("");
const visits = store.get("visits", 0) + 1;       // counts THIS visitor's visits, not everyone's
store.set("visits", visits);
$("counter").textContent = String(visits).padStart(7, "0");
$("counter").title = "times you've visited";

// ---------- LED switch ----------
function setLED(on) {
  document.body.classList.toggle("led", on);
  $("led").setAttribute("aria-pressed", on);
  store.set("led", on);
}
setLED(store.get("led", false));

// ---------- tab title gets lonely ----------
document.addEventListener("visibilitychange", () => { document.title = document.hidden ? "come back :(" : SITE.tabTitle; });

// ---------- sparkle trail ----------
if (!calm && matchMedia("(pointer: fine)").matches) {
  let last = 0;
  addEventListener("pointermove", (e) => {
    if (e.timeStamp - last < 55) return;
    last = e.timeStamp;
    const s = document.createElement("div"), z = 10 + Math.random() * 14;
    s.innerHTML = ART.star;
    s.style.cssText = `left:${e.clientX + 6}px;top:${e.clientY + 8}px;width:${z}px;height:${z}px`;
    $("fx").append(s);
    s.animate([{ opacity: 1 }, { opacity: 0, transform: `translate(${Math.random() * 30 - 15}px,40px) rotate(120deg) scale(.3)` }], 700).onfinish = () => s.remove();
  });
}
