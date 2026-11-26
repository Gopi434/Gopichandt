import type { WorkInput } from "./types";

/**
 * 3D Design: the works of the "3D Design" tab on the Works page, in the order they are listed here.
 * ONE LINE = ONE WORK (= one thumbnail). Add / remove / reorder lines to change the page; nothing else needs touching.
 * A work with several images is a list: the FIRST image is the thumbnail, all of them open when it is clicked. Add as many as you like.
 * The lines below are placeholders from public/works/3d-design/. Every option: src/works/types.ts
 *
 *   "works/3d-design/one.jpg",                                          <- a work with one image (put the file in public/works/3d-design/)
 *   ["works/3d-design/a.jpg", "works/3d-design/b.jpg", "works/3d-design/c.jpg"],   <- a work with several images
 *   { title: "Banking app", layout: "long", images: ["works/3d-design/a.jpg", "works/3d-design/b.jpg"] },   <- with its own settings
 *   ["works/3d-design/shots.png", { src: "works/3d-design/reel.mp4", thumb: "works/3d-design/reel.jpg" }],   <- a video file inside a work
 *   { embed: "<iframe src='https://player.vimeo.com/video/123456' width='1280' height='720'></iframe>" },  <- pasted embed code
 *   { embed: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },        <- or just the video link
 */
export const threeD: WorkInput[] = [
  // 1. Bottle
  [
    "works/3d-design/Bottle/6.jpg",
    "works/3d-design/Bottle/5.jpg",
    "works/3d-design/Bottle/1.jpg",
    "works/3d-design/Bottle/2.jpg",
    "works/3d-design/Bottle/3.jpg",
    "works/3d-design/Bottle/4.jpg",
  ],

  // 2. Chain
  ["works/3d-design/Chain/1.jpg",
    "works/3d-design/Chain/2.jpg"],

  // 3. Copper rotater
[ {
  columns:3,
  images:[

    "works/3d-design/Copper rotater/1.jpg",
    "works/3d-design/Copper rotater/2.jpg",
  ]
    },
  {
    columns: 1,
    images: [
      {
        embed:
          '<iframe src="https://player.vimeo.com/video/1098967207?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1&amp;controls=0" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
      },

      {
        embed:
          '<iframe src="https://player.vimeo.com/video/1100833367?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
      },
    ],
  }],

  // 4. House
  [
    "works/3d-design/House/1.jpg",
    "works/3d-design/House/2.jpg",
    "works/3d-design/House/3.jpg",
    "works/3d-design/House/4.jpg",
  ],

  // 5. Lip stick
  ["works/3d-design/Lip stick/1.jpg", "works/3d-design/Lip stick/2.jpg"],

  // 6. Nut and Bolt
  [
    "works/3d-design/Nut and Bolt/1.jpg",
    "works/3d-design/Nut and Bolt/4.jpg",
    "works/3d-design/Nut and Bolt/2.jpg",
    "works/3d-design/Nut and Bolt/3.jpg"
  ],

  // 7. Orange container
  [
    "works/3d-design/Orange container/1.jpg",
    "works/3d-design/Orange container/2.jpg",
    "works/3d-design/Orange container/3.png",
    "works/3d-design/Orange container/4.png",
    "works/3d-design/Orange container/5.png",
    "works/3d-design/Orange container/6.png",
  ],

  // 8. Pen drive
  [
    "works/3d-design/Pen drive/2.jpg",
    "works/3d-design/Pen drive/1.jpg",
    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1098967254?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1&amp;controls=0" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    }
  ],
];
