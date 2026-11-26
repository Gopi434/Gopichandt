import type { WorkInput } from "./types";

/**
 * Web Development: the works of the "Web Development" tab on the Works page, in the order they are listed here.
 * ONE LINE = ONE WORK (= one thumbnail). Add / remove / reorder lines to change the page; nothing else needs touching.
 * A work with several images is a list: the FIRST image is the thumbnail, all of them open when it is clicked. Add as many as you like.
 * The lines below are placeholders from public/works/web-development/. Every option: src/works/types.ts
 *
 *   "works/web-development/one.jpg",                                          <- a work with one image (put the file in public/works/web-development/)
 *   ["works/web-development/a.jpg", "works/web-development/b.jpg", "works/web-development/c.jpg"],   <- a work with several images
 *   { title: "Banking app", layout: "long", images: ["works/web-development/a.jpg", "works/web-development/b.jpg"] },   <- with its own settings
 *   ["works/web-development/shots.png", { src: "works/web-development/reel.mp4", thumb: "works/web-development/reel.jpg" }],   <- a video file inside a work
 *   { embed: "<iframe src='https://player.vimeo.com/video/123456' width='1280' height='720'></iframe>" },  <- pasted embed code
 *   { embed: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },        <- or just the video link
 */
export const webDevelopment: WorkInput[] = [
  // 1. JB Studio

  {
    coverOnly: true,
    images: [
      "works/web-development/JB Studio/2.png", // thumbnail only
      {
        src: "works/web-development/JB Studio/1.jpg", // shown inside
        link: "https://jb-studio-two.vercel.app/", // opens in a new tab when clicked
      },
    ],
  },

  // 2. Nexa

  {
    coverOnly: true,
    images: [
      "works/web-development/Nexa/2.png", // thumbnail only
      {
        src: "works/web-development/Nexa/1.jpg", // shown inside
        link: "https://nexa-1-five.vercel.app/", // opens in a new tab when clicked
      },
    ],
  },

  // 3. Personal site

  {
    coverOnly: true,
    images: [
      "works/web-development/Personal site/2.png", // thumbnail only
      {
        src: "works/web-development/Personal site/1.jpg", // shown inside
        link: "https://gopichandt.vercel.app/", // opens in a new tab when clicked
      },
    ],
  },
];
