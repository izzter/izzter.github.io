/* landing.js — the front door */
(function () {
  "use strict";
  const C = window.CONFIG, $ = (s, r = document) => r.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], ls = { get(k, d) { try { const v = localStorage.getItem("izz." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem("izz." + k, JSON.stringify(v)); } catch (e) {} } };
  const settings = Object.assign({ sounds: C.soundsOnByDefault !== false, calm: matchMedia("(prefers-reduced-motion: reduce)").matches }, ls.get("settings", {})), stage = $("#stage"), root = document.documentElement;
  const snd = (n, v = 0.5) => { if (!settings.sounds) return; const a = new Audio(`assets/sounds/${n}.mp3`); a.volume = v; a.play().catch(() => {}); };
  const mk = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; }, esc = (s) => s.replace(/</g, "&lt;");

  /* fit: landscape = 1920x1080 design, portrait = 430 wide design */
  let S = 1, W = 1920, H = 1020;
  function fit() {
    const vw = root.clientWidth, vh = root.clientHeight, tall = vw / vh < 0.82; document.body.classList.toggle("tall", tall); document.body.classList.toggle("short", !tall && vh < 560);
    if (tall) S = Math.max(Math.min(vw / 430, vh / 900), Math.min(vw / 430, 1) * 0.86); else S = Math.min(vw / 1920, vh / 1080);
    const bar = tall ? Math.max(34, 36 * Math.min(1.4, S)) : Math.max(28, 60 * S); W = vw / S; H = (vh - bar) / S; root.style.setProperty("--s", S); root.style.setProperty("--w", W + "px"); root.style.setProperty("--h", H + "px"); root.style.setProperty("--bh", bar + "px"); root.style.setProperty("--ask", Math.min(2.1, Math.max(1, 0.72 / S)));
  }
  fit(); addEventListener("resize", fit);

  /* title bars + dragging (ur allowed to mess up my desktop) */
  let z = 60; const ctl = (ask) => (ask ? '<i class="x"></i>' : '<i></i><i></i><i class="x"></i>');
  function chrome(w) {
    const t = mk(`<div class="tb"><img src="assets/icons/32/${w.dataset.i}.png" alt=""><span>${esc(w.dataset.t)}</span>${ctl(w.matches(".w-ask,.w-err"))}</div>`); w.prepend(t);
    t.addEventListener("pointerdown", (e) => { if (e.target.closest("i") || e.button) return; const sx = e.clientX, sy = e.clientY, x = w.offsetLeft, y = w.offsetTop; t.setPointerCapture(e.pointerId); if (!w.matches(".w-ask,.w-err")) w.style.zIndex = Math.min(29, (z = Math.min(29, z + 1))); const mv = (v) => Object.assign(w.style, { left: x + (v.clientX - sx) / S + "px", top: Math.max(0, y + (v.clientY - sy) / S) + "px", right: "auto", bottom: "auto", width: w.offsetWidth + "px" }), up = () => { t.removeEventListener("pointermove", mv); t.removeEventListener("pointerup", up); }; t.addEventListener("pointermove", mv); t.addEventListener("pointerup", up); }); t.style.touchAction = "none"; return t;
  }
  z = 7; $$(".w").forEach((w) => { const t = chrome(w); $$; t.querySelectorAll("i").forEach((b) => b.addEventListener("click", () => { if (w.id === "ask") return no(); snd("minimize", 0.3); w.style.visibility = "hidden"; setTimeout(() => { w.style.visibility = ""; snd("restore", 0.3); }, 1400); })); });

  /* sparkles */
  if (!settings.calm && settings.glitter !== false) for (let i = 0; i < 22; i++) { const s = mk(`<img class="sp" alt="" src="assets/gifs/sparkle-${["pink", "purple", "gold"][i % 3]}.gif">`); const go = () => { s.style.left = Math.random() * 97 + "%"; s.style.top = Math.random() * 95 + "%"; s.style.zIndex = Math.random() < 0.5 ? 9 : 1; }; go(); setInterval(go, 2600 + Math.random() * 4200); stage.append(s); }

  /* clock + sound */
  const clk = $("#clk"), tick = () => (clk.textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })); tick(); setInterval(tick, 5000);
  const sb = $("#snd"), paint = () => { sb.firstElementChild.src = `assets/icons/16/${settings.sounds ? "sound" : "mute-sound"}.png`; sb.setAttribute("aria-pressed", String(!settings.sounds)); }; paint(); sb.addEventListener("click", () => { settings.sounds = !settings.sounds; ls.set("settings", Object.assign(ls.get("settings", {}), { sounds: settings.sounds })); paint(); snd("ding"); });

  /* little winamp */
  const song = C.music.playlist[0] || { title: "nothing", artist: "izz" }, tx = `1. ${song.title} — ${song.artist}   ***   `; $(".amp-song span").textContent = tx + tx; $(".amp").title = `${song.title} — ${song.artist}`;
  const au = new Audio(); au.preload = "none"; let have = null; const time = $(".amp-time"), vis = $(".amp-vis").getContext("2d"), bars = Array(19).fill(2); const mm = (t) => `${String((t / 60) | 0).padStart(2, "0")}:${String((t % 60) | 0).padStart(2, "0")}`;
  const play = () => { if (have === false) return miss(); if (!au.src) au.src = song.file; au.play().then(() => (have = true)).catch(() => { have = false; miss(); }); }, miss = () => { time.textContent = "--:--"; $(".amp-song span").textContent = ("izz hasn't uploaded the mp3 yet. hum it in ur head   ***   ").repeat(2); setTimeout(() => ($(".amp-song span").textContent = tx + tx), 9000); };
  $(".play").onclick = play; $(".pause").onclick = () => (au.paused ? play() : au.pause()); $(".stop").onclick = () => { au.pause(); if (au.src) au.currentTime = 0; time.textContent = "--:--"; }; $(".prev").onclick = $(".next").onclick = () => { if (au.src && have) au.currentTime = 0; else play(); }; au.ontimeupdate = () => (time.textContent = mm(au.currentTime));
  if (!settings.calm) setInterval(() => { if (document.hidden) return; vis.clearRect(0, 0, 76, 16); bars.forEach((b, i) => { const t = au.paused ? 1 + Math.sin(Date.now() / 420 + i * 0.7) * 2 + 2 : 3 + Math.random() * 12; bars[i] = b += (t - b) * 0.5; for (let y = 0; y < b; y++) { vis.fillStyle = y > 10 ? "#fff" : y > 5 ? "#ffb3da" : "#ff5fb5"; vis.fillRect(i * 4, 15 - y, 3, 1); } }); }, 90);

  /* "No" — it gets dramatic */
  const SAD = [["are u sure? :(", "help", "default"], ["but i made this website myself...", "warning", "exclamation"], ["i picked all the pinks BY HAND", "warning", "exclamation"], ["okay that's actually so mean", "error", "critical"], ["fine i'll just sit here then </3", "broken", "critical"]]; let n = 0, over = false;
  function no() {
    if (over) return; const [t, ic, s] = SAD[n++]; snd(s, 0.45); const tall = document.body.classList.contains("tall"), last = n === SAD.length, src = ic === "broken" ? "assets/icons/emoticons/broken-heart.png" : `assets/icons/48/${ic}.png`;
    const w = mk(`<section class="w w-err" role="alertdialog" aria-label="Izz says..." data-t="${["Izz says...", "izz.exe", "izz.exe", "izz.exe - Application Error", "izz.exe has stopped being ok"][n - 1]}" data-i="${n > 3 ? "error" : "butterfly"}"><div class="err"><p><img src="${src}" alt="">${esc(t)}</p><div class="btns"><button type="button" class="b def">Enter &lt;3</button><button type="button" class="b">${last ? "leave izz there" : n > 2 ? "still no" : "No"}</button></div></div></section>`);
    const P = tall ? [[18, 96], [84, 158], [28, 226], [92, 292], [54, 200]] : [[900, 430], [1010, 300], [820, 250], [1090, 190], [930, 350]], [x, y] = P[n - 1]; w.style.left = Math.min(x, W - (tall ? 330 : 470)) + "px"; w.style.top = y + "px"; w.style.zIndex = 40 + n; $("#errors").append(w); chrome(w); const [a, b] = w.querySelectorAll("button"); a.onclick = enter; const dismiss = () => { b.disabled = true; last ? sulk() : no(); }; b.onclick = dismiss; w.querySelector(".tb i").onclick = () => { w.remove(); dismiss(); }; b.focus({ preventScroll: true });
    if (last) ls.set("meanie", true);
  }
  function sulk() { over = true; document.body.classList.add("sulk"); $("#errors").replaceChildren(); $("#ask p").lastChild.textContent = "*sits here* ...u can still come in tho. if u want. :3"; $("#ask").classList.add("pulse"); $("#no").textContent = "ok fine"; $("#no").onclick = enter; $("#enter").focus({ preventScroll: true }); }

  /* come in! */
  let going = false; const SAY = ["loading izz.exe...", "applying lip gloss...", "fluffing hair...", "installing unnecessary toolbars...", "connecting to the internet..."];
  function enter() {
    if (going) return; going = true; au.pause(); const out = () => (location.href = "desktop.html"); if (C.loginTransition === false) return out(); snd("logon", 0.5);
    const b = mk(`<div class="boot ${innerWidth / innerHeight < 0.82 ? "tallb" : ""}"><div class="boot-t"></div><div class="boot-m"><div class="boot-l"><img src="assets/icons/xp-logo.png" alt="Windows XP"></div><div class="boot-r"><img src="${C.loginPicture}" alt=""><div><b>${esc(C.shortName)}</b><p role="status">${SAY[0]}</p><div class="seg">${"<i></i>".repeat(20)}</div></div></div></div><div class="boot-b"><button type="button">skip &gt;&gt;</button></div></div>`); document.body.append(b); b.querySelector("button").onclick = out; b.querySelector("button").focus(); addEventListener("keydown", (e) => e.key === "Escape" && out());
    const seg = [...b.querySelectorAll(".seg i")], p = b.querySelector("p"), T = settings.calm ? 900 : ls.get("met", 0) ? 2000 : 3600; seg.forEach((s, i) => setTimeout(() => { s.classList.add("on"); p.textContent = SAY[Math.min(SAY.length - 1, Math.floor((i / seg.length) * SAY.length))]; }, (i / seg.length) * T)); setTimeout(out, T + 260);
  }
  $("#enter").onclick = $("#start").onclick = enter; $("#no").onclick = no; addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });
  $$(".icons li").forEach((l) => l.addEventListener("dblclick", enter)); setTimeout(() => going || $("#ask").classList.contains("pulse") || $("#ask").classList.add("pulse"), 15000);
})();
