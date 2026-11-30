---
title: "Internet Voices and Not Doing the Thing"
issue: 15
pubDate: 2023-11-13T10:43:59-0500
---

Hey folks!

Another week closer to the annual Wow-Nathan-That's-A-Lot-Of-Pies-Are-You-Sure-You-Want-Another Day...

<small>And yes... Yes, I do... 🥧😈</small>

## Thinking Too Hard

I've been thinking about discoverability lately, and it feels that it's harder than it used to be to hear unique voices in the web industry. Part of it is that I'm off of Twitter and have resisted hopping onto the Fediverse and Mastodon or BlueSky or Threads or ... [SOCIAL EXHAUSTION INTENSIFIES] ... But where I HAVE found enjoyment and value is dredging up my RSS reader and slowly hunting down interesting personal websites.

And I think hunting is a good word for it because it requires intentional effort and selection. But now I only really hear from the people I want to, and I get to see things that might not get boosted in other channels. The downside is that it's consumption-based—I don't get to interact with people much in this way.

Messing with my RSS feeds got me thinking though. Awhile ago I found that feeds don't have to be style-less blobs of XML data. Like [Dave Rupert's feed](https://daverupert.com/atom.xml) you can actually [style XML data](https://darekkay.com/blog/rss-styling/). Which made me think, if OPML is basically XML, could we style that too?

And we can! I created an [XSL stylesheet](https://github.com/nathanlong/nathanlong.github.io/blob/main/public/xsl/voices.xsl) for direct ingestion of [OPML files](https://github.com/nathanlong/nathanlong.github.io/blob/main/content/voices/feeds.opml) from Feedly. [You can see it here.](https://nathan-long.com/voices.xml)

I hope as people start taking more to publishing on the web that we can see these types of lists show up everywhere and collectively boost the voices that have something interesting to say!

## Interesting Web Bits

* [HTMX has a Javascript API](https://putyourlightson.com/articles/htmx-has-a-javascript-api-btw) that may be all you need for simple tasks.
* [New CSS math in rem() and mod()](https://danielcwilson.com/posts/mathematicss-rem-mod/), and that's rem for REMainder, not Relative-EM units...
* Erik persuades us to [use the power of the Light DOM inside the Shadow DOM](https://meyerweb.com/eric/thoughts/2023/11/01/blinded-by-the-light-dom/)
* [Things That Aren't Doing the Thing](https://strangestloop.io/essays/things-that-arent-doing-the-thing)... so easy to do THESE things instead of THE thing...
* A neat visualization using mapbox to show [why we have built our cities vertically](https://especiales.eldiario.es/spain-lives-in-flats/)
