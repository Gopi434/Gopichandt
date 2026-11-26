import type { WorkInput } from "./types";

/**
 * Video Editing: the works of the "Video Editing" tab on the Works page, in the order they are listed here.
 * ONE LINE = ONE WORK (= one thumbnail). Add / remove / reorder lines to change the page; nothing else needs touching.
 * A work with several images is a list: the FIRST image is the thumbnail, all of them open when it is clicked. Add as many as you like.
 * The lines below are placeholders from public/works/video-editing/. Every option: src/works/types.ts
 *
 *   "works/video-editing/one.jpg",                                          <- a work with one image (put the file in public/works/video-editing/)
 *   ["works/video-editing/a.jpg", "works/video-editing/b.jpg", "works/video-editing/c.jpg"],   <- a work with several images
 *   { title: "Banking app", layout: "long", images: ["works/video-editing/a.jpg", "works/video-editing/b.jpg"] },   <- with its own settings
 *   ["works/video-editing/shots.png", { src: "works/video-editing/reel.mp4", thumb: "works/video-editing/reel.jpg" }],   <- a video file inside a work
 *   { embed: "<iframe src='https://player.vimeo.com/video/123456' width='1280' height='720'></iframe>" },  <- pasted embed code
 *   { embed: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },        <- or just the video link
 */
export const videoEditing: WorkInput[] = [
  [
    "works/embed-thumbs/5.png",
    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1131163595?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" width="3840" height="2160" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },
  
  {
      embed:
        '<iframe src="https://player.vimeo.com/video/1131163532?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" width="3840" height="2160" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },
  
  {
      embed:
        '<iframe src="https://player.vimeo.com/video/1131163622?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" width="3840" height="2160" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },
  
   {
      embed:
        '<iframe src="https://player.vimeo.com/video/1131163576?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" width="3840" height="2160" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    }

  
  ]



 
];
