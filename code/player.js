/* ============================================================
   PLAYER: the DJ deck. Finds songs, plays them, spins the bun.
   Songs are set up in EDIT-ME.js + the "music" folder.
   ============================================================ */
{
  const deck = $("deck"), disc = $("disc").firstElementChild, audio = new Audio();
  audio.preload = "metadata";
  let songs = [], at = 0, shuffle = false, seeking = false, started = false, fails = 0;

  const mmss = (s) => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
  const fill = (el) => el.style.setProperty("--v", (el.value - el.min) / (el.max - el.min) * 100 + "%");
  const nice = (f) => f.replace(/\.[^.]+$/, "").replace(/_/g, " ").trim();   // "my_song.mp3" -> "my song"
  const make = (s) => ({ file: s.file, title: s.title || nice(s.file), artist: s.artist || SITE.music.artist, src: s.src || "music/" + encodeURIComponent(s.file) });

  // ---------- song list ----------
  function drawList() {
    $("songs").innerHTML = songs.map((s, i) => `<li><button type="button" data-i="${i}" aria-current="${i === at}"><i>${String(i + 1).padStart(2, "0")}</i><span>${esc(s.title)}</span></button></li>`).join("") || "<li>No songs yet. Put some mp3s in the music folder!</li>";
  }
  $("songs").onclick = (e) => { const b = e.target.closest("button"); if (b) load(+b.dataset.i, true); };

  function load(i, go) {
    if (!songs.length) return;
    at = (i + songs.length) % songs.length;
    const s = songs[at];
    audio.src = s.src;
    $("now").textContent = s.title; $("who").textContent = s.artist; $("miniName").textContent = s.title;
    $("t1").textContent = $("t2").textContent = "0:00"; $("seek").value = 0; fill($("seek"));
    document.querySelectorAll("#songs button").forEach((b, n) => b.setAttribute("aria-current", n === at));
    if ("mediaSession" in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: s.artist });
    if (go) play();
  }
  function play() {
    if (!songs.length) return toast("No songs in the crate yet!");
    started = true; wire();
    audio.play().catch((e) => { if (e.name === "NotAllowedError") toast("Tap play once more to start the music."); });
  }
  const toggle = () => audio.paused ? play() : audio.pause();
  const other = () => { let n = at; while (songs.length > 1 && n === at) n = Math.floor(Math.random() * songs.length); return n; };
  const next = () => load(shuffle ? other() : at + 1, true);
  const prev = () => audio.currentTime > 3 ? (audio.currentTime = 0) : load(at - 1, started);

  $("play").onclick = toggle; $("next").onclick = next; $("prev").onclick = prev;
  $("miniPlay").onclick = toggle; $("miniPlay").innerHTML = $("play").innerHTML;
  $("shuffle").onclick = (e) => { shuffle = !shuffle; e.currentTarget.setAttribute("aria-pressed", shuffle); };
  $("loop").onclick = (e) => { audio.loop = !audio.loop; e.currentTarget.setAttribute("aria-pressed", audio.loop); };
  $("vol").value = store.get("vol", 80);
  $("vol").oninput = () => { audio.volume = ($("vol").value / 100) ** 1.500; fill($("vol")); store.set("vol", +$("vol").value); };
  $("vol").oninput();
  $("seek").oninput = () => { seeking = true; fill($("seek")); $("t1").textContent = mmss($("seek").value / 1000 * audio.duration); };
  $("seek").onchange = () => { if (isFinite(audio.duration)) audio.currentTime = $("seek").value / 1000 * audio.duration; seeking = false; };

  audio.onplay = audio.onpause = () => {
    document.body.classList.toggle("playing", !audio.paused);
    for (const id of ["play", "miniPlay"]) $(id).setAttribute("aria-label", audio.paused ? "Play" : "Pause");
    showMini();
  };
  audio.onplaying = () => { fails = 0; };
  audio.onended = next;
  audio.onloadedmetadata = () => { $("t2").textContent = mmss(audio.duration); };
  audio.ontimeupdate = () => {
    if (seeking || !audio.duration) return;
    $("t1").textContent = mmss(audio.currentTime);
    $("seek").value = audio.currentTime / audio.duration * 1000; fill($("seek"));
  };
  audio.onerror = () => {
    if (!songs[at] || !started) return;
    toast(`Couldn't play "${songs[at].title}". Check the file name matches exactly.`);
    if (++fails < songs.length) setTimeout(next, 900);
  };
  if ("mediaSession" in navigator) for (const [k, f] of [["play", play], ["pause", () => audio.pause()], ["nexttrack", next], ["previoustrack", prev]]) try { navigator.mediaSession.setActionHandler(k, f); } catch {}

  // small player shows once the deck is off screen
  let deckSeen = true;
  const showMini = () => { $("mini").hidden = !started || deckSeen; };
  const watcher = new IntersectionObserver(([e]) => { deckSeen = e.isIntersecting; showMini(); });
  watcher.observe(deck);

  // ---------- find mp3s in the GitHub "music" folder ----------
  async function findSongs() {
    const m = SITE.music, parts = location.pathname.split("/").filter((p) => p && !/\.html?$/.test(p));
    let user = m.githubUser, repo = m.githubRepo;
    if (!user && location.hostname.endsWith(".github.io")) {
      user = location.hostname.split(".")[0];
      repo = repo || parts.shift() || location.hostname;     // yourname.github.io/REPO/
    }
    if (!m.autoFind || !user || !repo) return [];
    const folder = [...(m.githubUser ? [] : parts), "music"].join("/");
    const key = "songs-" + user + "/" + repo, old = store.get(key, null);
    if (old && Date.now() - old.when < 600000) return old.files;   // remembered for 10 minutes
    try {
      const r = await fetch(`https://api.github.com/repos/${user}/${repo}/contents/${folder}`);
      if (!r.ok) throw new Error("GitHub said " + r.status);
      const files = (await r.json()).filter((f) => f.type === "file" && /\.(mp3|m4a|wav|ogg|flac)$/i.test(f.name)).map((f) => f.name);
      store.set(key, { when: Date.now(), files });
      return files;
    } catch (e) {
      console.warn("Couldn't look in the music folder, using the list in EDIT-ME.js instead.", e);
      return old ? old.files : [];
    }
  }
  songs = SITE.music.songs.map(make);
  drawList(); load(0);
  if (!songs.length) $("now").textContent = "no songs yet";
  findSongs().then((files) => {
    const have = new Set(songs.map((s) => s.file)), extra = files.filter((f) => !have.has(f)).map((file) => make({ file }));
    if (!extra.length) return;
    const empty = !songs.length;
    songs.push(...extra); drawList(); if (empty) load(0);
  });

  // ---------- guest DJ: play your own files (never uploaded anywhere) ----------
  function addGuests(list) {
    const mine = [...list].filter((f) => f.type.startsWith("audio") || /\.(mp3|m4a|wav|ogg|flac)$/i.test(f.name));
    if (!mine.length) return;
    const first = songs.length;
    songs.push(...mine.map((f) => make({ file: f.name, artist: "guest dj (just for you)", src: URL.createObjectURL(f) })));
    drawList(); load(first, true); unlock("guest");
  }
  $("eject").onclick = () => $("guest").click();
  $("guest").onchange = (e) => { addGuests(e.target.files); e.target.value = ""; };
  addEventListener("dragover", (e) => { e.preventDefault(); document.body.classList.add("drop"); });
  addEventListener("dragleave", (e) => { if (!e.relatedTarget) document.body.classList.remove("drop"); });
  addEventListener("drop", (e) => { e.preventDefault(); document.body.classList.remove("drop"); addGuests(e.dataTransfer.files); });

  // ---------- real visualiser (skipped where it would break the sound) ----------
  let ctx, analyser, bins;
  const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  function wire() {
    if (ctx) { ctx.resume(); return; }
    // iPhones stop background music if we do this, and files opened from your computer go silent
    if (apple || !location.protocol.startsWith("http") || !window.AudioContext) return;
    ctx = new AudioContext();
    analyser = ctx.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = .78;
    ctx.createMediaElementSource(audio).connect(analyser); analyser.connect(ctx.destination);
    bins = new Uint8Array(analyser.frequencyBinCount); ctx.resume();
  }

  // ---------- scratching ----------
  let angle = 0, held = null, wiggle = 0, noise;
  function scratchSound(speed) {
    if (!ctx) return;
    if (!noise) {
      const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = b; src.loop = true; f.type = "bandpass"; f.Q.value = 3; g.gain.value = 0;
      src.connect(f).connect(g).connect(ctx.destination); src.start(); noise = { f, g };
    }
    const v = Math.min(1, Math.abs(speed) / 12);
    noise.f.frequency.setTargetAtTime(500 + v * 2200, ctx.currentTime, .01);
    noise.g.gain.setTargetAtTime(v * .25 * audio.volume, ctx.currentTime, .01);
    noise.g.gain.setTargetAtTime(0, ctx.currentTime + .06, .03);
  }
  const where = (e) => { const r = $("disc").getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  $("disc").onpointerdown = (e) => { $("disc").setPointerCapture(e.pointerId); held = where(e); };
  $("disc").onpointermove = (e) => {
    if (held === null) return;
    const a = where(e), d = ((a - held + 540) % 360) - 180;
    held = a; angle += d; wiggle += Math.abs(d); scratchSound(d);
    if (audio.duration && !audio.paused) audio.currentTime = Math.max(0, Math.min(audio.duration - .2, audio.currentTime + d / 200));
    if (wiggle > 900) unlock("scratch");
  };
  $("disc").onpointerup = $("disc").onpointercancel = () => { held = null; };

  // ---------- animation loop ----------
  const c = $("viz"), g = c.getContext("2d");
  let last = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (!deckSeen) return;
    if (!audio.paused && held === null && !calm) angle += dt * 200;   // 33rpm, like a real record
    disc.style.transform = `rotate(${angle}deg)`;
    const w = c.clientWidth, h = c.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
    if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    const n = Math.floor(w / 14), rows = 8;
    if (analyser) analyser.getByteFrequencyData(bins);
    for (let i = 0; i < n; i++) {
      let v = .02;
      if (!audio.paused && !calm) v = analyser ? bins[Math.floor((i / n) ** 1.700 * 70) + 1] / 255 * (.8 + i / n * .9) : .35 + .3 * Math.sin(t / 170 + i * .9) * Math.sin(t / 410 + i * .37);
      const on = Math.min(rows, Math.max(1, Math.round(v * rows)));
      for (let r = 0; r < on; r++) { g.fillStyle = r > 5 ? "#ffe27a" : r > 2 ? "#ff8fc1" : "#7fd8ff"; g.fillRect(i * 14, h - (r + 1) * 7.500, 11, 5.500); }
    }
  }
  requestAnimationFrame(frame);
}
