# Gopichand – Portfolio

React + Vite + TypeScript.

```bash
npm install
npm run dev      # local
npm run build    # production build in dist/
```

## Structure

- `src/App.tsx` – top nav (Home + 7 disciplines; only the active tab grows to show its label), ticker, Contact button, page wiring. On phones the tabs become a scrollable strip and the menu (☰) holds the contact details.
- `src/components/Content.tsx` – text block of each section, "View Works" buttons.
- `src/components/Stage.tsx`, `frames.tsx` – looping concept animations (aligned to the text block per frame via `bbox`).
- `src/components/ContactModal.tsx` + `src/data.ts` (`CONTACTS`) – contact popup.
- `src/components/WorksPage.tsx` – Works page (full page under the same nav, route `#works/<domain>`), thumbnails grid, full view.
- `src/works/*.ts` – the works of each domain.
- `src/styles.css` – all styles (10px radius on buttons, Outfit font).
- Works thumbnails: max 4 columns (`colsFor` in WorksPage.tsx). Hero size: `HERO_SCALE` in App.tsx.
- Intro photo: the ring text + play mark live in `frames.tsx` (`Ring`); hovering the photo shows a play button and one extra ring; click opens the intro video (`PROFILE.introVideo`).

Nothing switches sections automatically: only click, scroll or arrow keys.

## Adding works

Each domain has its own file in `src/works/`. **One line = one work = one thumbnail.**
A work can hold many images: the FIRST one is the thumbnail, all open when it is clicked.
Put files in `public/works/<domain>/`.

```ts
"works/web-development/one.jpg",                                  // work with one image (any format)
["works/web-development/a.jpg", "b.png", "https://x.com/c.webp"],  // work with several images (add as many as you like)
{ title: "Banking app", layout: "long", images: ["a.jpg", "b.jpg"] },   // with own settings
["works/web-development/shots.png", { src: "reel.mp4", thumb: "reel.jpg" }],  // video file inside a work
{ embed: "<iframe src='https://player.vimeo.com/video/123' ...></iframe>" },  // pasted embed code
{ embed: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },        // video link
```

- **Graphic Design** works open as a 2-column grid; click an image to open it at full width.
- **All other domains** open as a long page: every image one after another at full width, scrolling.
- Square (1:1) images are fitted to the screen instead of full width.
- Change this per domain in `src/works/index.ts` (`LAYOUT`) or per work with `layout: "long" | "grid"`.
- Every option: `src/works/types.ts`.

## Speed: `npm run works`

Put your original images in `public/works/<domain>/` and run `npm run works` (it also runs automatically before `npm run dev` and `npm run build`).
It makes a small thumbnail (`public/works/_t`) and a web-sized version (`public/works/_f`) of every image and records each image's shape in `src/works/manifest.json`.
The grid then draws at once from small files, and the full view opens the lighter version. Your originals are never changed.
Commit the generated `_t`, `_f` and `manifest.json` together with your images.

**Embed videos:** when a work contains an embed, its first image is only the thumbnail and is not shown in the full view.

Embeds (YouTube / Vimeo / Behance iframe code): a work with a cover (`thumb`, automatic for YouTube) shows the cover first and loads the player when clicked.
While the Works page is open the home animations are switched off.

## Intro video (photo play button)

`introVideo` accepts a link, a pasted `<iframe ...>` embed code or a .mp4 path.

Set `PROFILE.introVideo` in `src/data.ts` (YouTube/Vimeo link, embed code or .mp4). The play button on the photo opens it in a popup.

## Text alignment tweak

`TEXT_DY` in `src/components/Content.tsx` nudges a section's text block up/down against its animation (used for Motion and Video Editing).

## Contact

Edit `CONTACTS` in `src/data.ts`.
