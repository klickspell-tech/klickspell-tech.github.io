---
title: "Can Fake Bot Traffic Put Your Website on Top of Google? I Watched the Viral Hack So You Don't Have To"
description: "A short video is going around telling business owners to use a Python script, a custom browser and a million IP addresses to fake traffic and rank on Google. Here's why it doesn't work, what it actually does to your site, and what to do instead."
pubDate: 2026-11-08T00:00:00.000Z
author: "Atul Bhatt"
tags: ["SEO", "Google Search", "Bot Traffic", "Analytics", "Shopify", "Business Owners"]
canonicalUrl: "https://klickspell.com/blog/fake-bot-traffic-wont-rank-your-website-on-google"
readingTime: "6 min read"
---

This Sunday I downloaded a short video that's doing the rounds. Dark room, glowing keyboard, two monitors full of code, and big captions saying it's "a hack for all the business owners that have a website being hosted".

The hack goes like this:

- write a custom **Python script** that runs a custom browser
- keep a text file with "like a **million IP addresses**"
- make the browser keep switching IPs and **refreshing your link** again and again
- randomise the timing "so that way it doesn't look suspicious that it's a bot/crawler doing it"
- and then, according to the video, you become a high-traffic website and Google "puts you automatically on top"

It's 40 seconds long and it sounds very confident. I build and look after websites for a living, a lot of them Shopify stores, and I know store owners see these clips between orders and wonder if they're missing a trick. So I wanted to write down what I'd say if a client sent me this on WhatsApp.

**Short answer: please don't do this.** It won't move your ranking, and it can quietly break things you actually depend on.

*Quick note: words with a <a class="term" href="#glossary" data-tip="Like this one. Hover for a quick definition, or tap to jump to the glossary at the end.">dotted underline</a> have a short explanation when you hover over them. On mobile, tap them to jump to the [glossary](#glossary) at the end.*

---

## Google doesn't rank you on how many people open your page

The whole hack is built on one idea: more visits means higher ranking. That's just not how Google works.

When your page loads, Google isn't sitting there counting it. A bot that opens `yourstore.com` a thousand times a day is talking to **your server**, not to Google. Google has no reason to see it, let alone reward it.

What Google actually looks at is mostly about whether your page is the best answer for a search: what's on the page, how well it matches the question, links from other sites, whether the site is fast and works on mobile, and so on. Raw visits to your URL aren't on that list.

> If you're wondering how you'd even prove this to yourself: open <a class="term" href="#g-search-console" data-tip="Google's free tool that shows how your site appears in Google Search: searches, clicks, positions and problems.">Google Search Console</a> for your site. It only reports what happened **on Google's results pages**. A bot hitting your site directly simply doesn't show up there.

---

## "But I heard Google uses clicks"

This one is actually fair to ask, because it's half true.

Yes, Google does use click data. In the 2023 US antitrust trial against Google, one of their search VPs, Pandu Nayak, confirmed a system called <a class="term" href="#g-navboost" data-tip="A Google ranking system that learns from how people click on search results over time.">Navboost</a> that learns from how people interact with search results.

But notice the important bit: **clicks on Google's search results.** Someone searches, sees ten results, picks one, and stays (or comes back and picks another). A script refreshing your link never does a search on Google, so it never creates that signal at all.

And if you upgraded the script to actually search on Google and click your result? That's exactly what Google calls <a class="term" href="#g-machine-traffic" data-tip="Google's name for sending automated queries or clicks to Google Search. It's listed as a spam practice.">machine-generated traffic</a>. It's listed by name in [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies), which say it "violate[s] our spam policies and the Google Terms of Service". Breaking those rules can get a site ranked lower or dropped from results completely, sometimes through a <a class="term" href="#g-manual-action" data-tip="A penalty a Google reviewer puts on a site for breaking its spam policies. It shows up in Search Console.">manual action</a>.

So the best case is Google ignores it. The worst case is the opposite of what you wanted 😬

---

## Random timing doesn't make a bot look human

The video's trick for hiding the bot is to randomise the timing. Honestly, that's the very first thing anyone would think of, which is why spam-detection systems have been looking past it for years.

A real visitor scrolls, moves the mouse, reads, clicks around, comes from a real device on a normal home or mobile connection, and shows up through search, Instagram, WhatsApp links and so on. A script that opens one URL and leaves, from a list of rented IPs, looks nothing like that, however random the gaps are.

> To be clear, I haven't run this script myself and I'm not going to. But Google's own policy page is very clear about where it stands on automated traffic, and that's enough for me not to risk any client's site on it.

---

## What it actually does: ruins your own numbers

None of these videos mention this, but for a business it's probably the worst bit.

<a class="term" href="#g-ga4" data-tip="Google Analytics 4, the free analytics tool most websites and Shopify stores use to track visitors and sales.">GA4</a> does filter out known bots automatically, using the <a class="term" href="#g-iab-list" data-tip="An industry list of known bots and crawlers. GA4 uses it to drop obvious bot traffic from reports.">IAB bots list</a>. But a custom browser built to look like Chrome isn't on any list. So that traffic lands in your reports as "real" visitors.

Now think about what you use those reports for:

- Your **conversion rate** falls through the floor, because thousands of "visitors" never buy anything.
- Your **ad audiences** get filled with bots. If you run Google or Meta ads with retargeting, you're now paying to show ads to traffic that was never human.
- You can't tell anymore if a campaign or a new landing page actually worked, because the baseline is fake.

On the Shopify stores we look after, decisions about ads, offers and even which products to push come straight from these numbers.

---

## And the "million IP addresses" part

Nobody has a million IP addresses lying around. In practice this means renting <a class="term" href="#g-proxy" data-tip="A middleman server that sends your traffic out from a different IP address. Residential proxies use IPs from real home connections.">proxies</a>, often "residential" ones that route your traffic through other people's home internet connections. Some of those networks are built from apps or devices where the owner has no real idea they're part of it.

So on top of not working, you're paying for it, and you might be paying for something shady. Not worth it for your brand.

---

## So what actually helps you rank?

Nothing glamorous, and definitely nothing you can do in 40 seconds. But these do work:

1. **Set up Search Console** and see which searches you already show up for. Often you're on page two for something useful, and a better page title or one improved section moves you up.
2. **Fix the technical basics.** Fast pages, working mobile layout, clean structure. We wrote up [how we got a 99 PageSpeed score](https://klickspell.com/blog/how-we-achieved-99-pagespeed-score-case-study) and [how we fixed our technical SEO and schema](https://klickspell.com/blog/how-we-overhauled-our-technical-seo-and-schema-architecture) if you want the details.
3. **Write pages that answer what your customers actually ask.** The questions you get on WhatsApp or over the phone are great blog post and FAQ ideas.
4. **Collect real reviews.** For stores, product reviews help both shoppers and search. Here's [how we set up Judge.me on Shopify](https://klickspell.com/blog/install-configure-judgeme-reviews-shopify).
5. **Earn real mentions and links**: local directories, partners, suppliers, press, collaborations. Slow, but it's the stuff that lasts.
6. **Watch real visitors, not fake ones.** Something like [Microsoft Clarity](https://klickspell.com/blog/setup-microsoft-clarity-shopify-analytics) shows you where real people get stuck on your site.

If someone offers to "boost your ranking with traffic", ask them one question: *is this traffic coming from real people searching on Google?* If the honest answer is no, walk away 👍

---

## Glossary

<dl class="glossary" id="glossary">
  <dt id="g-search-console">Google Search Console</dt>
  <dd>A free tool from Google that shows how your site performs in Google Search: which searches you appear for, your average position, how many people clicked, and any problems Google found. It only covers what happens on Google, not visits from elsewhere.</dd>

  <dt id="g-navboost">Navboost</dt>
  <dd>A Google ranking system that uses past click behaviour on search results to adjust which pages rank higher. Google confirmed it exists during the 2023 US antitrust trial. It's based on how real searchers click on <strong>Google's results pages</strong>, not on direct visits to your site.</dd>

  <dt id="g-machine-traffic">Machine-generated traffic</dt>
  <dd>Google's term for automated queries and clicks sent to Google Search, for example bots that search and click results. It's one of the practices listed in Google's spam policies and is against Google's Terms of Service.</dd>

  <dt id="g-manual-action">Manual action</dt>
  <dd>A penalty that a human reviewer at Google applies to a site that breaks its spam policies. Pages can drop in rankings or be removed. You'll see it in the <code>Manual actions</code> report in Search Console.</dd>

  <dt id="g-ga4">GA4</dt>
  <dd>Google Analytics 4, the current version of Google Analytics. Most websites and Shopify stores use it to track visitors, where they came from and what they bought. Ad platforms and business decisions often lean on its numbers.</dd>

  <dt id="g-iab-list">IAB bots list</dt>
  <dd>The IAB/ABC International Spiders and Bots List, an industry list of known crawlers and bots. GA4 uses it to automatically drop traffic from bots that identify themselves. Bots that pretend to be normal browsers aren't caught by it.</dd>

  <dt id="g-proxy">Proxy (residential proxy)</dt>
  <dd>A server that forwards your internet traffic so it appears to come from a different IP address. Residential proxies use IP addresses from real home connections, which makes the traffic look more like normal users. Where those IPs come from isn't always clear or fair to the people behind them.</dd>
</dl>

---

*Seen some other "SEO hack" doing the rounds and not sure if it's legit? [Talk to us at Klickspell](https://klickspell.com/#contact), we're happy to take a look with you.*

If you've come across a version of this hack that I missed, or you tried something like it and saw what happened, drop it in the comments. Till then, happy ranking (the real way) 👍
