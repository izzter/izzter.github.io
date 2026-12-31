/* ============================================================
   ★  HI IZZ! THIS IS THE ONLY FILE YOU NEED TO EDIT  ★
   ============================================================

   Three tiny rules so nothing breaks:
     1. Keep the "quote marks" around your words.
     2. Keep the comma , at the end of each line.
     3. Want a " inside your text? Write it like this: \"

   Anything after // is just a note. The website ignores it.

   WHAT'S IN HERE (search for the word to jump to it):
     BASICS · MASCOT · ABOUT ME · LINKS · MUSIC · PICS · GAME · FOOTER
   ============================================================ */

const SITE = {

  /* ---------- BASICS ------------------------------------------
     Your name in the big puffy logo, and the text next to it.   */

  name: "izz",
  tabTitle: "izz ★ music + dj",
  tagline: "music producer, dj, professional femboy",
  intro: "Welcome to my corner of the internet. Press play, poke everything, take a cinnamon roll.",

  // The scrolling strip under the DJ deck. Add or remove as many as you like.
  ticker: [
    "welcome to my website",
    "new tunes live in the deck",
    "be nice or i will bite you",
    "there are 13 secrets hidden here",
    "drink some water",
  ],


  /* ---------- MASCOT ------------------------------------------
     YOUR CAT GOES HERE! Every slot is blank until you fill it.

     1. Draw it, save it as a PNG with a see-through background.
        Square is best, about 600 x 600.
     2. Upload it to the "pics" folder.
     3. Put the file name between the quotes, like:
          awake: "pics/cat.png",

     Only "awake" really matters. The others are extras.          */

  mascot: {
    name: "",     // your cat's name, used in the pop-up messages

    awake: "",    // sits on the DJ deck, bobs to the music, can be petted
    asleep: "",   // shows when nobody touches anything for 30 seconds
    game: "",     // the player in the mini game (blank = mini you on a cloud)
    icon: "",     // tiny picture in the browser tab (blank = a star)
  },


  /* ---------- ABOUT ME ---------------------------------------- */

  about: {
    photo: "pics/glasses.jpg",
    photoCaption: "it me",

    heading: "hi, i'm izz!",

    // Each "line" is its own paragraph. Add as many as you want.
    paragraphs: [
      "I'm 23, I'm a femboy on the internet, and I make music and DJ.",
      "This is where I keep everything: my tunes, my socials and my pics.",
      "Have a look around, and click on things that look like they shouldn't be clickable.",
    ],

    // The little fact list. Format: ["label", "answer"],
    facts: [
      ["name", "izz"],
      ["age", "23"],
      ["job", "producer + dj"],
      ["species", "femboy"],
    ],

    // Little bubbles of stuff you're into.
    // (I guessed these from your posters and pics, so change them!)
    loves: ["madoka magica", "kingdom hearts", "skating", "fluffy hats", "plushies", "purple LEDs"],
  },


  /* ---------- LINKS -------------------------------------------
     Paste your link between the quotes after  url:
     If url is empty ("") the button says "coming soon".

     To ADD one:    copy a whole { ... }, line and change it.
     To REMOVE one: delete its whole { ... }, line.
     To REORDER:    move the lines around.

     icon can be any of these:
       instagram tiktok x twitch youtube soundcloud spotify bandcamp
       discord applemusic mixcloud beatport kofi patreon bluesky
       tumblr threads snapchat facebook github steam mail star

     For an email button use:  url: "mailto:you@example.com"      */

  links: [
    { name: "SoundCloud", note: "tracks + mixes",      icon: "soundcloud", url: "" },
    { name: "Spotify",    note: "stream my stuff",     icon: "spotify",    url: "" },
    { name: "Instagram",  note: "pics",                icon: "instagram",  url: "" },
    { name: "TikTok",     note: "silly little videos", icon: "tiktok",     url: "" },
    { name: "YouTube",    note: "sets + videos",       icon: "youtube",    url: "" },
    { name: "Twitch",     note: "live sets",           icon: "twitch",     url: "" },
    { name: "Discord",    note: "come hang out",       icon: "discord",    url: "" },
    { name: "X",          note: "thoughts, sadly",     icon: "x",          url: "" },
  ],


  /* ---------- MUSIC -------------------------------------------
     THE EASY WAY: put mp3 files in the "music" folder on GitHub.
     That's it. The site finds them by itself (give it a minute or
     two after uploading, and up to 10 minutes for repeat visitors).

     The song name comes from the file name, so
       "my cool song.mp3"  shows up as  my cool song

     OPTIONAL: list songs below if you want to pick the ORDER or
     give one a nicer title. Listed songs always come first.
     The file name must match EXACTLY, including CAPITALS.

     The two demos are placeholders. To get rid of them, delete the
     two lines below AND the two files in the music folder.       */

  music: {
    artist: "izz",

    songs: [
      { file: "cloud_nap_demo.mp3",   title: "cloud nap (demo)",   artist: "placeholder tune" },
      { file: "icing_sugar_demo.mp3", title: "icing sugar (demo)", artist: "placeholder tune" },
    ],

    // true = find new songs in the music folder automatically.
    // This needs your GitHub repository to be PUBLIC.
    autoFind: true,

    // Leave these empty for a normal yourname.github.io address.
    // ONLY fill them in if you use your own domain (like izz.com).
    githubUser: "",
    githubRepo: "",
  },


  /* ---------- PICS --------------------------------------------
     Put pictures in the "pics" folder, then add a line here.     */

  pics: [
    { file: "pics/paws.jpg",     caption: "rawr" },
    { file: "pics/dress.jpg",    caption: "fit check" },
    { file: "pics/purple.jpg",   caption: "led hours" },
    { file: "pics/mirror.jpg",   caption: "mirror check" },
    { file: "pics/plushies.jpg", caption: "the lads" },
    { file: "pics/glasses.jpg",  caption: "good hair day" },
  ],


  /* ---------- GAME --------------------------------------------
     Make it easier or harder!                                    */

  game: {
    hearts: 3,        // lives you start with
    speed: 1,         // 1 = normal, 0.7 = chill, 1.5 = chaos
    secretScore: 40,  // score needed to unlock the game secret
  },


  /* ---------- FOOTER ------------------------------------------ */

  footer: {
    text: "made with icing sugar by izz",
    // The tiny retro badges
    badges: ["made with icing", "best viewed with snacks", "cat approved", "100% femboy"],
  },

};
