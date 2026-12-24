# Darkroom

Take a photo of a small night scene, then develop it by hand under a red light: expose the paper, hold back the bright parts, rock the tray and pull the sheet when it looks right.

**[Open it in your browser](https://priyanshu-mishra.github.io/darkroom-simulator/)**

![Darkroom](docs/screenshot.jpg)

## How to use it

- Drag to move the camera, tap to focus, then press the shutter.
- Set the time and grade, then expose the paper. Move the card to dodge or burn.
- Drag across the tray to rock it, and pull the sheet when you like it.

## How it works

The scene is ray marched on the graphics card. A shutter press averages many renders, each through a different point of the lens and moment in time, which gives real depth of field and motion blur. That becomes a negative, and the paper responds along a characteristic curve, the same kind of curve printed on a box of photographic paper. Needs WebGL 2 with float textures.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist`, and `npm test` runs the checks in `src/room/check.mts`.

## Where things are

Everything specific to it is in `src/room`. The page around it (`src/main.tsx`, `src/base.css`) is a thin frame. [AGENTS.md](AGENTS.md) maps the files and gives the rules for changing them, and [LOG.md](LOG.md) records what changed and when.

Every push to `main` runs the checks, builds the site and publishes it to GitHub Pages.

## Credits

- Set in Barlow Semi Condensed and Martian Mono, loaded from Google Fonts.
- I built this with AI coding tools as a side quest for my portfolio, [priyanshu-mishra](https://github.com/priyanshu-mishra).
