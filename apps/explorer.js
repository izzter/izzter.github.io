/* explorer.js — folder windows: My Computer, My Socials, My Pictures, Games, Recycle Bin */
(function () {
  "use strict";
  const { el, $, $$, icon, msg, sound, config: C, store } = Izz;
  const tb = (src, label, fn, t) => el("button.xtb", { type: "button", title: label, onclick: fn }, el("img", { src: `assets/icons/${src}.png`, width: 24, height: 24, alt: "" }), t ? el("span", label) : null);
  const isImg = (s) => /[/.]/.test(s);

  function explorer(id, root, size, args = {}) {
    // on arrival: use the arrangement from desktop.js, and float (not full screen) on phones
    const spot = args.arrival ? { ...((Izz.state.layout || {})[id] || {}), small: true } : {};
    let trail = [root], fwd = [], view = null, sel = null;
    const cur = () => trail[trail.length - 1];
    const back = tb("back", "Back", () => { if (trail.length > 1) { fwd.push(trail.pop()); draw(); } }, 1), fw = tb("forward", "Forward", () => { if (fwd.length) { trail.push(fwd.pop()); draw(); } }), up = tb("up", "Up", () => back.click());
    const views = tb("views", "Views", (e) => { const r = e.currentTarget.getBoundingClientRect(), v = view || cur().view || "icons"; Izz.menu(r.left, r.bottom, [["thumbs", "Thumbnails"], ["icons", "Icons"], ["list", "Details"]].map(([k, l]) => ({ label: l, check: v === k, fn: () => { view = k; draw(); } }))); });
    const addr = el("div.addr-in.sunk"), side = el("aside.side"), main = el("div.files", { tabindex: 0 }), count = el("span"), right = el("span", "My Computer");
    const body = el("div.xp-exp", el("div.toolbar", back, fw, up, el("i.tsep"), tb("search-tb", "Search", () => Izz.open("run"), 1), el("i.tsep"), views), el("div.addr", el("span", "Address"), addr), el("div.exp-main", side, main));
    const w = Izz.win({ id, title: root.name, icon: root.icon, w: size[0], h: size[1], remember: true, ...spot, content: el("div.fillcol", body, el("div.status", count, right)), menu: { File: () => [{ label: "Open", off: !sel, bold: true, fn: () => openNode(sel) }, "-", { label: "Close", fn: () => w.close() }], View: () => [["thumbs", "Thumbnails"], ["icons", "Icons"], ["list", "Details"]].map(([k, l]) => ({ label: l, check: (view || cur().view || "icons") === k, fn: () => { view = k; draw(); } })).concat("-", { label: "Refresh", fn: draw }), Go: () => [{ label: "Back", off: trail.length < 2, fn: () => back.click() }, { label: "My Computer", fn: () => go(Izz.fs.computer, true) }, { label: "My Pictures", fn: () => go(Izz.fs.pictures, true) }, { label: "My Socials", fn: () => go(Izz.fs.socials, true) }], Help: [{ label: "About Izz OS", fn: () => Izz.open("about") }] }, onClose: () => off() });
    if (w.reused) return w;
    const off = Izz.on("fs", () => draw());
    function go(n, reset) { if (reset) trail = [n]; else trail.push(n); fwd = []; view = null; sound("click", 0.35); draw(); n.onEnter && n.onEnter(); }
    function openNode(n) { if (!n) return; if (n.children) go(n); else n.open && n.open(); }
    function task(title, rows, cls) { const body = el("div.tp-b", rows), h = el("button.tp-h", { type: "button", onclick: () => { body.hidden = !body.hidden; h.classList.toggle("shut", body.hidden); } }, title); return el("div.tp" + (cls || ""), h, body); }
    const lk = (ic, t, f) => el("button.tl", { type: "button", onclick: f }, el("img", { src: isImg(ic) ? ic : icon(ic), width: 16, height: 16, alt: "" }), t);

    function draw() {
      const n = cur(), kids = n.children ? n.children() : []; sel = null; w.setTitle(n.name); w.setIcon(n.icon === "folder-close" ? "folder-open" : n.icon);
      back.disabled = up.disabled = trail.length < 2; fw.disabled = !fwd.length;
      addr.replaceChildren(el("img", { src: icon(n.icon), width: 16, height: 16, alt: "" }), (trail[0] === Izz.fs.computer ? "" : "C:\\Izz\\") + trail.map((t) => t.name).join("\\"));
      main.className = "files v-" + (view || n.view || "icons"); main.replaceChildren();
      if (main.classList.contains("v-list") && kids.length) main.append(el("div.f-head", el("span", "Name"), el("span", "Size"), el("span", "Type")));
      kids.forEach((k) => main.append(file(k, n)));
      if (!kids.length) main.append(el("p.empty", n.note || (n.bin ? "the recycle bin is empty. i feel so light" : "this folder is empty. like my fridge.")));
      count.textContent = kids.length + " object" + (kids.length === 1 ? "" : "s"); right.textContent = n.bin ? "regrets" : n.type || "My Computer"; main.scrollTop = 0; drawSide(n, kids);
    }
    function file(k, n) {
      const v = view || n.view || "icons", thumb = v === "thumbs", s = thumb ? 48 : v === "list" ? 16 : 32;
      const src = isImg(k.icon) ? (v === "list" && k.icon16) || k.icon : icon(k.icon, s), kidsThumb = thumb && k.children && k.view === "thumbs" ? k.children().slice(0, 4).map((x) => x.thumb).filter(Boolean) : null;
      const pic = thumb && k.thumb ? el("span.th", el("img", { src: k.thumb, alt: "", loading: "lazy", draggable: false })) : kidsThumb && kidsThumb.length ? el("span.th.fold", kidsThumb.map((t) => el("img", { src: t, alt: "", loading: "lazy", draggable: false }))) : el("span" + (thumb ? ".th" : ".fi"), el("img", { src, width: s, height: s, alt: "", draggable: false }), k.shortcut && v !== "list" && !thumb ? el("img.sc", { src: "assets/icons/shortcut.png", alt: "" }) : null);
      const f = el("button.file", { type: "button", title: k.caption || k.link || "" }, pic, el("span.fn", k.name, thumb && k.caption ? null : null), v === "list" ? [el("span.fs", k.size || (k.children ? "" : "1 KB")), el("span.ft", k.type || "File")] : v === "icons" && !Izz.isMobile() ? el("small", k.type) : null);
      let touch = false; f.addEventListener("pointerdown", (e) => { touch = e.pointerType !== "mouse"; });
      f.addEventListener("click", (e) => { $$(".file.sel", main).forEach((x) => x.classList.remove("sel")); f.classList.add("sel"); sel = k; count.textContent = k.name; drawSide(n, null, k); if (touch || e.detail === 0) { if (!n.bin) openNode(k); else msg({ title: k.name, text: `${k.type}, ${k.size}\ndeleted from ${k.where}`, image: icon(k.icon, 32), buttons: ["Restore", "Open", "leave it"] }).then((b) => (b === 0 ? k.restore() : b === 1 && openNode(k))); } });
      f.addEventListener("dblclick", () => { if (!touch || n.bin) openNode(k); });
      f.addEventListener("contextmenu", (e) => { e.preventDefault(); e.stopPropagation(); f.click(); Izz.menu(e.clientX, e.clientY, n.bin ? [{ label: "Restore", bold: true, fn: k.restore }, { label: "Open", fn: () => openNode(k) }, "-", { label: "Delete forever", fn: () => forever(k) }] : [{ label: "Open", bold: true, fn: () => openNode(k) }, k.link ? { label: "Copy link", fn: () => Izz.copy(k.link) } : null, "-", { label: "Properties", fn: () => msg({ title: k.name + " Properties", text: `Type: ${k.type}\nSize: ${k.size || "tiny"}${k.caption ? "\nNotes: " + k.caption : ""}`, image: isImg(k.icon) ? k.icon : icon(k.icon, 32) }) }]); });
      return f;
    }
    const forever = (k) => msg({ title: "Confirm File Delete", text: `delete "${k.name}" FOREVER forever?`, icon: "warning", buttons: ["yes", "no"] }).then((b) => { if (b === 0) msg({ title: "Recycle Bin", text: "it came back.\nthey always come back.", icon: "recycle-bin-full" }); });
    function drawSide(n, kids, k) {
      if (kids) side._n = kids; const items = side._n || [];
      const tasks = n.bin ? [lk("recycle-bin-empty", "Empty the Recycle Bin", () => msg({ title: "Recycle Bin", text: `are u sure u want to permanently delete these ${items.length} mistakes?`, icon: "warning", buttons: ["Yes", "No"] }).then((b) => b === 0 && msg({ title: "Recycle Bin", text: "izz is emotionally attached to them.\nrequest denied.", icon: "error" }))), k ? lk("windows-update", "Restore this item", k.restore) : null, k ? lk("windows-explorer", "Open this item", () => openNode(k)) : null]
        : n === Izz.fs.pictures || trail.includes(Izz.fs.pictures) ? [items.some((i) => i.thumb) ? lk("my-pictures", "View as a slide show", () => { const f = items.find((i) => i.thumb); f.open(); setTimeout(() => Izz.emit("slideshow"), 250); }) : null, lk("digital-recorder", "Turn on IzzCam", () => Izz.open("izzcam")), lk("paint", "Draw me one", () => Izz.open("paint"))]
        : n === Izz.fs.socials ? [lk("messenger", "Talk to me on MSN", () => Izz.open("msn")), lk("repertoire", "Sign my guestbook", () => Izz.open("guestbook"))]
        : n === Izz.fs.games ? [lk("control-panel", "High scores", () => scores()), lk("key", "Little Secrets", () => Izz.open("secrets"))]
        : [lk("system-info", "View system information", () => Izz.open("about")), lk("control-panel", "Change a setting", () => Izz.open("control"))];
      const places = [["computer", "this-computer", "My Computer"], ["pictures", "my-pictures", "My Pictures"], ["socials", "internet-hearts", "My Socials"], ["bin", "recycle-bin-full", "Recycle Bin"]].filter((p) => Izz.fs[p[0]] !== n).map((p) => lk(p[1], p[2], () => (p[0] === "bin" ? Izz.open("bin") : go(Izz.fs[p[0]], true))));
      const d = k || n; side.replaceChildren(task(n.bin ? "Recycle Bin Tasks" : n === Izz.fs.pictures ? "Picture Tasks" : n === Izz.fs.games ? "Game Tasks" : "Little Tasks", tasks.filter(Boolean)), task("Other Places", places), task("Details", [el("b", d.name), el("p", d.type || ""), d.where ? el("p", "Deleted from: " + d.where) : null, d.size ? el("p", "Size: " + d.size) : null, d.caption || d.note ? el("p", "“" + (d.caption || d.note) + "”") : null].filter(Boolean), ".det"));
    }
    function scores() { const s = store.get("scores", {}); msg({ title: "High Scores", text: `minesweeper: ${s.mines ? s.mines + " seconds" : "nobody yet"}\nmemory match: ${s.memory ? s.memory + " moves" : "nobody yet"}\nstar catcher: ${s.catch || "nobody yet"}\n\n(these are all u. it's ur browser)`, icon: "solitaire" }); }
    draw(); return w;
  }
  const size = { computer: [620, 440], socials: [600, 430], pictures: [640, 470], games: [520, 360], bin: [600, 420] };
  Object.keys(size).forEach((id) => Izz.app(id, { open: (args) => explorer(id, Izz.fs[id], size[id], args) }));
})();
