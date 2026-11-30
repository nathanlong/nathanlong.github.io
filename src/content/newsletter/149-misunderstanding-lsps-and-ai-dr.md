---
title: "Misunderstanding LSPs and AI;DR"
issue: 149
pubDate: 2026-08-25T11:14:26-0400
description: "In which I weed through my editor settings and pass on reading your wall of AI text."
---

Hey friends,

Is summer over? OFFICIALLY? Not till September 22nd. But it FEELS like summer is over. 🪦🌞

---

## Thinking Too Hard 🤔

Every summer I go back through my [longstanding editor settings](https://github.com/nathanlong/dotfiles). I call it the 'Summer Purge'. Things that haven't been working for me get cut, and I look for opportunities to improve my setup. Or, as was the case this year, I find things I've horribly misunderstood.

I'll put this all in a post soon, but you know those magical [LSP](https://en.wikipedia.org/wiki/Language_Server_Protocol)'s? (No, not the drug.) Well, in Neovim v0.11, they released an [update to how LSPs are integrated](https://gpanders.com/blog/whats-new-in-neovim-0-11/), and they also changed how their [previously necessary plugin](https://github.com/neovim/nvim-lspconfig) worked. 

Turns out for about a year, I had the load order wrong and all my personal overrides were getting deep-merged, but at the BEGINNING of the merge (causing them to mostly get stomped by the defaults). This explains a lot of the weirdness I was seeing! [I NOW know the current loading order](https://github.com/nathanlong/dotfiles#lsps) and have properly applied my customizations.

Is there anything you need to weed through?

---

## Interesting Web Bits 🍜

**Web Stuff**

* Rick Manelius proposes [AI;DR](https://www.rickmanelius.com/p/aidr-ai-didnt-read) as a response to those slop-slingers. You know the ones...
* Ian (aka EI3LH) [creates a BBS served from a Casio Calculator](https://ei3lh.eu/2026/08/16/a-true-telnet-bbs-on-a-casio-calculator/). Why? For the time-honored traditional reason for these things in tech: because we can!
* Chris Burnell reminds us of [all the things bare HTML can do now](https://chrisburnell.com/html-can-do-that/), including a new attribute the [koroks would love](https://www.youtube.com/watch?v=5PWqt2Wg-us).
* David Horn reminds us that our field [is particularly resistant to learning from history](https://horn.gg/blog/engineers-will-do-anything-to-avoid-learning-from-history/).
* Guillaume Técher shows us why [tiny JPGs look different in Chrome](https://guillaumetech.github.io/posts/jpg-scaling-chrome/).

**Other Stuff**

* I wonder if [this app](https://www.echo99.app/) still violates some companies no-AI-transcription policies... 🤔
* Turns out linting and testing a novel is [pretty similar to linting and testing a website](https://ben.balter.com/2026/08/17/how-i-over-engineered-my-book/).
* MIT is experimenting with [molecular-level electronics](https://news.mit.edu/2026/turning-molecules-into-reliable-electronic-devices-0803).

**👽 Weird, 📺 Watch, and 🎮 Play**

* 👽 This [sun clock](https://sunclock.net/) shows you solar events your area by time. Probably pretty wild-looking for our northern Alaskan friends.
* 📺 Stephen Hawking [explains black holes in 90 seconds](https://www.youtube.com/watch?v=EPNGZpp6Glo).
