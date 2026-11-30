---
title: "New Experiments and Scrollbar Properties"
issue: 26
pubDate: 2024-02-12T10:08:34-0500
---

Hey Folks,

We're firmly in [Balumtine'th Week](https://www.youtube.com/watch?v=jmdnO3Kcrno), hope you take some time to tell those you love how much they mean to you!

---

## A Thing I Made

I decided my old [motion experiments](https://nathan-long.com/animation/) were looking a little drab and uninteresting, so I decided to refactor it—as one does.

The previous version was built with **11ty** and a premise of not REALLY using any build tools. This also meant my [LSP's](https://nathan-long.com/blog/modern-javascript-tooling-in-neovim/) had no source to pull vendor methods from—so no autocomplete for me. After working with some [Vite prototype kits](https://nathan-long.com/blog/vite-rapid-prototype-starter-kits/) I've come to appreciate having access to the power of Node, and I wanted to see if I could ONLY use Vite to power a small static demo-collection site.

Turns out you can. To automate everything, I made a [few functions](https://github.com/nathanlong/experiments/blob/main/vite.config.js#L9-L32) that:

1. Cycle through all the HTML files as entrypoints, processing everything attached to them.
2. Cycle through every JSON file attached to these demos and builds an array of these, and outputs these to a JSON file

From there, I can stitch everything together from that JSON file and just serve the static generated files from Github Pages. And to top it off, I [wrote some shell scripts](https://github.com/nathanlong/experiments/blob/main/bin/new.sh) to auto-generate new entries for me through interactive CLI prompts.

Is this the best approach? Probably not. Is it easier and less maintenance than what I had before? Yes, absolutely. Sooo, success! 😎

**You can see the new [experiments page here](https://nathan-long.com/experiments/) and check out [the source as well](https://github.com/nathanlong/experiments).**

---

## Interesting Web Bits

- An [intro to Web Components](https://utilitybend.com/blog/getting-into-web-components-an-intro)
- Looks like [Chrome will support Firefox-style scrollbar properties](https://frontendmasters.com/blog/heads-up-on-custom-scrollbars-chrome-is-supporting-the-standard-now-which-overrides-the-old-pseudo-elements/)
- A deep dive into [caustics with shaders](https://blog.maximeheckel.com/posts/caustics-in-webgl/)
- Apparently Adobe [has no plans to ressurrect XD](https://www.bloomberg.com/news/articles/2024-01-30/adobe-gives-up-on-xd-after-figma-deal-collapse) 🤔
- Canabalt (an old flash game) [was ported to HTML](https://finji.itch.io/canabalt-classic) but more interestingly they [released the source code](https://github.com/ninjamuffin99/canabalt-hf)
- A clever little climbing platformer about [staying together](https://ismaelrodriguez.itch.io/toy-cavers)
