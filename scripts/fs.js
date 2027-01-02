/* fs.js — the pretend hard drive. every folder window reads from here.
   node: { name, icon, children | open(), type, size } */
(function () {
  "use strict";
  const { config: C, store, msg, sound, pick } = Izz;
  const app = (id, name, args) => ({ name: name || Izz.apps[id].title, icon: Izz.apps[id].icon, type: "Shortcut", shortcut: true, open: () => Izz.open(id, args) });
  const txt = (name, file) => ({ name, icon: "text", type: "Text Document", size: "1 KB", open: () => Izz.open("notepad", { file: file || name }) });
  const say = (name, icon, text, o = {}) => ({ name, icon, type: o.type || "Application", size: o.size, open: () => msg({ title: name, text, icon: o.icon || icon, buttons: o.buttons, sound: o.sound }) });
  const isVid = (f) => /\.(mp4|webm|mov|m4v)$/i.test(f);
  const pic = (it, list, i) => ({ name: it.name || it.file.split("/").pop(), icon: isVid(it.file) ? "movie-file" : /\.gif$/i.test(it.file) ? "movie-file" : "photo-file", type: isVid(it.file) ? "Video Clip" : /\.gif$/i.test(it.file) ? "GIF Image" : "JPEG Image", thumb: it.thumb || (isVid(it.file) ? "" : it.file), caption: it.caption, open: () => Izz.open("viewer", { list, index: i }) });
  const album = (a) => ({ name: a.name, icon: "folder-close", type: "File Folder", view: "thumbs", note: a.note, children: () => a.items.map((it, i) => pic(it, a.items, i)) });

  const fine = [{ file: "assets/images/cutouts/izz-mirror.webp", name: "okay fine.png", thumb: "assets/images/cutouts/izz-mirror.webp", caption: "okay FINE. hi. u found me. happy now? :3" }];
  const dont = { name: "definitely don't open this", icon: "folder-close", type: "File Folder", children: () => [{ name: "i said don't", icon: "folder-close", type: "File Folder", children: () => [{ name: "STOP", icon: "folder-close", type: "File Folder", children: () => [{ name: "ur so annoying", icon: "folder-close", type: "File Folder", view: "thumbs", onEnter: () => Izz.secret("folder"), children: () => fine.map((f, i) => pic(f, fine, i)) }, txt("legal warning.txt")] }] }] };

  const FS = (Izz.fs = {});
  FS.pictures = { name: "My Pictures", icon: "my-pictures", type: "File Folder", view: "thumbs", children: () => [...C.albums.filter((a) => !a.hidden).map(album), dont] };
  FS.socials = { name: "My Socials", icon: "internet-hearts", type: "File Folder", note: "click one to go say hi!", children: () => C.socials.filter((s) => !s.hidden).map((s) => ({
    name: s.name, icon: /[/.]/.test(s.icon) ? s.icon : `assets/icons/social/${s.icon}-48.png`, icon16: /[/.]/.test(s.icon) ? s.icon : `assets/icons/social/${s.icon}-16.png`, type: "Internet Shortcut", shortcut: true, link: Izz.safeUrl(s.url),
    open: () => { const u = Izz.safeUrl(s.url); if (u) window.open(u, "_blank", "noopener"); else msg({ title: s.name, text: `izz hasn't put the ${s.name} link here yet.\nthey got distracted by something shiny. check back soon!`, icon: "internet", image: `assets/icons/social/${s.icon}-32.png` }); }
  })) };
  FS.games = { name: "Games", icon: "controller", type: "File Folder", children: () => [app("mines"), app("memory"), app("pet"), app("catch"), { name: "overwatch.lnk", icon: "forbidden", type: "Shortcut", shortcut: true, open: () => msg({ title: "overwatch.lnk", text: "not now. if i open it i won't come back for six hours.", icon: "forbidden" }) }] };

  FS.bonzi = { name: "definitely not spyware", icon: "folder-close", type: "File Folder", children: () => [{ name: "bonzibuddy.exe", icon: "windows-narrator", type: "Application", size: "∞ KB", open: () => Izz.bonzi && Izz.bonzi() }, say("readme (legal).txt", "text", "bonzibuddy was retired in 2004.\nthis one is just izz in a hat.", { type: "Text Document", icon: "about" })] };
  const C_DRIVE = { name: "Local Disk (C:)", icon: "disk-drive", type: "Local Disk", size: "4.2 GB (4.1 is lip gloss)", children: () => [
    { name: "Program Files", icon: "folder-close", type: "File Folder", children: () => [
      FS.bonzi,
      { name: "toolbars (37)", icon: "folder-close", type: "File Folder", children: () => ["Ask Izz Toolbar", "Free Smileys Deluxe", "CoolWebGlitter", "Weather Bug (an actual bug)", "Toolbar Toolbar"].map((n) => say(n + ".exe", "program-window", `${n} is already installed.\nit has always been installed.`)) },
      { name: "FINAL FANTASY XIV", icon: "folder-close", type: "File Folder", children: () => [say("glamour_dresser.exe", "user-account", "glamour dresser is full (800/800).\nplease discard a hat.\n\n...izz will not be discarding a hat.", { icon: "warning" }), say("savage_raiding.exe", "forbidden", "this program has never been opened.", { icon: "about" })] },
      { name: "WinHonk 2.91", icon: "folder-close", type: "File Folder", children: () => [{ name: "honk.exe", icon: "windows-catalog", type: "Application", size: "1 honk", open: () => Izz.open("honkcam") }, { name: "uninstall.exe", icon: "delete", type: "Application", open: () => { sound("honk"); msg({ title: "uninstall.exe", text: "WinHonk cannot be uninstalled.\nhonk.", icon: "error", sound: false }); } }] }
    ] },
    { name: "WINDOWS", icon: "folder-close", type: "System Folder", note: "these files are hidden.\nthis folder contains files that keep izz working properly. don't modify its contents pls", children: () => [say("explorer.exe", "windows-explorer", "ur already in it, silly"), { name: "system32", icon: "folder-close", type: "File Folder", children: () => [say("gloss32.dll", "dynamic-link-library", "gloss32.dll is holding the whole website together.\nplease put it down.", { icon: "warning" }), say("glitter.sys", "dynamic-link-library", "glitter.sys cannot be removed from anything. ever.", { icon: "warning" }), { name: "cmd.exe", icon: "command-line", type: "Application", open: () => Izz.open("cmd") }] }, app("paint", "mspaint.exe"), app("mines", "winmine.exe")] },
    { name: "My Documents", icon: "my-documents", type: "File Folder", children: () => FS.documents.children() },
    say("AUTOEXEC.BAT", "program-window", "@echo off\nset HAIR=fluffy\nset SHY=on\nif friend set SHY=off", { type: "MS-DOS Batch File", icon: "command-line" })
  ] };
  FS.documents = { name: "My Documents", icon: "my-documents", type: "File Folder", children: () => [Object.assign({}, FS.pictures), app("music", "My Music"), ...["readme.txt", "things i like.txt", "important passwords.txt", "world domination plans.txt", "diary.txt", "do not read.txt"].map((n) => txt(n)), { name: "secret diary.txt", icon: "lock", type: "Text Document (locked)", open: () => Izz.open("notepad", { file: "secret diary.txt" }) }] };
  FS.computer = { name: "My Computer", icon: "this-computer", type: "System", children: () => [C_DRIVE, { name: "lip gloss (D:)", icon: "dvd-drive", type: "CD Drive", open: () => msg({ title: "D:\\ is not accessible", text: "please insert a lip gloss into drive D:", icon: "error", buttons: ["Retry", "Cancel"] }).then((b) => { if (b === 0) msg({ title: "D:\\", text: "...thank u. mwah. looks so good on me.", icon: "hearts" }); }) }, { name: "3½ Floppy (A:)", icon: "floppy-disk-drive", type: "3½-Inch Floppy Disk", open: () => msg({ title: "A:\\", text: "this floppy contains one (1) low quality jpeg of a bunny\nand it's for me. not u.", icon: "floppy-disk-drive" }) }, FS.documents, FS.pictures, FS.socials, app("control")] };

  /* ---------- recycle bin ---------- */
  const restored = () => store.get("restored", []);
  const BIN = [
    { name: "my dignity.exe", icon: "user-account", type: "Application", size: "0 KB", where: "C:\\Izz", text: "file size: 0 KB.\nit was like that when i deleted it.", on: () => Izz.dignity() },
    { name: "sleep_schedule.zip", icon: "cabinet", type: "Compressed Folder", size: "8 hrs", where: "C:\\Health", text: "the archive is corrupt.\nlast successful sleep: 11 march 2019", on: () => msg({ title: "sleep_schedule.zip", text: "restored!\n\n...it's already broken again. that was quick.", icon: "error" }) },
    { name: "normal behaviour.dll", icon: "dynamic-link-library", type: "Application Extension", size: "???", where: "C:\\WINDOWS\\system32", text: "izz.exe has been running fine without this file since birth.\nrestoring it may cause problems.", on: () => setTimeout(Izz.bluescreen, 700) },
    { name: "competitive rank.txt", icon: "text", type: "Text Document", size: "1 KB", where: "C:\\Overwatch", file: "competitive rank.txt", on: () => msg({ title: "competitive rank.txt", text: "u brought it back?? i was trying to forget.\nit has been placed on the desktop for everyone to see. thanks.", icon: "warning" }), desk: true },
    { name: "embarrassing_selfie.jpg", icon: "photo-file", type: "JPEG Image", size: "2 cringe", where: "C:\\Camera", open: () => Izz.open("viewer", { list: [{ file: "assets/images/embarrassing-selfie.jpg", caption: "WHO took this. (me. i took this.)" }], index: 0 }), on: () => msg({ title: "Izz says...", text: "no no no no no put it BACK", icon: "butterfly", sound: "critical" }), desk: true },
    { name: "final_FINAL_actual_final.psd", icon: "bitmap-file", type: "PSD File", size: "900 MB", where: "C:\\art", text: "412 layers. 409 of them are called \"Layer 1 copy\".", on: () => { Izz.secret("wallpaper"); Izz.state.wallOverride = null; Izz.set("wallpaper", "secret-izz"); msg({ title: "secret wallpaper recovered!", text: "oh my god i forgot about this one.\nit's in control panel > display now too, if u want it back later <3", icon: "bitmap-file", sound: "tada" }); } },
    { name: "red_nose.bak", icon: "file", type: "BAK File", size: "1 nose", where: "C:\\Clown", text: "backup nose. for emergencies.", on: () => { Izz.clownMode(true); } },
    { name: "gym_membership.pdf", icon: "file", type: "PDF File", size: "£19.99/mo", where: "C:\\Lies", text: "opened once. january.", on: () => msg({ title: "gym_membership.pdf", text: "this file refuses to be restored.\nhonestly? respect.", icon: "error" }), stay: true }
  ];
  Izz.BIN = BIN;
  FS.bin = { name: "Recycle Bin", icon: "recycle-bin-full", type: "System Folder", bin: true, children: () => BIN.filter((b) => !restored().includes(b.name)).map((b) => ({ ...b, open: b.open || (b.file ? () => Izz.open("notepad", { file: b.file }) : () => msg({ title: b.name, text: b.text, icon: b.icon })), restore: () => Izz.restoreFile(b) })) };
  Izz.restoreFile = function (b) {
    sound("recycle", 0.4); if (!b.stay) { const r = restored(); if (!r.includes(b.name)) { r.push(b.name); store.set("restored", r); } }
    Izz.emit("fs"); b.on && b.on();
  };
  Izz.rebin = (name) => { store.set("restored", restored().filter((n) => n !== name)); sound("recycle", 0.4); Izz.emit("fs"); };
  Izz.restoredOnDesk = () => BIN.filter((b) => b.desk && restored().includes(b.name));

  /* my dignity.exe: twelve seconds of professionalism */
  Izz.dignity = async function () {
    const S = Izz.state; if (S.dignified) return; S.dignified = true; Izz.secret("dignity");
    S.themeOverride = "serious"; S.wallOverride = "bliss-original"; document.documentElement.classList.add("serious"); Izz.applySettings(); sound("startup", 0.4);
    Izz.buddySay && Izz.buddySay("Good evening. I am Izz. Please find my CV attached.", 5000);
    await Izz.wait(12000); const n = msg({ title: "my dignity.exe", text: "my dignity.exe has stopped responding.\nit has been moved back to the recycle bin.", icon: "error", buttons: ["phew"] });
    S.themeOverride = S.wallOverride = null; document.documentElement.classList.remove("serious"); Izz.applySettings(); S.dignified = false; Izz.rebin("my dignity.exe"); await n;
  };
})();
