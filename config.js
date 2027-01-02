/* ════════════════════════════════════════════════════════════════
   ♡  config.js  —  everything you'd want to change lives in here  ♡
   ----------------------------------------------------------------
   - text goes in "quotes". if your text has a " in it, write \"
   - keep the commas at the end of lines
   - hide almost anything by adding   hidden: true
   - if the site goes blank after an edit, you probably dropped a
     comma or a quote. undo it & try again <3
   ════════════════════════════════════════════════════════════════ */
window.CONFIG = {

  /* ───────── who u are ───────── */
  displayName: "Izz ♡",
  shortName: "Izz",
  profilePicture: "assets/images/avatar.jpg",
  loginPicture: "assets/images/avatar-login.jpg",
  // where your nose is in the profile picture (% from left, % from top, size %). for honking.
  nose: { x: 56, y: 62, size: 17 },

  siteUrl: "https://izzter.github.io/",   // used by the "link to me" button

  tagline: "\"certified clown, uncertified everything else\"",
  details: ["soft alternative femboy", "computer science nerd", "aspiring dj", "the internet"],

  bio: [
    "haiii i'm izz :3",
    "computer nerd, occasional clown, professional attention seeker and aspiring internet angel. i play mercy like a dps and spend considerably too much time deciding what to wear in ffxiv.",
    "welcome to my silly little corner of the internet <3"
  ],
  whoIdLikeToMeet: "other people who still think about msn messenger. anyone who will look at my ffxiv outfits and say \"wow\". bonzibuddy (professionally).",

  // mood + status. one is picked at random on every visit
  moods: [
    { text: "silly",      face: "smile-with-tongue-out" },
    { text: "sleepy",     face: "sleepy-smile" },
    { text: "pretty",     face: "embarrassed-smile" },
    { text: "honking",    face: "party-smile" },
    { text: "gamer",      face: "nerd-smile" },
    { text: "needs attention", face: "hot-smile" }
  ],
  statusMessages: [
    "fluffing my hair, brb",
    "deciding what to wear in ffxiv (day 4)",
    "being so normal right now",
    "installing another toolbar",
    "honk-uuu honk-uuu",
    "learning to beatmatch. please be patient with me",
    "pretending to do coursework",
    "it's not a phase it's a lifestyle <3",
    "one more game then bed (lying)"
  ],
  // little tray balloons that pop up now and then
  trayMessages: [
    ["izz.exe", "izz has been perceived. recovering..."],
    ["low battery", "izz is at 4%. please apply compliments."],
    ["new hardware found", "a cute visitor (it's u)"],
    ["updates are ready", "17 new lip glosses are ready to install."],
    ["your computer might be at risk", "of being too pink. no action needed."],
    ["wireless network", "connected to: pretty fly for a wifi"],
    ["reminder", "drink some water. monster is not water. i checked."],
    ["psst", "some things on this desktop do stuff if u poke them."]
  ],

  interests: [
    { title: "General",  text: "computers (pink), stars, hearts, cute accessories, fluffy hair, alt fashion, staying up too late, cinnamoroll, making my desktop look like this" },
    { title: "Music",    text: "Ayesha Erotica, Slayyyter, Hannah Diamond, Charli XCX, and basically anything that sounds like a pink flip phone" },
    { title: "Games",    text: "Final Fantasy XIV (dress-up game with optional bosses), Overwatch (mercy, dps), minesweeper" },
    { title: "Heroes",   text: "whoever invented glitter gifs" },
    { title: "Skills",   text: "css, eyeliner, honking, being a little bit annoying on purpose" }
  ],

  favouriteSong: { title: "Vacation Bible School", artist: "Ayesha Erotica", note: "on repeat. do not ask how many times." },

  // friends! leave empty [] to show the "no friends yet lol" version
  // { name: "bestie", image: "assets/images/bestie.jpg", url: "https://..." }
  friends: [],

  // blinkies + stamps on the profile (files in assets/gifs/blinkies and assets/gifs/stamps)
  blinkies: ["certified-clown", "femboy-exe", "mercy-main-dps", "glam-is-endgame", "i-3-cinnamoroll", "honk-uuu", "fueled-by-monster", "y2k-pop-4ever", "shy-but-3", "bonzi-survivor", "fluffy-hair-club", "aspiring-dj"],
  stamps: ["honk", "paws", "cam", "monster", "phone", "fluff", "bow"],
  // 88x31 buttons (assets/gifs/buttons). add a url to make one a link
  buttons: [
    { file: "strawberry" }, { file: "imissxp" }, { file: "besteyes" }, { file: "forever_online" },
    { file: "notepad4" }, { file: "got_html" }, { file: "akageobutton2" }, { file: "hasmile" },
    { file: "800x600" }, { file: "copy_floppy" }, { file: "digby88" }, { file: "web11badge" },
    { file: "html_learn_it_today" }, { file: "best_viewed_with_monitor" }, { file: "forteahouse" }, { file: "magic" }
  ],

  /* ───────── my socials ─────────
     paste your links between the quotes in url.
     reorder = move the line. rename = change name. hide = hidden: true.
     icon can be a name from assets/icons/social/ or any image path */
  socials: [
    { name: "Reddit",     icon: "reddit",     url: "https://www.reddit.com/u/Automatic_Chef5769/s/6yk2NXmCyy" },
    { name: "Twitter",    icon: "twitter",    url: "https://x.com/_izzter?s=11" },
    { name: "Instagram",  icon: "instagram",  url: "https://www.instagram.com/izzterrr?cnvx=M2oxOXBrbmJtaWpq&utm_source=qr" },
    { name: "Bluesky",    icon: "bluesky",    url: "" },
    { name: "Discord",    icon: "discord",    url: "https://discord.com/users/666342793068675074" },
    { name: "Twitch",     icon: "twitch",     url: "https://twitch.tv/pierotteow" },
    { name: "TikTok",     icon: "tiktok",     url: "https://tiktok.com/@izzter4" },
    { name: "YouTube",    icon: "youtube",    url: "https://youtube.com/@izzychka" },
    { name: "GitHub",     icon: "github",     url: "https://github.com/lilacruntime" },
    { name: "Throne",     icon: "throne",     url: "https://throne.com/izzter" },
    { name: "SoundCloud", icon: "soundcloud", url: "https://on.soundcloud.com/0oxzZjPO3tdG06iuBc" },
    { name: "my other website", icon: "assets/icons/48/web-page.png", url: "", hidden: true }
  ],

  /* ───────── my music ─────────
     1. put your .mp3 in the /music folder   2. add a line here. that's it.
     songs whose file isn't there yet are skipped, so nothing breaks */
  music: {
    skin: "assets/izz-pink.wsz",          // any classic winamp .wsz skin works here
    autoOpen: true,                        // open the player when the desktop loads (never autoplays)
    playlist: [
      { title: "Vacation Bible School", artist: "Ayesha Erotica", file: "music/vacation-bible-school.mp3", art: "" },
      { title: "placeholder jingle (pls replace me)", artist: "izz.exe", file: "music/placeholder-jingle.mp3", art: "assets/images/avatar.jpg" }
    ]
  },

  /* ───────── my pictures ─────────
     each album is a folder. photos go in assets/images, gifs in assets/gifs,
     videos (.mp4/.webm) in assets/videos. caption is optional.
     thumb is optional too — without one it just uses the picture itself */
  albums: [
    { name: "selfies <3", items: [
      { file: "assets/images/hair-up.jpg",        thumb: "assets/images/thumbs/hair-up.jpg",        caption: "hair was doing something correct for once" },
      { file: "assets/images/wet-hair.jpg",       thumb: "assets/images/thumbs/wet-hair.jpg",       caption: "fresh out the shower, glasses immediately on" },
      { file: "assets/images/peace-sign.jpg",     thumb: "assets/images/thumbs/peace-sign.jpg",     caption: "nails were fresh so obviously" },
      { file: "assets/images/pom-poms.jpg",       thumb: "assets/images/thumbs/pom-poms.jpg",       caption: "me and my employees" },
      { file: "assets/images/big-bow.jpg",        thumb: "assets/images/thumbs/big-bow.jpg",        caption: "the collar arrived" }
    ]},
    { name: "outfits", items: [
      { file: "assets/images/bunny-shirt-fit.jpg", thumb: "assets/images/thumbs/bunny-shirt-fit.jpg", caption: "do u like my new shirt?" },
      { file: "assets/images/cinna-phone.jpg",     thumb: "assets/images/thumbs/cinna-phone.jpg",     caption: "fluffy hood season" },
      { file: "assets/images/big-bow.jpg",         thumb: "assets/images/thumbs/big-bow.jpg",         caption: "haunted victorian clown doll (compliment)" }
    ]},
    { name: "silly little videos", items: [
      { file: "assets/gifs/izzcam.gif",   thumb: "assets/images/thumbs/izzcam.jpg",   caption: "izzcam, live from my bedroom" },
      { file: "assets/gifs/paws.gif",     thumb: "assets/images/thumbs/paws.jpg",     caption: "paws at u" },
      { file: "assets/gifs/catclown.gif", thumb: "assets/images/thumbs/catclown.jpg", caption: "cat ears + clown nose = finished outfit" }
    ]},
    { name: "clown activities", items: [
      { file: "assets/gifs/honk.gif",     thumb: "assets/images/thumbs/honk.jpg",     caption: "getting ready for work" },
      { file: "assets/gifs/catclown.gif", thumb: "assets/images/thumbs/catclown.jpg", caption: "clown on break" }
    ]},
    { name: "ffxiv", note: "screenshots coming soon. i keep changing outfits before i can take one.", items: [] },
    { name: "miscellaneous", items: [
      { file: "assets/images/strawberry-dreams.jpg", thumb: "assets/images/thumbs/strawberry-dreams.jpg", caption: "pink. therefore mine." }
    ]}
    // "definitely don't open this" is added automatically, it's an easter egg (scripts/fs.js)
  ],

  /* ───────── msn messenger ───────── */
  msn: {
    personalMessage: "~*~ honk if u love me ~*~",
    contacts: [
      { name: "xX_bonzi_fan_2004_Xx", status: "away",    message: "brb dial up" },
      { name: "mum",                   status: "online",  message: "Is this thing working" },
      { name: "moogle postal service", status: "busy",    message: "kupo." },
      { name: "the toaster",           status: "offline", message: "" },
      { name: "me from the future",    status: "offline", message: "don't dye it. actually do" }
    ]
  },

  /* ───────── guestbook ─────────
     mode "local": entries are only saved in each visitor's own browser.
     mode "remote": GET endpoint -> [{name,message,icon,date}], POST endpoint <- same shape */
  guestbook: {
    mode: "local",
    endpoint: "",
    starterEntries: [
      { name: "Izz", icon: "embarrassed-smile", message: "first!! (it's my own guestbook it still counts)", date: "2006-08-14" }
    ]
  },

  /* ───────── visitor counter ─────────
     decorative by default & labelled that way. if you have a real counter api that
     returns {"count": 123} or plain text, put its address in url */
  counter: { url: "", decorativeStart: 20060 },

  /* ───────── desktop ───────── */
  // pink | black | blue | night
  defaultTheme: "pink",
  defaultWallpaper: "",       // empty = the theme's own wallpaper. or a name from assets/wallpapers, e.g. "tulips-pink"
  soundsOnByDefault: true,
  desktopCompanion: true,
  loginTransition: true,      // the login + loading bar when people press Enter

  // desktop icons, top to bottom. remove / reorder / rename freely.
  // or make your own: { label: "my blog", icon: "assets/icons/48/web-page.png", url: "https://..." }
  desktopShortcuts: [
    { app: "computer" },
    { app: "profile",   label: "My Profile" },
    { app: "socials" },
    { app: "pictures" },
    { app: "music" },
    { app: "msn" },
    { app: "notepad" },
    { app: "guestbook" },
    { app: "games" },
    { app: "paint" },
    { app: "control" },
    { app: "secrets" },
    { app: "bin" }
  ],

  // windows open when someone first arrives. the last one in the list ends up in front
  openOnArrival: ["profile", "msn", "izzcam", "socials"],
  openOnArrivalPhone: ["socials"]
};
