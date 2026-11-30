---
title: "Alpine and Pictionary Jams"
issue: 34
pubDate: 2024-04-08T09:00:00-0400
---

Hey friends,

Spring has sprung, and so have my sinuses! 👃🌼

---

## Thinking Too Hard

This week I got to use [Alpine.js](https://alpinejs.dev/) for a content site build... and I like it!

I'm not in a rush to replace everything with it, but for the limited 'sprinkle' pattern where there's just some limited and light interactivity, it's a SOLID choice.

One of my favorite features is it's concept of DOM scoping: when you tell Alpine that an element is interactive, it carries it's scope DOWN the DOM tree, but not up — it's not global. That means each dropdown in a menu only has to worry about it's current local state. Rather than an array of indexes to manage you can have each section manage itself. It also does away with having to query for an element because you attach it DIRECTLY TO the element.

Good stuff!

---

## Interesting Web Bits

* This [demo interface](https://codepen.io/carterfromsl/pen/yLZBrJG) reminds me of the old, weird WinAmp interfaces of the early 2000's.
* This week I learned about the [Peter Principle](https://en.wikipedia.org/wiki/Peter_principle), an originally satirical yet ironically accurate principle that states: in a hierarchy people rise to the point where they're no longer competent in the new role, meaning eventually all roles are filled with incompetent employees... 😬
* Charles Cornell reviews Tim Follin's [absolutely incredible soundtracks](https://www.youtube.com/watch?v=Zh-rYtmC0Y8) for the 1990's games Pictionary, Soltice, and Treasure Master. You can listen to the full soundtracks on [Matt Montag's chiptune app](https://chiptune.app/browse/Nintendo%20(NSFE)/NSFe_Collection_Part1_NTSC%20(US%20Released)) (just scroll down to find the titles by name). 🎵
* Do you like puzzles? LOGIC puzzles? Well, there's several everyday over at [Zebra Puzzles](https://www.zebrapuzzles.com/)
* I feel this [title confusion](https://www.ellyloel.com/blog/front-end-development-s-identity-crisis) that Elly Loel talks about for front-end development. The bare title can mean a LOT of things now, but I appreciate Viget's approach of the front-of-the-front end developers as "UI Developers" with an overlap with "Platform Developers" that head towards systems. `#team-plui`
* Rob Eisenberg and Daniel Ehrenberg submitted a [remarkably readable TC39 proposal to add signals to JavaScript](https://github.com/proposal-signals/proposal-signals).
* Sometimes the problem is not what you expect, like [when the WiFi only works while it's raining](https://predr.ag/blog/wifi-only-works-when-its-raining/) 🛜🌧️
* Benjamin Dicken shows us how to [turn images into contour lines](https://benjdd.com/posts/turn-images-into-contour-maps)
