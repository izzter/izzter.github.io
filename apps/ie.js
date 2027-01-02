/* ie.js — Internet Explorer: the profile page, plus some websites that don't exist anywhere else */
(function () {
  "use strict";
  const { el, $, $$, config: C, pick, msg, sound, emo, store } = Izz; const HOME = "http://www.myspace.com/izz";
  const gif = (n, alt = "", o = {}) => el("img", { src: `assets/gifs/${n}.gif`, alt, draggable: false, ...o });
  const box = (t, ...k) => el("section.ms-box", el("h2", t), el("div.ms-in", k));

  /* ---------- home: the myspace page ---------- */
  function profile(nav) {
    const mood = pick(C.moods), status = el("span", pick(C.statusMessages)), count = el("b.ctr", "......"), note = el("small", "(decorative. i made this number up)");
    const dec = () => { const v = store.get("visits", 0); count.textContent = String((C.counter.decorativeStart || 0) + v).padStart(7, "0"); };
    if (C.counter.url && Izz.safeUrl(C.counter.url)) fetch(C.counter.url).then((r) => r.text()).then((t) => { let n = t; try { const j = JSON.parse(t); n = j.count ?? j.value ?? j; } catch (e) {} count.textContent = String(n).replace(/\D/g, "").padStart(7, "0"); note.textContent = "visitors (real ones!)"; }).catch(dec); else dec();
    const code = `<a href="${C.siteUrl}"><img src="${C.siteUrl}assets/gifs/buttons/izz.gif" width="88" height="31" alt="izz's computer"></a>`, ta = el("textarea.field", { readonly: true, rows: 3, "aria-label": "link to me code" }); ta.value = code;
    const copy = el("button.btn", { type: "button", onclick: async () => { const ok = await Izz.copy(code); copy.textContent = ok ? "copied!! <3" : "select it & copy"; if (!ok) ta.select(); else { sound("message"); Izz.sparkle(copy, 6); } setTimeout(() => (copy.textContent = "copy the code"), 2000); } }, "copy the code");
    const link = (ic, t, f) => el("button.lk", { type: "button", onclick: f }, el("img", { src: Izz.icon(ic), width: 16, height: 16, alt: "" }), t);
    const top = C.friends.length ? el("div.ms-fr", C.friends.map((f) => { const a = el(Izz.safeUrl(f.url) ? "a" : "div", Izz.safeUrl(f.url) ? { href: f.url, target: "_blank", rel: "noopener" } : {}, el("b", f.name), el("img", { src: f.image, width: 84, height: 84, alt: "", loading: "lazy" })); return a; })) : el("p.ms-nofr", "izz hasn't added anyone here yet.", el("br"), "applications are open. ", el("button.lk", { type: "button", onclick: () => Izz.open("msn") }, "message me on msn"), " with ur three best qualities.");
    return el("div.ms", el("div.ms-nav", ["Home", "Browse", "Search", "Mail", "Blog", "Favorites", "Forum"].map((t) => el("button", { type: "button", onclick: () => t === "Home" ? nav(HOME) : t === "Search" ? nav("www.izzgle.com") : t === "Mail" ? Izz.open("msn") : t === "Blog" ? Izz.open("notepad", { file: "diary.txt" }) : t === "Favorites" ? Izz.open("socials") : t === "Forum" ? Izz.open("guestbook") : Izz.open("pictures") }, t))),
      el("div.ms-hero", gif("glitter-welcome", "welcome 2 my page", { className: "glit" })),
      el("div.ms-cols",
        el("div.ms-l",
          el("h1", C.displayName), el("div.ms-top", Izz.face(C.profilePicture, 150, { cls: "ms-pic" }), el("div.ms-det", el("p", el("i", C.tagline)), C.details.map((d) => el("div", d)))), gif("online-now", "Online Now!", { className: "ms-on" }),
          el("p.ms-mood", "Mood: ", el("b", mood.text), " ", el("img", { src: emo(mood.face), width: 19, height: 19, alt: "" })), el("p.ms-mood", "Status: ", el("b", status), " ", el("button.lk", { type: "button", title: "new status", onclick: () => (status.textContent = pick(C.statusMessages)) }, "[refresh]")),
          el("section.ms-box.contact", el("h2", "Contacting " + C.shortName), el("div.ms-in.ms-grid", link("messenger", "Send Message", () => Izz.open("msn")), link("favorite", "Add to Favorites", () => { sound("tada"); msg({ title: "Favorites", text: "added izz to ur favourites.\nizz has added u to theirs. it's mutual now", icon: "favorite", sound: false }); }), link("repertoire", "Sign Guestbook", () => Izz.open("guestbook")), link("my-pictures", "My Pics", () => Izz.open("pictures")), link("internet-hearts", "My Socials", () => Izz.open("socials")), link("forbidden", "Block User", () => msg({ title: "Block User", text: "no <3", icon: "error" })))),
          el("section.ms-box.url", el("h2", "MySpace URL:"), el("div.ms-in", HOME)),
          box(C.shortName + "'s Interests", el("table.ms-tab", el("tbody", C.interests.map((i) => el("tr", el("th", i.title), el("td", i.text)))))),
          box("stamp collection", el("div.ms-stamps", C.stamps.map((s) => gif("stamps/" + s, s, { width: 99, height: 56, loading: "lazy" }))))),
        el("div.ms-r",
          el("div.ms-ext", `${C.shortName} is in your extended network`),
          el("section.ms-song", el("button.ms-play", { type: "button", "aria-label": "open music player", onclick: () => Izz.open("music", { play: 0 }) }), el("div", el("small", "now obsessed with"), el("b", C.favouriteSong.title), el("span", C.favouriteSong.artist), el("i", C.favouriteSong.note))),
          box(`${C.shortName}'s Blurbs`, el("h3", "About me:"), C.bio.map((b) => el("p", b)), el("h3", "Who I'd like to meet:"), el("p", C.whoIdLikeToMeet)),
          gif("glitter-divider", "", { className: "ms-hr glit" }),
          el("div.ms-blink", C.blinkies.map((b) => gif("blinkies/" + b, b.replace(/-/g, " "), { width: 150, height: 20, loading: "lazy" }))),
          box(`${C.shortName}'s Friend Space`, top),
          box("cool sites & buttons", el("div.ms-btns", C.buttons.map((b) => { const i = gif("buttons/" + b.file, b.file.replace(/_/g, " "), { width: 88, height: 31, loading: "lazy" }); return Izz.safeUrl(b.url) ? el("a", { href: b.url, target: "_blank", rel: "noopener" }, i) : i; }))),
          box("link 2 me!!", el("div.ms-lk", gif("buttons/izz", "izz button", { width: 88, height: 31 }), ta, copy)))),
      el("div.ms-foot", "visitors: ", count, " ", note, el("br"), "best viewed in 1024x768 with a monster in one hand", el("br"), "© 2006 izz. all rights honked."));
  }

  /* ---------- the other internet ---------- */
  const geo = (title, ...k) => el("div.geo", el("h1", title), k);
  const secretPage = () => { Izz.secret("website"); };
  const PAGES = {
    "honk.com": (nav) => { secretPage(); let n = store.get("honks", 0); const c = el("b", String(n)); return geo("HONK DOT COM", el("marquee", "*** welcome to honk.com *** the only website with honks *** honk responsibly ***"), el("button.hot.honkbtn", { type: "button", onclick: (e) => { sound("honk", 0.6); c.textContent = ++n; store.set("honks", n); Izz.sparkle(e.currentTarget, 4); } }, el("img", { src: "assets/gifs/honk.gif", width: 230, alt: "honk", draggable: false })), el("p", "click the clown. total honks: ", c), el("p", "see also: ", el("button.lk", { type: "button", onclick: () => nav("www.secret.izz") }, "www.secret.izz"))); },
    "secret.izz": (nav) => { secretPage(); return geo("~ the secret page ~", el("img", { src: "assets/images/cutouts/izz-peace.webp", width: 210, alt: "izz doing a peace sign" }), el("p", "omg hi. nobody is supposed to be here."), el("p", "this is the bit of the internet i keep under my bed."), el("ul", el("li", "fact: bunnies don't have to pay taxes"), el("li", "fact: every pink thing is mine until proven otherwise"), el("li", "fact: if u say my name on the desktop i can hear it")), gif("glitter-heart", ""), gif("glitter-star", ""), gif("glitter-heart", ""), el("p", el("button.lk", { type: "button", onclick: () => nav("www.honk.com") }, "<< prev site in webring"), " | ", el("button.lk", { type: "button", onclick: () => nav("www.bonzi.com") }, "next site >>"))); },
    "bonzi.com": () => { secretPage(); setTimeout(() => Izz.buddySay && Izz.buddySay("hey. HEY. why are u looking at other buddies"), 800); return geo("download ur FREE best friend!", gif("buddy", "izzbuddy", { width: 190 }), el("p", "he sings! she browses! they wave at u forever!"), el("button.btn", { type: "button", onclick: () => { msg({ title: "File Download", text: "bonzibuddy.exe is already on this computer.\ncheck C:\\Program Files\\definitely not spyware", icon: "about" }); } }, "DOWNLOAD NOW (4 KB/s)"), el("p", el("small", "requires: a heart"))); },
    "izzgle.com": (nav, q) => { const f = el("input.field", { type: "text", value: q || "", "aria-label": "search" }), go = (e) => { e.preventDefault(); nav("www.izzgle.com/search?q=" + f.value); }; const R = (t) => [[`"${t}" - is it pink?`, "experts say: it should be", "www.isitpink.com"], [`what does izz think about ${t}`, "izz has strong opinions and will not be sharing them", "www.secret.izz"], [`${t} (honk remix)`, "0:11 · 4 views · all of them me", "www.honk.com"]]; return el("div.goog", el("h1", "Izzgle"), el("form", { onsubmit: go }, f, el("button.btn", { type: "submit" }, "search"), " ", el("button.btn", { type: "button", onclick: () => nav(pick(["www.honk.com", "www.secret.izz", "www.bonzi.com"])) }, "i'm feeling pretty")), q ? el("div.g-res", R(q).map((r) => el("div", el("button.lk", { type: "button", onclick: () => nav(r[2]) }, r[0]), el("p", r[1]), el("small", r[2])))) : el("small", "searching 3 whole web pages")); },
    "isitpink.com": () => geo("is it pink?", el("h2.yes", "YES"), el("small", "updated every second"))
  };
  const ALIAS = { "honk": "honk.com", "secret": "secret.izz", "bonzibuddy.com": "bonzi.com", "izz.com": "secret.izz", "izz.exe": "secret.izz", "google.com": "izzgle.com", "google.co.uk": "izzgle.com", "izzgle": "izzgle.com" };
  const err = (u) => el("div.ie-err", el("div.ie-eh", el("img", { src: "assets/icons/48/about.png", width: 36, height: 36, alt: "" }), el("h1", "The page cannot be displayed")), el("p", "The page ur looking for (", el("b", u), ") is shy, or doesn't exist, or hasn't been invented yet because it's 2006."), el("hr"), el("p", "Please try the following:"), el("ul", el("li", "check u spelled it right"), el("li", "click ", el("button.lk", { type: "button", onclick: () => Izz.emit("ie", HOME) }, "here"), " to go back to my page"), el("li", "think about what noise a clown makes, then put dot com after it")), el("hr"), el("small", "Cannot find server or DNS Error. Internet Explorer. honk."));

  Izz.app("profile", { open({ url } = {}) {
    let hist = [], at = -1, token = 0; const view = el("div.ie-view", { tabindex: 0 }), addr = el("input", { type: "text", "aria-label": "address", spellcheck: false, autocapitalize: "off" }), st = el("span", "Done"), bar = el("i"), thr = el("img", { src: "assets/icons/flag.png", width: 27, height: 15, alt: "" });
    const B = (i, l, f, t) => el("button.xtb", { type: "button", title: l, onclick: f }, el("img", { src: `assets/icons/${i}.png`, width: 24, height: 24, alt: "" }), t ? el("span", l) : null);
    const back = B("back", "Back", () => { if (at > 0) { at--; load(hist[at]); } }, 1), fwd = B("forward", "Forward", () => { if (at < hist.length - 1) { at++; load(hist[at]); } });
    const L = (Izz.state.layout || {}).profile || { w: 760, h: 560 };
    const w = Izz.win({ id: "profile", title: "izz's page - Microsoft Internet Explorer", icon: "internet-explorer", remember: true, ...L, minW: 300, menu: { File: () => [{ label: "New Window", fn: () => msg({ title: "Internet Explorer", text: "one of me is enough", icon: "internet-explorer" }) }, "-", { label: "Close", fn: () => w.close() }], Edit: [{ label: "Find (on This Page)...", fn: () => nav("www.izzgle.com") }], View: () => [{ label: "Refresh", fn: () => load(hist[at]) }, { label: "Source", fn: () => Izz.open("notepad", { file: "readme.txt" }) }], Favorites: () => [{ label: "izz's page", icon: "favorite", fn: () => nav(HOME) }, { label: "Izzgle", icon: "web-page", fn: () => nav("www.izzgle.com") }, { label: "my socials", icon: "internet-hearts", fn: () => Izz.open("socials") }], Help: [{ label: "About", fn: () => Izz.open("about") }] },
      content: el("div.fillcol", el("div.toolbar", back, fwd, B("stop", "Stop", () => { token++; done(); }), B("refresh", "Refresh", () => load(hist[at])), B("home", "Home", () => nav(HOME)), el("i.tsep"), B("search-tb", "Search", () => nav("www.izzgle.com"), 1), B("fav-tb", "Favorites", () => Izz.open("socials"), 1), el("i.grow"), el("span.throb", thr)), el("form.addr", { onsubmit: (e) => { e.preventDefault(); nav(addr.value); addr.blur(); } }, el("span", "Address"), el("div.addr-in.sunk", el("img", { src: Izz.icon("web-page"), width: 16, height: 16, alt: "" }), addr), el("button.go", { type: "submit" }, el("img", { src: "assets/icons/go.png", width: 16, height: 16, alt: "" }), "Go")), view, el("div.status", st, el("span.pg", el("div.prog", bar)), el("span", el("img", { src: Izz.icon("internet"), width: 12, height: 12, alt: "" }), " Internet"))), onClose: () => offE() });
    if (w.reused) { if (url) Izz.emit("ie", url); return w; }
    const offE = Izz.on("ie", (u) => nav(u));
    function nav(u) { hist = hist.slice(0, at + 1); hist.push(u); at = hist.length - 1; load(u); }
    const done = () => { st.textContent = "Done"; bar.style.width = "0"; thr.classList.remove("spin"); };
    async function load(u) {
      const my = ++token, raw = u.trim(), home = /myspace\.com|^$|^home$|^about:/i.test(raw); addr.value = /^https?:|^about:/.test(raw) ? raw : "http://" + raw; back.disabled = at < 1; fwd.disabled = at >= hist.length - 1;
      st.textContent = "Opening page " + addr.value + "..."; thr.classList.add("spin"); const quick = !view.firstChild; for (let i = 1; i <= (quick ? 1 : 4); i++) { bar.style.width = i * 24 + "%"; await Izz.wait(quick ? 0 : 75); if (my !== token) return; }
      const bare = raw.toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, ""), host = bare.split(/[/?#]/)[0], key = PAGES[host] ? host : ALIAS[host], q = key === "izzgle.com" ? decodeURIComponent((raw.match(/[?&]q=([^&]*)/) || [])[1] || (/google|izzgle/.test(host) ? "" : "")) : "";
      view.replaceChildren(home ? profile(nav) : key ? PAGES[key](nav, q) : err(raw)); view.scrollTop = 0; w.setTitle((home ? "izz's page" : key || "Cannot find server") + " - Microsoft Internet Explorer"); done();
    }
    store.set("visits", store.get("visits", 0) + 1); nav(url || HOME); return w;
  } });
})();
