/* secrets.js — "Izz's Little Secrets" + the global easter eggs. (spoilers!! see EASTER-EGGS.md) */
(function () {
  "use strict";
  const { el, $, $$, store, pick, wait, sound } = Izz;
  // id, name, mysterious hint, what it says once you've found it, icon
  const LIST = (Izz.SECRETS = [
    ["meanie", "that's actually so mean", "say no to me. i dare u. keep going.", "u turned me down until i ran out of error messages", "hearts"],
    ["izz", "u called?", "i always come running when i hear my name", "typed my name on the desktop", "user-account"],
    ["konami", "old habits", "up up down down... ur thumbs remember the rest", "entered the code. 30 extra lives (emotional)", "controller"],
    ["nose", "honk honk", "my face has a button on it", "booped my nose", "sound"],
    ["midnight", "go 2 bed", "time gets weird when both hands point up", "checked the clock at midnight", "web-calendar"],
    ["dignity", "a brief moment of class", "i threw something important away. it was probably for the best", "restored my dignity.exe", "briefcase"],
    ["nudge", "STOP THAT", "i am VERY easy to annoy on msn", "nudged me until i snapped", "messenger"],
    ["folder", "i said don't", "reverse psychology works on u huh", "opened the folder i told u not to open", "folder-close"],
    ["website", "surfing the web", "the address bar isn't just for show", "found a website that isn't on any search engine", "internet"],
    ["wish", "make a wish", "one of the decorations is listening. ask it twice, quickly", "double clicked the star", "favorite"],
    ["bluescreen", "whoopsie", "some .dll files are in the bin for a reason", "broke my whole computer", "windows-security-center-alert"],
    ["clown", "clown mode", "say the word that clowns say", "ur one of us now", "windows-catalog"],
    ["cat", "pspsps", "someone small lives on top of the taskbar. be patient, then be quick", "petted the taskbar cat", "mouse"],
    ["dj", "dj izz in the booth", "the music player's little logo likes attention", "poked the winamp logo until it dropped", "cd-music"],
    ["diary", "dear diary", "i wrote the password down somewhere safe. i named the file so i'd remember", "read my secret diary entry", "lock"],
    ["wallpaper", "final_FINAL", "a masterpiece was deleted before its time", "recovered a secret wallpaper", "bitmap-file"],
    ["bonzi", "ur new best friend", "an old friend is still installed somewhere on C:", "ran bonzibuddy.exe. on purpose. in this economy", "windows-narrator"],
    ["everything", "nosy!!", "have u tried opening... everything?", "opened every single program", "programs"],
    ["chatter", "secret language", "certain words make me act weird on msn. find three", "found 3 secret words", "messenger-chat"],
    ["asleep", "honk-uuu", "leave me alone for a minute. literally", "watched my screensaver", "display"],
    ["hacker", "i'm in", "start > run > pretend ur in a movie", "hacked the mainframe (it was me. i'm the mainframe)", "command-line"],
    ["binned", "ow!!", "u can't throw that away. or... try to?", "dragged something into the recycle bin that did NOT belong there", "recycle-bin-full"],
    ["fridge", "fridge worthy", "draw me something and hang it where i'll see it", "set ur painting as the wallpaper", "paint"],
    ["refresh", "so refreshing", "everyone right-clicks and does this for no reason. do it a lot", "refreshed the desktop ten times. did it help", "windows-update"],
    ["pet", "parent of the year", "someone in the games folder would like to be very, very loved", "maxed out ur pet's love", "internet-hearts"],
    ["mines", "nerves of steel", "sweep carefully", "won pink minesweeper", "minesweeper"]
  ].map(([id, name, hint, desc, icon]) => ({ id, name, hint, desc, icon })));
  const got = () => store.get("secrets", {});
  Izz.hasSecret = (id) => !!got()[id];
  Izz.secretCount = () => LIST.filter((s) => got()[s.id]).length;
  let queue = Promise.resolve();
  Izz.secret = function (id) {
    const s = LIST.find((x) => x.id === id), g = got(); if (!s || g[id]) return false;
    g[id] = Date.now(); store.set("secrets", g); Izz.emit("secret", s);
    queue = queue.then(() => toast(s)).then(() => { if (Izz.secretCount() === LIST.length && !store.get("finale", false)) return finale(); });
    return true;
  };
  async function toast(s) {
    sound("secret", 0.5);
    const t = el("button.secret-toast", { type: "button", onclick: () => { t.remove(); Izz.open("secrets"); } }, el("img", { src: Izz.icon(s.icon, 32), width: 32, height: 32, alt: "" }), el("span", el("b", "secret found! " + Izz.secretCount() + "/" + LIST.length), el("br"), s.name));
    document.body.append(t); Izz.sparkle(t, 10); await wait(3400); t.classList.add("bye"); await wait(350); t.remove();
  }
  async function finale() {
    store.set("finale", true); Izz.emit("finale");
    await wait(500); sound("tada", 0.6); Izz.rain("assets/gifs/glitter-heart.gif", 26);
    const b = await Izz.msg({ title: "Izz says...", text: "u found EVERYTHING??\nokay. wow. i have to show u something.\ni put it on the desktop just for u <3", buttons: ["open it", "in a sec"], sound: false });
    if (b === 0) Izz.open("finale");
  }

  /* ---------- particle helpers ---------- */
  Izz.sparkle = function (node, n = 6) {
    if (document.documentElement.classList.contains("no-glitter")) return;
    const r = node.getBoundingClientRect();
    for (let i = 0; i < n; i++) { const s = el("img.fx", { src: `assets/gifs/sparkle-${pick(["pink", "purple", "gold"])}.gif`, alt: "", style: { left: r.left + Math.random() * r.width - 7 + "px", top: r.top + Math.random() * r.height - 7 + "px" } }); document.body.append(s); setTimeout(() => s.remove(), 700 + Math.random() * 1100); }
  };
  Izz.rain = function (src, n = 20, size = 40) {
    if (Izz.settings.calm) n = 0;
    for (let i = 0; i < n; i++) setTimeout(() => { const s = el("img.fx.rain", { src: Array.isArray(src) ? pick(src) : src, alt: "", width: size, style: { left: Math.random() * 100 + "vw", animationDuration: 2.4 + Math.random() * 2.4 + "s" } }); document.body.append(s); setTimeout(() => s.remove(), 5000); }, i * 90);
  };

  /* ---------- typed words + konami ---------- */
  let typed = ""; const K = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]; let ki = 0;
  document.addEventListener("keydown", (e) => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    ki = k === K[ki] ? ki + 1 : k === K[0] ? (ki === 2 ? 2 : 1) : 0; if (ki === K.length) { ki = 0; konami(); }
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable || e.ctrlKey || e.metaKey || e.key.length !== 1) return;
    typed = (typed + k).slice(-12); word(typed);
  });
  const word = (t) => {
    if (t.endsWith("izz")) { typed = ""; Izz.called(); }
    else if (t.endsWith("honk")) { typed = ""; Izz.clownMode(!Izz.state.clown); }
  };
  Izz.called = function () { Izz.secret("izz"); sound("message"); Izz.rain(["assets/gifs/glitter-izz.gif", "assets/gifs/glitter-heart.gif", "assets/gifs/glitter-star.gif"], 16, 60); Izz.buddySay && Izz.buddySay(pick(["u rang? :3", "that's me!!", "hi hi hi hi", "say it again. i liked it"])); };
  function konami() {
    Izz.secret("konami"); sound("tada", 0.5); const d = document.documentElement; d.classList.add("party"); Izz.rain(["assets/gifs/glitter-star.gif", "assets/gifs/glitter-heart.gif"], 30);
    Izz.buddySay && Izz.buddySay("PARTY MODE!! ok that's enough. u have 10 seconds"); setTimeout(() => d.classList.remove("party"), 10000);
  }
  Izz.konami = konami;

  /* ---------- clown mode ---------- */
  Izz.clownMode = function (on) {
    Izz.state.clown = on; document.documentElement.classList.toggle("clown", on); sound("honk", 0.6);
    if (on) { Izz.secret("clown"); Izz.buddySay && Izz.buddySay("honk!! say it again to take the nose off"); }
  };
  let lastHonk = 0;
  document.addEventListener("click", (e) => { if (Izz.state.clown && e.isTrusted && Date.now() - lastHonk > 400) { lastHonk = Date.now(); sound("honk", 0.3); } });

  /* ---------- a face with a honkable nose ---------- */
  Izz.face = function (src, size, opts = {}) {
    const n = Izz.config.nose, f = el("span.face" + (opts.cls ? "." + opts.cls : ""), { style: { width: size + "px", height: size + "px", "--nx": n.x + "%", "--ny": n.y + "%", "--ns": n.size + "%" } }, el("img", { src, alt: "Izz", width: size, height: size, draggable: false }), opts.nose === false ? null : el("button.nose", { type: "button", "aria-label": "nose", tabindex: -1, onclick: (e) => { e.stopPropagation(); Izz.honk(f); } }));
    return f;
  };
  Izz.honk = function (f) { sound("honk", 0.65); f && (f.classList.remove("honked"), void f.offsetWidth, f.classList.add("honked")); Izz.secret("nose"); };

  /* ---------- pink screen of whoopsie ---------- */
  Izz.bluescreen = function () {
    if ($(".bsod")) return; sound("critical", 0.5);
    const s = el("button.bsod", { type: "button", onclick: () => { s.remove(); Izz.secret("bluescreen"); Izz.buddySay && Izz.buddySay("we don't talk about that."); document.removeEventListener("keydown", k); } }, el("pre", "A problem has been detected and izz.exe has been shut down to prevent\nembarrassment to your computer.\n\nIZZ_NOT_LESS_OR_EQUAL_TO_NORMAL\n\nIf this is the first time you've seen this pink screen: hi :3\nIf it appears again, follow these steps:\n\n  1. tell izz they look nice\n  2. check for new lip gloss\n  3. do not restore files called \"normal behaviour.dll\"\n\nTechnical information:\n\n*** STOP: 0x000000UwU (0x00000HONK, 0x0000000<3, 0xCAFEBABE)\n\n*** behaviour.dll - Address 2006:0814 base at ur mum's house\n\nBeginning dump of physical glitter...\nPhysical glitter dump complete.\n\n(this is pretend. ur actual computer is fine)\nclick or press any key to continue "), el("i.cursor-blink"));
    const k = (e) => { e.preventDefault(); s.click(); }; document.body.append(s); s.focus(); setTimeout(() => s.isConnected && document.addEventListener("keydown", k), 500);
  };

  /* ---------- opened every program ---------- */
  Izz.NEED = ["computer", "profile", "socials", "pictures", "music", "msn", "notepad", "guestbook", "games", "paint", "control", "bin", "secrets"];
  Izz.on("open", (id) => { const o = store.get("opened", {}); if (!o[id]) { o[id] = 1; store.set("opened", o); } if (Izz.NEED.every((n) => o[n])) Izz.secret("everything"); });
})();
