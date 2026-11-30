---
title: "Experiment Cleanup and Tiny Phones"
issue: 49
pubDate: 2024-07-22T09:52:26-0400
---

Hey friends,

I'm grateful for some rain and some cooler temperatures this week! 🌧️

---

## Things I Built

I was doing a little spring/summer cleaning and dug up and better catalogued two experiments I had made: [Brainwave Splines](https://nathan-long.com/experiments/brainwave-splines/) and a [Delayed Mouse Tracker](https://nathan-long.com/experiments/delayed-mouse-track/)

I've written about this before, but the [spline](https://nathan-long.com/experiments/brainwave-splines/) technique is pretty interesting. I learned this from George Francis who does a better job explaining everything [in this post](https://dev.to/georgedoescode/tutorial-build-a-smooth-animated-blob-using-svg-js-3pne). The basic idea is you take an empty SVG and create six equidistant points on it, giving you a hexagon. Then you use the [Catmull-Rom Spline algorithm](https://en.wikipedia.org/wiki/Centripetal_Catmull%E2%80%93Rom_spline) to draw a line between those six points. The spline algorithm will create smooth organic lines which turns the hexagon into an almost-circle. Now when you randomly animate those points you get a neat organic blob! For this demo, the goal was to make them look like brainwaves, so I layered two blobs as stroke-only SVGs. The effect turned out pretty neat!

The [mouse tracker](https://nathan-long.com/experiments/delayed-mouse-track/) was created as an experiment to draw some interest to a CTA button. We create an SVG circle on the page and track the mouse movement. We then kick off a loop that checks the distance between the circle and the mouse, then moves the circle towards the cursor at a predefined speed per animation loop (which is how we achieve the delay). We're also checking how close we are to the target button. We know the difference of the X/Y coordinates which means we have two sides of a triangle. BY THE POWER OF PYTHAGORAS (thanks high school math class) we can find the distance between the mouse and the button and apply a scaling effect as the mouse gets closer. 

---

## Interesting Web Bits

- Google Docs will now [convert Markdown on pasting or copy contents as Markdown](https://workspaceupdates.googleblog.com/2024/07/import-and-export-markdown-in-google-docs.html), which is pretty neat.
- Apparently you can use CSS vars to get the [width and height of the viewport WITHOUT any JS overhead](https://css-tip.com/screen-dimension/). 🤯
- [Hot Wax](https://www.lexaloffle.com/bbs/?pid=146729#p) is delightful mix between tetris and ... burning candles?
- I'm a big fan of using a [work journal](https://fev.al/posts/work-journal/) and it's interesting to see [everyone's approaches](https://news.ycombinator.com/item?id=40950584&utm_term=comment). I talk about my own approach of [keeping project logs](https://nathan-long.com/blog/keeping-a-project-log/) in a post from a few months ago.
- Stuff [like this](https://www.unihertz.com/products/jelly-star) reminds me of the tiny phones of the past. But would I ACTUALLY want a tiny phone...? 🤔
