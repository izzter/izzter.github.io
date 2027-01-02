# izz's computer ♡

A pink Windows XP personal website. Plain HTML, CSS and JavaScript. No build step, no backend, no accounts.

- `index.html` is the landing page (the big collage)
- `desktop.html` is the desktop
- `config.js` is where you change things

## Put it online (GitHub Pages, free)

1. Make a new repository on GitHub and upload everything in this folder. Keep the folder structure.
2. **Delete `EASTER-EGGS.md` first** unless you want people to find the answers.
3. In the repo go to Settings > Pages, choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. Wait a minute or two. Your site is at `https://YOUR-NAME.github.io/YOUR-REPO/`.
5. Put that address in `siteUrl` in `config.js`. The "link 2 me" button uses it.

Neocities works too: upload the same files. (Free Neocities accounts limit some file types, including mp3.)

## Look at it on your own computer first

Double-clicking `index.html` mostly works, but browsers block the music player that way. For the full thing, open a terminal in this folder and run:

    python3 -m http.server

then go to `http://localhost:8000`.

## Changing things (all in `config.js`)

| I want to... | Edit |
|---|---|
| change my name, bio, tagline | `displayName`, `bio`, `tagline`, `details` |
| change my profile picture | `profilePicture`. If the nose moves, update `nose` too |
| change statuses, moods, pop-up messages | `statusMessages`, `moods`, `trayMessages` |
| **add my social links** | `socials`. Paste the link in `url: ""` |
| hide a social | add `hidden: true` to its line |
| reorder socials, songs, albums or icons | move the lines up or down |
| add a friend | `friends`: `{ name: "bestie", image: "assets/images/bestie.jpg", url: "https://..." }` |
| add an album or photo | `albums` |
| change the starting theme | `defaultTheme`: `pink`, `black`, `blue` or `night` |
| choose desktop icons | `desktopShortcuts` |
| choose which windows start open | `openOnArrival` |

If the site goes blank after an edit, you probably lost a comma or a quote mark. Undo and try again.

### Adding music

1. Put the `.mp3` in `/music`.
2. Add a line to `music.playlist`: `{ title: "...", artist: "...", file: "music/my-song.mp3", art: "assets/images/cover.jpg" }`

"Vacation Bible School" is already in the list. Save your file as `music/vacation-bible-school.mp3` and it will play. Songs whose file is missing are skipped (your browser console will show a harmless 404 for them). Delete the placeholder jingle whenever you like.

Anyone who visits can play and download what's in `/music`, so check you're okay to share it.

### Using a different Winamp skin

Put any classic `.wsz` skin in `/assets` and change `music.skin`. To use the exact iPod mini skin from your reference, download it from skins.webamp.org and point to it here. The little player on the landing page is a picture: `assets/images/winamp-pink.png`.

### Photos, GIFs and videos

Photos go in `assets/images`, GIFs in `assets/gifs`, videos in `assets/videos`. `.mp4` and `.webm` play in the picture viewer. Keep GIFs under about 3 MB.

### Changing the text files, chat replies and recycle bin

- Notepad files: `FILES` at the top of `apps/notepad.js`
- MSN replies: `BRAIN` at the top of `apps/msn.js`. Each line is `[words to look for, [possible replies]]`
- Recycle Bin: `BIN` in `scripts/fs.js`
- Secrets and hints: `LIST` in `scripts/secrets.js`
- Command prompt: `CMD` in `apps/cmd.js`

### A real guestbook

By default each visitor's messages only save in their own browser, and the guestbook says so. To make it public you need somewhere to store messages. Set:

    guestbook: { mode: "remote", endpoint: "https://your-api.example/guestbook", ... }

`GET` should return a list of `{ name, message, icon, date }`. `POST` receives one of those. Filter for spam on the server.

### A real visitor counter

The counter is decorative and labelled that way. If you have a counter address that returns a number or `{"count": 123}`, put it in `counter.url`.

## What's where

    config.js        your settings
    styles/          landing.css, xp.css (windows + themes), desktop.css, apps.css
    scripts/         core, window manager, desktop, secrets, pretend hard drive, buddy + cat
    apps/            one file per program, loaded only when opened
    assets/          images, gifs, icons, wallpapers, cursors, sounds, fonts
    music/           your mp3s

## Credits

See `CREDITS.md` and the `licences` folder. Please keep both with the site.
