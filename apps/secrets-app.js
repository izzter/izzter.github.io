/* secrets-app.js — Izz's Little Secrets (the achievement list) */
(function () {
  "use strict";
  const { el, icon } = Izz;
  Izz.app("secrets", { open() {
    const list = el("div.sunk.sec-l"), bar = el("i"), n = el("b"); let off; const w = Izz.win({ id: "secrets", title: "Izz's Little Secrets", icon: "key", w: 430, h: 480, minW: 300, minH: 280, remember: true, content: el("div.fillcol.sec", el("div.sec-h", el("img", { src: "assets/gifs/glitter-heart.gif", width: 48, alt: "" }), el("div", el("p", "things u've found while being nosy: ", n), el("div.prog", bar))), list, el("div.dlg-foot", el("button.btn", { type: "button", onclick: () => w.close() }, "Close"))), onClose: () => off && off() }); if (w.reused) return w;
    function draw() { const g = Izz.store.get("secrets", {}), c = Izz.secretCount(), T = Izz.SECRETS.length; n.textContent = `${c} of ${T}`; bar.style.width = (c / T) * 100 + "%"; list.replaceChildren(...(c === T ? [el("button.sec-i.win", { type: "button", onclick: () => Izz.open("finale") }, el("img", { src: icon("hearts", 32), width: 32, height: 32, alt: "" }), el("div", el("b", "4 u.exe"), el("p", "u did it. click here <3")))] : []), ...[...Izz.SECRETS].sort((a, b) => !!g[b.id] - !!g[a.id]).map((s) => { const y = g[s.id]; return el("div.sec-i" + (y ? "" : ".no"), el("img", { src: icon(y ? s.icon : "lock", 32), width: 32, height: 32, alt: "" }), el("div", el("b", y ? s.name : "???"), el("p", y ? s.desc : s.hint))); })); }
    draw(); off = Izz.on("secret", draw); return w;
  } });
})();
