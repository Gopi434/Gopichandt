import type { WorkInput } from "./types";

/**
 * Workflow Automation: the works of the "Workflow Automation" tab on the Works page, in the order they are listed here.
 * ONE LINE = ONE WORK (= one thumbnail). Add / remove / reorder lines to change the page; nothing else needs touching.
 * A work with several images is a list: the FIRST image is the thumbnail, all of them open when it is clicked. Add as many as you like.
 * The lines below are placeholders from public/works/workflow-automation/. Every option: src/works/types.ts
 *
 *   "works/workflow-automation/one.jpg",                                          <- a work with one image (put the file in public/works/workflow-automation/)
 *   ["works/workflow-automation/a.jpg", "works/workflow-automation/b.jpg", "works/workflow-automation/c.jpg"],   <- a work with several images
 *   { title: "Banking app", layout: "long", images: ["works/workflow-automation/a.jpg", "works/workflow-automation/b.jpg"] },   <- with its own settings
 *   ["works/workflow-automation/shots.png", { src: "works/workflow-automation/reel.mp4", thumb: "works/workflow-automation/reel.jpg" }],   <- a video file inside a work
 *   { embed: "<iframe src='https://player.vimeo.com/video/123456' width='1280' height='720'></iframe>" },  <- pasted embed code
 *   { embed: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },        <- or just the video link
 */
export const automation: WorkInput[] = [
  // 1. Fintrixx
  {
    coverOnly: true,
    images: [
      "works/workflow-automation/Fintrixx/3.jpg",
      "works/workflow-automation/Fintrixx/1.jpg",
      "works/workflow-automation/Fintrixx/2.jpg",
      "works/workflow-automation/Fintrixx/3.jpg",
    ],
  },

  // 2. QRL
  {
    coverOnly: true,
    images: [
      "works/workflow-automation/QRL/3.jpg",
      "works/workflow-automation/QRL/1.jpg",
    "works/workflow-automation/QRL/2.jpg",
    "works/workflow-automation/QRL/3.jpg",
    ],
  },


  // 3. Sathee
   {
    coverOnly: true,
    images: [
      "works/workflow-automation/Sathee/3.jpg",
   "works/workflow-automation/Sathee/1.jpg",
    "works/workflow-automation/Sathee/2.jpg",
    "works/workflow-automation/Sathee/3.jpg",
    ],
  },
 

  // 4. Spendli

  {
    coverOnly: true,
    images: [
      "works/workflow-automation/Spendli/3.jpg",
      "works/workflow-automation/Spendli/1.jpg",
    "works/workflow-automation/Spendli/2.jpg",
    "works/workflow-automation/Spendli/3.jpg",
    ],
  },
 

];
