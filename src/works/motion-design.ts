import type { WorkInput } from "./types";

/**
 * Motion Design: the works of the "Motion Design" tab on the Works page, in the order they are listed here.
 * ONE LINE = ONE WORK (= one thumbnail). Add / remove / reorder lines to change the page; nothing else needs touching.
 * A work with several images is a list: the FIRST image is the thumbnail, all of them open when it is clicked. Add as many as you like.
 * The lines below are placeholders from public/works/motion-design/. Every option: src/works/types.ts
 *
 *   "works/motion-design/one.jpg",                                          <- a work with one image (put the file in public/works/motion-design/)
 *   ["works/motion-design/a.jpg", "works/motion-design/b.jpg", "works/motion-design/c.jpg"],   <- a work with several images
 *   { title: "Banking app", layout: "long", images: ["works/motion-design/a.jpg", "works/motion-design/b.jpg"] },   <- with its own settings
 *   ["works/motion-design/shots.png", { src: "works/motion-design/reel.mp4", thumb: "works/motion-design/reel.jpg" }],   <- a video file inside a work
 *   { embed: "<iframe src='https://player.vimeo.com/video/123456' width='1280' height='720'></iframe>" },  <- pasted embed code
 *   { embed: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },        <- or just the video link
 */
export const motionDesign: WorkInput[] = [
  [
    "works/embed-thumbs/1.png",
    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1098135895?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1&amp;background=1&amp;controls=0" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },

    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1100798140?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1&amp;background=1" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },
  ],

  [
    "works/embed-thumbs/2.png",
    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1095202911?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1&amp;controls=0" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },

    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1095202890?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1&amp;controls=0" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },

    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1095202898?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1&amp;controls=0" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },

    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1096523500?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1&amp;controls=0" width="2170" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },

    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1100798124?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1&amp;background=1" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },
  ],

    [
      "works/embed-thumbs/3.png",
    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1205030153?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },

    {
      embed:
        '<iframe src="https://player.vimeo.com/video/946863293?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;loop=1&amp;muted=1&amp;background=1" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },

    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1095203614?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1&amp;controls=0" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },
    { fit:true,
          embed:
        '<iframe src="https://player.vimeo.com/video/1186476474?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1" width="270" height="480" style="max-width:100%;border:0;display:block;" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>'
        }
  ],

  [
   "works/embed-thumbs/4.png",
    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1089283539?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },

    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1089283528?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },
  ],


// Usage of Columns
  // {
  //   columns: 4,
  //   images: [
  //     "works/motion-design/1.png",

  //     {
  //       embed:
  //         '<iframe src="https://player.vimeo.com/video/1186476474?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1" width="100%" height="100%" style="max-width:270px;aspect-ratio:9/16;border:0;" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
  //     },
  //     {
  //       embed:
  //         '<iframe src="https://player.vimeo.com/video/1186476474?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1" width="100%" height="100%" style="max-width:270px;aspect-ratio:9/16;border:0;" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
  //     },
  //     {
  //       embed:
  //         '<iframe src="https://player.vimeo.com/video/1186476474?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1" width="100%" height="100%" style="max-width:270px;aspect-ratio:9/16;border:0;" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
  //     },
  //     {
  //       embed:
  //         '<iframe src="https://player.vimeo.com/video/1186476474?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1" width="100%" height="100%" style="max-width:270px;aspect-ratio:9/16;border:0;" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
  //     },
  //   ],
  // },

];
