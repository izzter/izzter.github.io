/* control.js — Control Panel: theme, wallpaper, cursor, sounds, glitter, motion, reset */
(function () {
  "use strict";
  const { el, $, $$, settings: S, set, store, msg, sound, icon } = Izz; let powers = 0;
  Izz.app("control", { open({ tab } = {}) {
    const page = el("div.tabpage"), TABS = [["display", "Wallpaper"], ["themes", "Themes"], ["cursors", "Cursors"], ["stuff", "Sound & Sparkle"], ["reset", "Reset"]]; let cur = tab || "display";
    const bar = el("div.tabs", { role: "tablist" }, TABS.map(([k, t]) => el("button.tab", { type: "button", role: "tab", "data-k": k, onclick: () => { cur = k; draw(); } }, t)));
    const w = Izz.win({ id: "control", title: "Control Panel - Display Properties", icon: "display-settings", w: 420, h: 480, minW: 330, minH: 380, content: el("div.fillcol", bar, page, el("div.dlg-foot", el("button.btn", { type: "button", onclick: () => w.close() }, "OK"))) }); if (w.reused) { if (tab) { w.close(); return Izz.open("control", { tab }); } return w; }
    const ck = (k, label, note, inv) => { const i = el("input", { type: "checkbox" }); i.checked = inv ? !S[k] : !!S[k]; i.addEventListener("change", () => { set(k, inv ? !i.checked : i.checked); if (k === "sounds" && i.checked) sound("ding"); }); return el("label.ck", i, el("span", label, note ? el("small", " " + note) : null)); };
    const radio = (name, opts, val, fn) => opts.map(([k, l, pic]) => { const i = el("input", { type: "radio", name }); i.checked = val === k; i.addEventListener("change", () => fn(k)); return el("label.ck", i, pic || null, l); });
    const monitor = (src) => { const scr = el("div.mon-s", { style: { backgroundImage: `url("${src}")` } }); return el("div.mon", scr, el("button.mon-p", { type: "button", "aria-label": "monitor power button", onclick: () => { scr.classList.toggle("off"); sound("click"); if (++powers % 5 === 0) msg({ title: "Monitor", text: "stop turning my monitor on and off.\nit's shy.", icon: "display" }); } })); };
    const src = () => { const k = S.wallpaper || Izz.THEMES[S.theme].wall; return k === "my-painting" ? store.get("painting", "") : `assets/wallpapers/${k}.jpg`; };
    const P = {
      display() {
        const list = el("div.sunk.wlist", { role: "listbox" }, [...Izz.WALLS, ...(Izz.hasSecret("wallpaper") ? [["secret-izz", "final_FINAL_actual_final"]] : []), ...(store.get("painting") ? [["my-painting", "My painting"]] : [])].map(([k, n]) => el("button" + (S.wallpaper === k ? ".on" : ""), { type: "button", role: "option", "aria-selected": String(S.wallpaper === k), onclick: () => { set("wallpaper", k); draw(); } }, el("img", { src: icon(k === "my-painting" ? "paint" : "bitmap-file"), width: 16, height: 16, alt: "" }), n)));
        const fit = el("select.field", [["fill", "Stretch"], ["tile", "Tile"], ["center", "Center"]].map(([k, n]) => el("option", { value: k, selected: S.fit === k }, n))); fit.addEventListener("change", () => set("fit", fit.value));
        return [monitor(src()), el("p", "Background:"), el("div.wrow", list, el("label", "Position:", el("br"), fit))];
      },
      themes: () => [el("fieldset", el("legend", "theme"), radio("th", Object.keys(Izz.THEMES).map((k) => [k, Izz.THEMES[k].name, el("i.sw.sw-" + k)]), S.theme, (k) => { set("theme", k); sound("menu"); })), el("p", "the wallpaper changes to match unless u picked ur own.")],
      cursors: () => [el("fieldset", el("legend", "pointer"), radio("cu", [["xp", "Windows XP classic", "xp-default"], ["pink", "Pink XP", "pink-default"], ["star", "Glitter star", "star"], ["system", "Whatever u normally use", null]].map(([k, n, p]) => [k, n, p ? el("img", { src: `assets/cursors/${p}.png`, width: 32, height: 32, alt: "" }) : el("i", { style: { width: "32px" } })]), S.cursor, (k) => set("cursor", k))), el("p", "(u need a mouse to see these)")],
      stuff: () => [el("fieldset", el("legend", "noises"), ck("sounds", "Interface sounds")), el("fieldset", el("legend", "sparkles"), ck("glitter", "Glitter effects"), ck("calm", "Reduced motion", "(stops the moving stuff)")), el("fieldset", el("legend", "company"), ck("buddy", "IzzBuddy on the desktop"), ck("balloons", "Silly little notifications"))],
      reset: () => [el("fieldset", el("legend", "desktop layout"), el("p", "puts all the icons and windows back where i left them."), el("button.btn", { type: "button", onclick: () => { store.del("icons"); store.del("geo"); Izz.drawIcons(); Izz.buddyPlace && Izz.buddyPlace(); msg({ title: "Control Panel", text: "all tidy!! :3", icon: "desktop" }); } }, "Reset desktop layout")), el("fieldset", el("legend", "everything"), el("p", "forgets ur settings, notes, high scores and every secret u found. only in this browser."), el("button.btn", { type: "button", onclick: () => msg({ title: "are u sure", text: "this deletes EVERYTHING u did here.\nsecrets too. i won't remember u :(", icon: "warning", buttons: ["forget me", "nvm"] }).then((b) => { if (b === 0) { store.clearAll(); location.reload(); } }) }, "Forget everything"))]
    };
    function draw() { $$(".tab", bar).forEach((t) => { const on = t.dataset.k === cur; t.classList.toggle("on", on); t.setAttribute("aria-selected", String(on)); }); page.replaceChildren(...P[cur]()); }
    draw(); return w;
  } });
})();
