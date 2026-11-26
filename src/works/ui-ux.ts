import type { WorkInput } from "./types";

/**
 * UI/UX Design: the works of the "UI/UX Design" tab on the Works page, in the order they are listed here.
 * ONE LINE = ONE WORK (= one thumbnail). Add / remove / reorder lines to change the page; nothing else needs touching.
 * A work with several images is a list: the FIRST image is the thumbnail, all of them open when it is clicked. Add as many as you like.
 * The lines below are placeholders from public/works/ui-ux/. Every option: src/works/types.ts
 *
 *   "works/ui-ux/one.jpg",                                          <- a work with one image (put the file in public/works/ui-ux/)
 *   ["works/ui-ux/a.jpg", "works/ui-ux/b.jpg", "works/ui-ux/c.jpg"],   <- a work with several images
 *   { title: "Banking app", layout: "long", images: ["works/ui-ux/a.jpg", "works/ui-ux/b.jpg"] },   <- with its own settings
 *   ["works/ui-ux/shots.png", { src: "works/ui-ux/reel.mp4", thumb: "works/ui-ux/reel.jpg" }],   <- a video file inside a work
 *   { embed: "<iframe src='https://player.vimeo.com/video/123456' width='1280' height='720'></iframe>" },  <- pasted embed code
 *   { embed: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },        <- or just the video link
 */
export const uiUx: WorkInput[] = [
  // 1. Crypto case study
  [
    "works/ui-ux/Crypto case study/1.jpg",
    "works/ui-ux/Crypto case study/2.jpg",
    "works/ui-ux/Crypto case study/3.jpg",
  ],

  // 2. Paycio
   [ "works/ui-ux/Paycio/1.jpg",
    "works/ui-ux/Paycio/2.jpg",
    "works/ui-ux/Paycio/3.jpg",
    {columns:4, images:[
    "works/ui-ux/Paycio/4.jpg",
    "works/ui-ux/Paycio/5.jpg",
    "works/ui-ux/Paycio/6.jpg",
    "works/ui-ux/Paycio/7.jpg"
    ]}
  ],

  // 3. ChatBucket
  [
    "works/ui-ux/ChatBucket/1.jpg",
    "works/ui-ux/ChatBucket/2.jpg",
    "works/ui-ux/ChatBucket/3.jpg",
    "works/ui-ux/ChatBucket/4.jpg",
    "works/ui-ux/ChatBucket/10.jpg",
    
    {
      columns:2, images:[
        "works/ui-ux/ChatBucket/5.jpg",
    "works/ui-ux/ChatBucket/6.jpg",
    "works/ui-ux/ChatBucket/7.jpg",
    "works/ui-ux/ChatBucket/8.jpg",
    "works/ui-ux/ChatBucket/9.jpg",
    "works/ui-ux/ChatBucket/11.jpg"
    ]
    },
    {
      embed:
        '<iframe src="https://player.vimeo.com/video/1099254190?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1&amp;controls=0" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },
  ],

  // 4. All in one
  [
    "works/ui-ux/All in one/1.jpg",
    "works/ui-ux/All in one/9.jpg",
    "works/ui-ux/All in one/2.jpg",
    "works/ui-ux/All in one/6.jpg",
      {
      embed:
        '<iframe src="https://player.vimeo.com/video/1105007738?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1" width="1920" height="1080" frameborder="0" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },
    "works/ui-ux/All in one/3.jpg",
    "works/ui-ux/All in one/4.jpg",
    "works/ui-ux/All in one/5.jpg",
    "works/ui-ux/All in one/7.jpg",
    "works/ui-ux/All in one/8.jpg",
  
  ],

  // 5. IndoEx
  [
    "works/ui-ux/IndoEx/1.jpg",
    "works/ui-ux/IndoEx/2.jpg",
    "works/ui-ux/IndoEx/3.jpg",
    {
      columns:2, images:[
    "works/ui-ux/IndoEx/4.jpg",
    "works/ui-ux/IndoEx/5.jpg",
    "works/ui-ux/IndoEx/6.jpg",
    "works/ui-ux/IndoEx/8.jpg",
    // "works/ui-ux/IndoEx/7.jpg",
    ]
    }
  ],

  // 6. Mini Panda
  [
    "works/ui-ux/Mini Panda/1.jpg",
    "works/ui-ux/Mini Panda/2.jpg",
    "works/ui-ux/Mini Panda/3.jpg",
    "works/ui-ux/Mini Panda/4.jpg",
  ],

  // 7. Sloth
  [
    "works/ui-ux/Sloth/1.jpg",
    "works/ui-ux/Sloth/2.jpg",
    "works/ui-ux/Sloth/3.jpg",
    "works/ui-ux/Sloth/4.jpg",
    "works/ui-ux/Sloth/5.png",
  ],

  // 8. Bitspay
  [
    "works/ui-ux/Bitspay/1.jpg",
    "works/ui-ux/Bitspay/2.jpg",
    "works/ui-ux/Bitspay/3.jpg",
  ],

  // 9. Coin Magazine
  [
    "works/ui-ux/Coin Magazine/1.jpg",
    "works/ui-ux/Coin Magazine/2.jpg",
    {columns:2, images:[
    "works/ui-ux/Coin Magazine/3.jpg",
    "works/ui-ux/Coin Magazine/4.jpg",
    "works/ui-ux/Coin Magazine/5.jpg",
    "works/ui-ux/Coin Magazine/6.jpg"
    ]}
  ],

  // 10. Meme Scan
  [
    "works/ui-ux/Meme Scan/1.jpg",
    "works/ui-ux/Meme Scan/2.jpg",
    "works/ui-ux/Meme Scan/3.png",
  ],

  // 11. Paycio Merchant
  [
    "works/ui-ux/Paycio Merchant/1.jpg",
    "works/ui-ux/Paycio Merchant/2.jpg",
    {
      embed:
        '<iframe src="https://player.vimeo.com/video/957672522?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;loop=1&amp;background=1" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
    },
  ],

  // 12. Paytap
  [
    "works/ui-ux/Paytap/1.jpg",
    "works/ui-ux/Paytap/2.jpg",
    "works/ui-ux/Paytap/3.jpg",
  ],

  // 13. Prototypes
    {
      coverOnly: true,
      images: [
        "works/embed-thumbs/6.png",
        {
          embed:
            '<iframe style="border: 1px solid rgba(0, 0, 0, 0.1);" width="800" height="450" src="https://embed.figma.com/proto/rrLz1yufmiEgfCS0WiF6gY/Gopichand?page-id=0%3A1&amp;node-id=362-8455&amp;viewport=-3825%2C717%2C0.06&amp;scaling=scale-down-width&amp;content-scaling=fixed&amp;starting-point-node-id=362%3A8455&amp;embed-host=share" allowfullscreen sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
        },

        {
          embed:
            '<iframe style="border: 1px solid rgba(0, 0, 0, 0.1);" width="800" height="450" src="https://embed.figma.com/proto/rrLz1yufmiEgfCS0WiF6gY/Gopichand?page-id=0%3A1&amp;node-id=1020-1306&amp;viewport=-15430%2C-1391%2C0.72&amp;scaling=scale-down-width&amp;content-scaling=fixed&amp;starting-point-node-id=362%3A8455&amp;embed-host=share" allowfullscreen sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
        },

        {
          embed:
            '<iframe src="https://player.vimeo.com/video/1197092720?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1" width="1920" height="1080" frameborder="0" allow="autoplay; picture-in-picture" sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
        },

        {
          embed:
            '<iframe style="border: 1px solid rgba(0, 0, 0, 0.1);" width="800" height="450" src="https://embed.figma.com/proto/pDwrHX7EDY9gPZufbyvzVa/WYSIWYG---Net-Promoter-Score--NPS--Widget-Builder?node-id=1-89&amp;p=f&amp;viewport=182%2C152%2C0.06&amp;scaling=scale-down-width&amp;content-scaling=fixed&amp;starting-point-node-id=1%3A202&amp;page-id=0%3A1&amp;embed-host=share" allowfullscreen sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>',
        },
      ],
    },




];
