# izz's website

## Changing your words, links and pics
Open **`EDIT-ME.js`**. Everything you'd want to change is in there, with notes.
Colours are at the very top of `style.css`.

On GitHub: click the file, click the pencil, change it, press **Commit changes**. The live site updates in a minute or two.

If the page shows a yellow "Oops" bar, there's a missing comma or quote mark in `EDIT-ME.js` near your last change.

## Putting it online (free)
1. On GitHub, make a new **public** repository. Name it `yourusername.github.io` to get that exact address, or anything else to get `yourusername.github.io/that-name`.
2. **Add file > Upload files**, then drag in everything *inside* this folder (not the folder itself). Commit.
3. **Settings > Pages**. Under Branch pick `main` and `/ (root)`, then Save.
4. Wait a couple of minutes and visit your address.

## Adding music
1. Open the `music` folder on GitHub, then **Add file > Upload files**.
2. Drop your mp3s in and commit. They show up in the player by themselves.

- The song title is the file name, so name files how you want them to read.
- To choose the order or a nicer title, list the song in `EDIT-ME.js` under MUSIC.
- GitHub's website takes files up to 25 MB each. Use mp3 rather than wav.
- Anyone can download files from a public repository, so don't upload anything unreleased you want kept private.
- Automatic finding only works on the live site. When you open `index.html` from your computer you'll only see songs listed in `EDIT-ME.js`.
- Using your own domain? Fill in `githubUser` and `githubRepo` in `EDIT-ME.js`.

## Adding your mascot
Draw it, save it as a PNG with a see-through background (square, about 600 x 600), and upload it to `pics`.
Then fill in the slots under MASCOT in `EDIT-ME.js`. Start with `awake`; the rest are extras.
Until then the deck shows a dashed "mascot goes here" box, and the game uses mini you on a cloud.

## Adding pics
Upload to the `pics` folder, then add a line under PICS in `EDIT-ME.js`.
Phone photos can contain your location. Screenshot the photo and upload the screenshot if you're not sure.
The big sticker of you is `pics/izz-sticker.webp`, and the preview text for shared links is near the top of `index.html`.

## What's what
| File | What it does |
|---|---|
| `EDIT-ME.js` | your words, links, songs, pics |
| `style.css` | colours and layout |
| `code/secrets.js` | the 13 Easter eggs (**full spoilers**) |
| `code/game.js` | Bun run |
| `code/player.js` | the DJ deck |
| `code/art.js`, `code/icons.js` | drawings and logos |
