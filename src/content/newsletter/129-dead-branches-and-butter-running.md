---
title: "Dead Branches and Butter Running"
issue: 129
pubDate: 2026-03-16T08:00:00-0400
description: "In which I prune dead git branches and think about making butter while moving."
---

Hey friends,

Last week had Pi Day, a mathematical excuse to enjoy the most noble of desserts. Hope you had a little pie in your week (or in your future)!

---

## Things I Wrote ✍️

If you run `git branch` in your repos, how many **dead branches** pop up? Branches that have long since been merged into main but are just ... hanging around. Languishing on your hard drive.

Fortunately there's a very easy way to tidy up with this one-line script as a little bit of Git arboriculture:

`git fetch -p && git branch --format '%(refname:short) %(upstream:track)' | awk '$2=="[gone]" {print $1}' | xargs -r git branch -D`

And because I firmly beleive you should never paste things into your terminal that you don't understand, you can [head on over to my recent post](https://nathan-long.com/blog/git-remove-dead-branches/) for a breakdown explanation of what's going on in there.

Happy pruning! 

---

## Interesting Web Bits 🍿

**Web Stuff:**

* Oxfmt is [looking pretty good these days](https://oxc.rs/blog/2026-02-24-oxfmt-beta). I do not miss arguing over whitespace...
* Lea Verou show us how we can [use external dependency maps today](https://lea.verou.me/blog/2026/external-import-maps-today/), and if you're not sure what that means, you can read her original post of how [web dependencies are broken](https://lea.verou.me/blog/2026/web-deps/).
* For better XSS protection, [`setHTML()` will eventually ship](https://hacks.mozilla.org/2026/02/goodbye-innerhtml-hello-sethtml-stronger-xss-protection-in-firefox-148/) and reduce the need for `innerHTML()`
* 11ty is now [Build Awesome](https://www.zachleat.com/web/build-awesome/)... a name that I don't find particularly awesome but 🤷. 

**Other Stuff:**

* "The trick is not to play zero sum games. This is what I have been saying the whole time. [Go create value for others and don’t worry about the returns.](https://geohot.github.io//blog/jekyll/update/2026/03/11/running-69-agents.html)"
* An interesting look at what [science-fiction is becoming](https://www.typebarmagazine.com/science-fiction-is-dying-long-live-post-sci-fi) in our literary culture. Dying? Changing? Will it come back as something else? Either way the future has always been weird.
* Have you ever thought of [churning butter while you run?](https://www.runnersworld.com/news/a70683169/how-to-make-butter-while-running/) Burn AND generate calories at the same time. Multi-tasking perfected...

**Weird, Watch, and Play:**

* 👽 Listen to a [bubble-sorted version](https://parametricavocado.itch.io/amen-sorting) of the famous [Amen Break](https://www.youtube.com/watch?v=qwQLk7NcpO4) drum solo. (You may not know the name, but I guarantee you've heard it before).
* 👽 (Flashing warning) [Cache Monet](https://cachemonet.com/) explores "the collisions that occur between two randomly generated arrays" (while set to music... which is not random). Hard to say what's being communicated here... but it's certainly an ~~experience~~ artistic expression.
* 👽 Have a specific stain on a specfic fabric? The internet [has got you](https://spotless.neocities.org/).
