---
title: "Persistence of Pixels and Post-Apocalyptic Beavers"
issue: 91
pubDate: 2025-06-02T10:06:42-0400
---

Hey friends,

Why do gutters make bad storytellers?

`They always leave you hanging.`

(We had the gutters replaced on our house last week...)

---

## Thinking Too Hard 🤔

While working on a site build last week, I was struck by the persistence of the pixel as a unit of measurement in web design.

Ever since we got high-resolution displays, a 'pixel' hasn't meant what it used to. It's no longer the smallest physical unit of a screen to display independent color, but another abstract unit. However, long ago, we were told that pixels were bad because they don't scale with a user's chosen base font size (true) — so we should always use `rems`, which USUALLY equals 16 pixels. Great.

Except all the web design tooling has remained in pixels. I cannot count the number of times I divide by 16 in a day.

My coworker, [Max Fenton](https://maxfenton.com/) recently convinced me there was another way. Rather than constantly mathing, let the computer do the conversions with the [pxtorem PostCSS plugin](https://www.npmjs.com/package/postcss-pxtorem). So if Figma says 40px, put 40px, and the computer will output that as 2.5rems. It's a small thing, but being able to place values without pausing to convert them saves a lot of time on a UI build—all the accessibility with none of the math.

This only works, though, if you leave the base font size alone. Once you go [full-root fluid](https://www.oddbird.net/2025/02/12/fluid-type/) you're 100% in relative land, but that's a topic for another day.

If you're interested in more of the details of units in sizing, Josh Comeau (as usual) has some [more advice on the subject](https://www.joshwcomeau.com/css/surprising-truth-about-pixels-and-accessibility/).

---

## Interesting Web Bits 

* Matthias Endler tells us [that sometimes reinventing the wheel is beneficial](https://endler.dev/2025/reinvent-the-wheel/). I like the closing quote: _"Reinvent for insight. Reuse for impact."_
* A dive into a [particle life simulator written in WebGPU](https://lisyarus.github.io/blog/posts/particle-life-simulation-in-browser-using-webgpu.html).
* Our team has been looking into [Flitter](https://jitter.video/) as a motion tool. Easy import from Figma and the ability to export as Lottie files means we might actually be able to USE it.
* Una Kravets explores [what's new in web UI](https://www.youtube.com/watch?v=VTCIStB6y8s).
* Hattip to [Joshua Pease](https://www.viget.com/about/team/jpease/) on this one: `sizes="auto"` [is happening](https://github.com/whatwg/html/pull/8008). [More](https://chriscoyier.net/2023/06/23/sizesauto-is-a-great-idea/) [info](https://ericportis.com/posts/2023/auto-sizes-pretty-much-requires-width-and-height/) on what that means.

**Other Stuff**

* [1 min workouts for people who sit all day](https://shortreps.com/). I feel uncomfortably seen here... 😳
* An exploration into [what it would take to live on $432 a month in America](https://shagbark.substack.com/p/how-to-live-on-432-a-month-in-america).
* When man destroys the earth, [beavers will rise](https://store.steampowered.com/app/1062090/Timberborn/).  This is a fun colony-builder simulation that's still in Early Access. I've been having fun planting trees and surviving the drought phases. 🦫🚧
* Am I planning to design 3D game levels? Probably not. Will I still [read this random free book about it?](https://book.leveldesignbook.com/). Absolutely.
