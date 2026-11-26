import type { WorkInput } from "./types";

/**
 * Graphic Design: the works of the "Graphic Design" tab on the Works page, in the order they are listed here.
 * ONE LINE = ONE WORK (= one thumbnail). Add / remove / reorder lines to change the page; nothing else needs touching.
 * A work with several images is a list: the FIRST image is the thumbnail, all of them open when it is clicked. Add as many as you like.
 * The lines below are placeholders from public/works/graphic-design/. Every option: src/works/types.ts
 *
 *   "works/graphic-design/one.jpg",                                          <- a work with one image (put the file in public/works/graphic-design/)
 *   ["works/graphic-design/a.jpg", "works/graphic-design/b.jpg", "works/graphic-design/c.jpg"],   <- a work with several images
 *   { title: "Banking app", layout: "long", images: ["works/graphic-design/a.jpg", "works/graphic-design/b.jpg"] },   <- with its own settings
 *   ["works/graphic-design/shots.png", { src: "works/graphic-design/reel.mp4", thumb: "works/graphic-design/reel.jpg" }],   <- a video file inside a work
 *   { embed: "<iframe src='https://player.vimeo.com/video/123456' width='1280' height='720'></iframe>" },  <- pasted embed code
 *   { embed: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },        <- or just the video link
 */
export const graphicDesign: WorkInput[] = [
  // 1. KS
  [
    "works/graphic-design/1_ks/1.jpg",
    "works/graphic-design/1_ks/2.jpg",
    "works/graphic-design/1_ks/3.jpg",
  ],

  // 2. Illustrations
  [
    {columns:1, images:[
      "works/graphic-design/2_Illustrations/1.jpg",
    "works/graphic-design/2_Illustrations/2.jpg",
    "works/graphic-design/2_Illustrations/3.jpg",
    ]
    }
  ],

  // 3. KM
  [
    "works/graphic-design/3_km/5.jpg",
    "works/graphic-design/3_km/1.jpg",
    "works/graphic-design/3_km/2.jpg",
    "works/graphic-design/3_km/3.jpg",
    "works/graphic-design/3_km/4.jpg",
  ],

  // 4. Procal
  [
    "works/graphic-design/4_Procal/01.jpg",
    "works/graphic-design/4_Procal/02.jpg",
    "works/graphic-design/4_Procal/03.jpg",
    "works/graphic-design/4_Procal/04.jpg",
    "works/graphic-design/4_Procal/05.jpg",
    "works/graphic-design/4_Procal/06.jpg",
    "works/graphic-design/4_Procal/07.jpg",
    "works/graphic-design/4_Procal/08.jpg",
    "works/graphic-design/4_Procal/09.jpg",
    "works/graphic-design/4_Procal/10.jpg",
    "works/graphic-design/4_Procal/11.jpg",
    "works/graphic-design/4_Procal/12.jpg",
    "works/graphic-design/4_Procal/13.jpg",
    "works/graphic-design/4_Procal/14.jpg",
    "works/graphic-design/4_Procal/15.jpg",
    "works/graphic-design/4_Procal/16.jpg",
    "works/graphic-design/4_Procal/17.jpg",
    "works/graphic-design/4_Procal/18.jpg",
    "works/graphic-design/4_Procal/19.jpg",
    "works/graphic-design/4_Procal/20.jpg",
    "works/graphic-design/4_Procal/21.jpg",
  ],

  // 5. PP
  [
    "works/graphic-design/5_pp/01.jpg",
    "works/graphic-design/5_pp/02.jpg",
    "works/graphic-design/5_pp/03.jpg",
    "works/graphic-design/5_pp/04.jpg",
    "works/graphic-design/5_pp/05.jpg",
    "works/graphic-design/5_pp/06.jpg",
    "works/graphic-design/5_pp/07.jpg",
    "works/graphic-design/5_pp/08.jpg",
    "works/graphic-design/5_pp/09.jpg",
    "works/graphic-design/5_pp/10.jpg",
    "works/graphic-design/5_pp/11.jpg",
    "works/graphic-design/5_pp/12.jpg",
    "works/graphic-design/5_pp/13.jpg",
    "works/graphic-design/5_pp/14.jpg",
  ],

  // 6. NIFD
  [
    "works/graphic-design/6_NIFD/1.jpg",
    "works/graphic-design/6_NIFD/2.jpg",
    "works/graphic-design/6_NIFD/3.jpg",
    "works/graphic-design/6_NIFD/4.jpg",
    "works/graphic-design/6_NIFD/5.jpg",
  ],

  // 7. Keiona
  [
    "works/graphic-design/7_Keiona/1.jpg",
    "works/graphic-design/7_Keiona/2.jpg",
    "works/graphic-design/7_Keiona/3.jpg",
    "works/graphic-design/7_Keiona/4.jpg",
  ],

  // 8. KB
  ["works/graphic-design/8_kb/1.jpg", "works/graphic-design/8_kb/2.jpg"],

  // 9. PMC
  [
    "works/graphic-design/9_pmc/1.jpg",
    "works/graphic-design/9_pmc/2.jpg",
    "works/graphic-design/9_pmc/3.jpg",
  ],

  // 10. Sikhara
  [
    "works/graphic-design/10_Sikhara/1.jpg",
    "works/graphic-design/10_Sikhara/2.jpg",
    "works/graphic-design/10_Sikhara/3.jpg",
  ],

  // 11. HF
  ["works/graphic-design/11_hf/1.jpg", "works/graphic-design/11_hf/2.jpg"],

  // 12. TG
  ["works/graphic-design/12_tg/1.jpg", "works/graphic-design/12_tg/2.jpg"],

  // 13. Personal
  [
    "works/graphic-design/13_Personal/1.jpg",
    "works/graphic-design/13_Personal/7.jpg",
    "works/graphic-design/13_Personal/2.jpg",
    "works/graphic-design/13_Personal/3.gif",
    "works/graphic-design/13_Personal/6.jpg",
    "works/graphic-design/13_Personal/4.jpg",
    "works/graphic-design/13_Personal/5.jpg",
  ],

  // 14. YT
  [
    {
      columns:1, images:[
        "works/graphic-design/14_yt/1.jpg",
    "works/graphic-design/14_yt/2.jpg",
    "works/graphic-design/14_yt/3.jpg",
    "works/graphic-design/14_yt/4.jpg",
      ]
    }
  ],

  // 15. Package
  [
    {
      columns:1, images:[
        "works/graphic-design/15_Package/1.jpg",
      ]
    },
    {
      columns:2, images:[
        
        // "works/graphic-design/15_Package/3.jpg",
        "works/graphic-design/15_Package/5.jpg",
        "works/graphic-design/15_Package/4.jpg",
        "works/graphic-design/15_Package/2.jpg"
    ]
   }
  ],

  // 17. Brochure
  [
    {
      columns:1,
      images:[
        "works/graphic-design/17_Brochure/1.jpg",
        "works/graphic-design/17_Brochure/4.jpg",
        "works/graphic-design/17_Brochure/3.jpg",
    "works/graphic-design/17_Brochure/2.jpg"
      ]
    }
  ],
  //test



];
