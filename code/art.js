/* ============================================================
   ART: all the drawings (the cinnamon roll, clouds, stars...)
   Your mascot is NOT in here, it's set in EDIT-ME.js.
   Everything here is an SVG drawn in code. Safe to ignore!
   ============================================================ */

// A spiral line, used for every cinnamon swirl on the site.
function spiral(cx, cy, r0, r1, turns) {
  let d = "";
  for (let i = 0; i <= turns * 60; i++) {
    const a = i / 60 * Math.PI * 2, r = r0 + (r1 - r0) * i / (turns * 60);
    d += (i ? "L" : "M") + (cx + Math.cos(a) * r).toFixed(1) + " " + (cy + Math.sin(a) * r).toFixed(1);
  }
  return d;
}

const svg = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;

const ART = {};

// ---- The cinnamon roll "record" that spins on the deck ----
ART.roll = svg(200, 200, `
  <defs><radialGradient id="rd" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffdf9f"/><stop offset=".6" stop-color="#eeb068"/><stop offset="1" stop-color="#c97a38"/></radialGradient></defs>
  <circle cx="100" cy="100" r="97" fill="#b5662b"/><circle cx="100" cy="99" r="93" fill="url(#rd)"/>
  <path d="${spiral(100, 100, 12, 90, 3.600)}" fill="none" stroke="#7d3b17" stroke-width="10" stroke-linecap="round"/>
  <path d="${spiral(99, 98, 12, 90, 3.600)}" fill="none" stroke="#a8562a" stroke-width="4" stroke-linecap="round"/>
  <path d="M100 48c16-3 24 7 37 9 15 3 17 17 15 27-2 9 8 15 3 28-4 11-16 9-20 20-5 13-19 9-29 14-11 5-20 0-26-9-6-8-20-5-25-18-4-11 5-17 2-28-4-13 6-24 18-26 11-2 13-15 25-17z" fill="#fff" opacity=".93"/>
  <path d="M74 73c-9 5-12 13-9 22M128 131c8-3 11-8 11-15" fill="none" stroke="#f3dccb" stroke-width="5" stroke-linecap="round"/>
  <g stroke-width="5" stroke-linecap="round"><path d="M88 66l8 3M130 95l7-5" stroke="#ff7ab5"/><path d="M116 70l5 6M80 118l7 3" stroke="#5eb8f5"/><path d="M68 100l2 7M112 136l7-2" stroke="#ffc83d"/></g>
  <circle cx="100" cy="100" r="17" fill="#ff7ab5"/><circle cx="100" cy="100" r="17" fill="none" stroke="#fff" stroke-width="3"/><circle cx="100" cy="100" r="4" fill="#4a2413"/>`);

// ---- Your mascot! Uses the pictures from EDIT-ME.js, or a blank slot if there isn't one yet ----
const PET = { name: "the mascot", awake: "", asleep: "", game: "", icon: "" };
if (typeof SITE !== "undefined") for (const k in PET) PET[k] = SITE.mascot?.[k] || PET[k];
{
  const q = (f) => f.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const img = (f, more) => `<image href="${q(f)}" width="200" height="200" preserveAspectRatio="xMidYMax meet" ${more}/>`;
  ART.mascot = svg(200, 200, PET.awake
    ? img(PET.awake, PET.asleep ? 'class="open"' : "") + (PET.asleep ? img(PET.asleep, 'class="shut" visibility="hidden"') : "")
    : `<rect x="8" y="8" width="184" height="184" rx="38" fill="#fff" fill-opacity=".8" stroke="#26406e" stroke-width="6" stroke-dasharray="16 12"/><g font-family="Puffy, sans-serif" font-size="30" fill="#26406e" text-anchor="middle"><text x="100" y="94">mascot</text><text x="100" y="130">goes here</text></g>`);
}

// ---- Mini Izz riding a cloud (the player in the game, unless your mascot has a game picture) ----
ART.rider = svg(200, 250, `
  <path d="M38 236a32 32 0 0 1-4-62 44 44 0 0 1 62-22 50 50 0 0 1 72 24 30 30 0 0 1-2 60z" fill="#a9d8f7"/><path d="M38 228a25 25 0 0 1 0-49 40 40 0 0 1 58-19 45 45 0 0 1 66 23 24 24 0 0 1 2 45z" fill="#fff"/>
  <path d="M56 158c0-34 14-48 44-48s44 14 44 48c-14 9-74 9-88 0z" fill="#e6dccb"/><path d="M100 112v50" stroke="#b9ab95" stroke-width="3"/><path d="M84 112q16 16 32 0l-3 22h-26z" fill="#fff"/>
  <path d="M60 134q-14 10-8 24M140 134q14 10 8 24" stroke="#d3c6b1" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="55" cy="160" r="8" fill="#f8d5c2"/><circle cx="145" cy="160" r="8" fill="#f8d5c2"/>
  <path d="M42 84v52M158 84v52" stroke="#2c2632" stroke-width="16" stroke-linecap="round"/>
  <circle cx="56" cy="22" r="17" fill="#d9d9de"/><circle cx="57" cy="24" r="9" fill="#2c2632"/><circle cx="144" cy="22" r="17" fill="#d9d9de"/><circle cx="143" cy="24" r="9" fill="#2c2632"/>
  <path d="M34 78C28 32 62 8 100 8s72 24 66 70c-1 20-131 20-132 0z" fill="#f1f1f4"/>
  <g fill="#8b8b96"><ellipse cx="78" cy="24" rx="7" ry="4"/><ellipse cx="104" cy="18" rx="6" ry="4"/><ellipse cx="126" cy="29" rx="7" ry="4"/><ellipse cx="50" cy="50" rx="4" ry="7"/><ellipse cx="152" cy="54" rx="4" ry="7"/></g>
  <ellipse cx="100" cy="76" rx="50" ry="42" fill="#fbdccb"/>
  <path d="M48 78c-4-32 18-46 52-46s56 14 52 46c-5-8-9-14-14-18-3 6-8 9-14 10 1-5 1-8-1-12-7 9-17 13-29 13 3-4 4-7 4-11-9 9-20 13-31 13l3-10c-9 3-15 8-22 15z" fill="#4c3024"/>
  <g fill="#fff" fill-opacity=".35" stroke="#1d1720" stroke-width="5"><rect x="58" y="70" width="36" height="29" rx="11"/><rect x="106" y="70" width="36" height="29" rx="11"/></g><path d="M94 80q6-5 12 0" stroke="#1d1720" stroke-width="5" fill="none"/>
  <ellipse cx="77" cy="85" rx="5" ry="7" fill="#3b2a4a"/><ellipse cx="123" cy="85" rx="5" ry="7" fill="#3b2a4a"/><circle cx="79" cy="82" r="2" fill="#fff"/><circle cx="125" cy="82" r="2" fill="#fff"/>
  <ellipse cx="66" cy="103" rx="8" ry="4" fill="#ff9fb4" opacity=".8"/><ellipse cx="134" cy="103" rx="8" ry="4" fill="#ff9fb4" opacity=".8"/><path d="M94 106q6 5 12 0" stroke="#b8505f" stroke-width="4" fill="none" stroke-linecap="round"/>`);

// ---- Other game bits ----
ART.record = svg(100, 100, `<circle cx="50" cy="50" r="47" fill="#ff5fa8"/><circle cx="50" cy="50" r="43" fill="#ff9fcb"/><g fill="none" stroke="#ff5fa8" stroke-width="2"><circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="29"/></g><path d="M50 50 22 18a43 43 0 0 1 20-10zM50 50l28 32a43 43 0 0 1-20 10z" fill="#fff" opacity=".55"/><circle cx="50" cy="50" r="17" fill="#ffe27a"/><circle cx="50" cy="50" r="4" fill="#4a2413"/>`);
ART.storm = svg(140, 120, `<path d="M62 78 48 104h14l-7 15 27-23H67l9-18z" fill="#ffd23d" stroke="#8a5a00" stroke-width="3" stroke-linejoin="round"/><path d="M34 86a25 25 0 0 1-3-50 37 37 0 0 1 68-8 27 27 0 0 1 10 53q-5 5-14 5z" fill="#574a78"/><path d="M36 78a19 19 0 0 1-1-37 32 32 0 0 1 59-7c-17 2-23 12-24 22-13-2-27 7-34 22z" fill="#7d6fa6"/><path d="M46 46l15 7M96 46l-15 7" stroke="#241a3d" stroke-width="5" stroke-linecap="round"/><circle cx="56" cy="60" r="4.500" fill="#241a3d"/><circle cx="86" cy="60" r="4.500" fill="#241a3d"/><path d="M63 74q8-7 16 0" fill="none" stroke="#241a3d" stroke-width="4" stroke-linecap="round"/>`);
ART.heart = svg(100, 92, `<path d="M50 88C10 60 4 40 4 28 4 12 16 4 28 4c10 0 18 5 22 13C54 9 62 4 72 4c12 0 24 8 24 24 0 12-6 32-46 60z" fill="#ff5f9e" stroke="#fff" stroke-width="6"/><path d="M20 32c0-8 5-13 11-14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`);
ART.star = svg(100, 100, `<defs><linearGradient id="ch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#cfe6ff"/><stop offset=".55" stop-color="#ffb9dc"/><stop offset="1" stop-color="#fff6cf"/></linearGradient></defs><path d="M50 3c4 30 13 41 47 47-34 6-43 17-47 47-4-30-13-41-47-47C37 44 46 33 50 3z" fill="url(#ch)" stroke="#fff" stroke-width="3"/>`);
ART.paw = svg(100, 100, `<g fill="#ff7ab5"><ellipse cx="50" cy="66" rx="25" ry="21"/><ellipse cx="17" cy="45" rx="10" ry="13"/><ellipse cx="38" cy="25" rx="10" ry="14"/><ellipse cx="63" cy="25" rx="10" ry="14"/><ellipse cx="84" cy="45" rx="10" ry="13"/></g>`);
ART.crumbBit = svg(60, 50, `<path d="M10 30c-6-12 6-24 18-20 10-10 26 0 22 12 8 10-4 22-14 18-8 8-24 4-26-10z" fill="#dd9148" stroke="#8f481f" stroke-width="4"/><circle cx="25" cy="24" r="3" fill="#8f481f"/><circle cx="39" cy="28" r="3" fill="#8f481f"/>`);

// ---- Fluffy sky behind the DJ booth ----
const cloud = (x, y, s, a, b, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M20 100a42 42 0 0 1 14-80A66 66 0 0 1 156 4a52 52 0 0 1 92 30 36 36 0 0 1 6 66z" fill="${b}"/><path d="M22 88a34 34 0 0 1 18-60A60 60 0 0 1 150 14a46 46 0 0 1 84 26c-26-6-44 4-52 20-20-14-48-10-60 8-24-14-74-8-100 20z" fill="${a}"/>${c ? `<ellipse cx="92" cy="8" rx="26" ry="8" fill="${c}" transform="rotate(-24 92 8)"/>` : ""}</g>`;
ART.sky = `<svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <g class="far" opacity=".6">${cloud(40, 170, .9, "var(--c1)", "var(--c2)")}${cloud(620, 60, .7, "var(--c1)", "var(--c2)")}${cloud(1190, 130, 1, "var(--c1)", "var(--c2)")}</g>
  <g fill="none" stroke-width="16" opacity=".55" class="bow"><path d="M640 800a430 430 0 0 1 860 0" stroke="#ff9fcb"/><path d="M656 800a414 414 0 0 1 828 0" stroke="#fff0a8"/><path d="M672 800a398 398 0 0 1 796 0" stroke="#a9f0e4"/><path d="M688 800a382 382 0 0 1 764 0" stroke="#c9b8ff"/></g>
  <g class="mid">${cloud(-90, 330, 1.700, "var(--c1)", "var(--c2)", "#fff")}${cloud(1080, 330, 1.900, "var(--c1)", "var(--c2)", "#fff")}</g>
  <g class="near">${cloud(-160, 500, 2.900, "var(--c1)", "var(--c3)", "#fff")}${cloud(390, 560, 2.600, "var(--c1)", "var(--c3)", "#fff")}${cloud(900, 490, 3, "var(--c1)", "var(--c3)", "#fff")}<rect y="765" width="1440" height="40" fill="var(--c3)"/></g>
  <g class="tw">${[[90,90,.5],[560,210,.35],[700,150,.55],[1330,70,.6],[1120,60,.3],[330,60,.3],[820,330,.3]].map(([x,y,s]) => `<g transform="translate(${x} ${y}) scale(${s})">${ART.star.replace(/<\/?svg[^>]*>/g, "").replace(/id="ch"/, "").replace("url(#ch)", "#fff")}</g>`).join("")}</g></svg>`;
