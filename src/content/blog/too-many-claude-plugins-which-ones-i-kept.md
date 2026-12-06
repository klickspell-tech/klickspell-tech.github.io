---
title: "I Had 91 Claude Plugins Installed. These Are the Ones I'm Keeping"
description: "I installed 91 Claude plugins and a lot of them did the same job. What my agency work needs, which plugin I'm keeping from each group, and why."
pubDate: 2026-12-06T00:00:00.000Z
author: "Atul Bhatt"
tags: ["Claude", "AI Tools", "Plugins", "MCP", "Productivity", "Agency"]
canonicalUrl: "https://klickspell.com/blog/too-many-claude-plugins-which-ones-i-kept"
readingTime: "8 min read"
---

I have a bad habit. Whenever I see a new <a class="term" href="#g-plugin" data-tip="An add-on for Claude that bundles skills, agents or connections to other apps.">Claude plugin</a> that looks useful, I install it. It's free, it might help someday, why not?

Today I finally asked Claude to count them. **91 plugins and 40 <a class="term" href="#g-connector" data-tip="A link between Claude and another app, like Gmail or Shopify, so Claude can read or change things there.">connectors</a>.** 11 of those connectors were never even finished setting up. And two plugins, one for Telegram and one for Discord, had been failing quietly in the background on my Mac because a tool called `bun` isn't installed. I have never used either of them. 😅

So I asked two simple questions:

1. How many of these do the same thing?
2. How many of them actually need a paid service?

This post is what came out of that, and the list I'm cutting down to. I'm sharing it because I'm pretty sure I'm not the only one with a plugin list like this.

*Quick note: words with a <a class="term" href="#glossary" data-tip="Like this one. Hover for a quick definition, or tap to jump to the glossary at the end.">dotted underline</a> have a short explanation when you hover over them. On mobile, tap them to jump to the [glossary](#glossary) at the end.*

---

## Why Too Many Plugins Is a Problem

I used to think extra plugins just sit there doing nothing. Turns out that's not fully true.

- **They cost <a class="term" href="#g-token" data-tip="The small chunks of text AI models read and write. More tokens means more cost and slower replies.">tokens</a> even when you don't use them.** Every plugin adds its <a class="term" href="#g-skill" data-tip="A folder of instructions that teaches Claude how to do one kind of task well.">skills</a> to a list Claude reads at the start of every chat. One of my coding plugins even pastes a long block of instructions into every single conversation.
- **A lot of them overlap.** I had **four** plugins whose only job is to make text sound less like AI. I had **two Figma plugins with the exact same description.** I had around ten plugins for UI/UX design rules.
- **Some quietly need a paid account.** You install them, they look free, and then the useful part needs credits or a subscription.

> If you're wondering how much the idle plugins cost, I haven't measured it yet. That's one of the things I want to check in the follow-up post.

---

## What I Actually Need

"Best plugin" means nothing without knowing what the work is. So here's mine.

I run Klickspell, a small agency. On a normal week I'm doing some mix of:

- client websites and Shopify stores
- SEO audits, and keeping an eye on Search Console for clients on a monthly retainer
- accessibility fixes for a client who needs <a class="term" href="#g-ada" data-tip="The Americans with Disabilities Act. US businesses are expected to make their websites usable for people with disabilities.">ADA</a> compliance
- ERPNext work, plus building our own connectors so Claude can talk to our ERP and tools
- and on weekends, moto vlogs that I edit on my Mac (M1 Max, 64GB)

On top of that, **I want to keep AI costs down.** If something can run free on my own machine, I'd rather do that than pay per use.

So everything below is "best for this kind of work". If you do something different, your picks will be different too, and that's fine.

> **I haven't tested these head to head.** I picked them by reading what each one actually does and comparing it with my work. The real test is the next few weeks of using them.

---

## What I'm Keeping From Each Group

Here's the short version. One plugin per job, sometimes two when they do clearly different things.

| Job | Keeping | Dropping |
|---|---|---|
| Making text sound less like AI | humanize-writing | two different "humanizer" plugins, unslop |
| Figma | figma | the duplicate Figma plugin |
| UI/UX design | frontend-design, ux-ui-audit, ui-consistency | ui-ux-behaves, vectorlab-ux-skills, design-skills, design, design-superpowers, superdesign, dashboard-design |
| Website copy | copywriting-kit | copy-that-sells, marketing, marketing-psychology, brand-voice |
| SEO | seo-audit, claude-site-audit, OpenSEO connector | OpenRush connector |
| Videos made with code | remotion, it-reelsmaker | video-shotcraft, motion-reel, animation-studio |
| Transcribing video | watch-video | local-whisper, youtube-transcriber, TubeAlfred, Watch Any Video |
| Video cleanup | video-cleanup | ffmpeg-llm |
| Coding workflow | superpowers, pr-review-toolkit, commit-commands | zizi-skills, feature-dev, engineering, code-review, code-simplifier |
| Chat handoff and token saving | active-memory | token-saver, caveman |
| Scraping and browsing | playwright, Parallel Search connector | firecrawl |
| Running the business | small-business | sales, founderos, operations, productivity |
| Legal | commercial-legal | legal, privacy-legal, ip-legal, Legal Data Hunter |
| Building skills and connectors | skill-creator, mcp-server-dev | plugin-dev, cowork-plugin-management, claude-md-management, claude-code-setup |

A few of these need a bit more explanation.

### Text that doesn't sound like AI

I went with **humanize-writing** because it's the most careful one. It doesn't add anything the draft didn't say, it keeps numbers and technical steps as they are, and it checks every edit against the original. When it's a client's text, that matters more than style.

> If you write in German too, unslop handles both German and English. I'm learning German, so I might come back to that one later.

### UI/UX design

Ten plugins for this was too much. I kept three because they each do a different job:

- **frontend-design** for building new pages
- **ux-ui-audit** for checking existing sites. It actually measures things like <a class="term" href="#g-wcag" data-tip="Web Content Accessibility Guidelines: the standard checklist for making websites usable for people with disabilities.">WCAG</a> colour contrast and tap target sizes, which is exactly what the accessibility work needs.
- **ui-consistency**, so a new page on a client's site matches the pages already there

The rest mostly repeat these. Superdesign also needs its own account.

### SEO

**seo-audit** is for finding what to fix first. **claude-site-audit** makes a graded PDF report that I can hand to a client, which fits nicely with the retainer work.

For SEO data I had two connectors, OpenSEO and OpenRush. **OpenSEO** connects to Search Console and Google Analytics and also does rank tracking and reports, so it covers what OpenRush does and more.

### Video

For the vlogs, **it-reelsmaker** takes talking-head footage and turns it into vertical Reels and Shorts, and **remotion** is the official skill set from the <a class="term" href="#g-remotion" data-tip="A tool for making videos by writing React code instead of editing on a timeline.">Remotion</a> team.

For transcription, **watch-video** handles both local files and YouTube links, and runs <a class="term" href="#g-whisper" data-tip="An open-source speech-to-text model that can run on your own computer.">Whisper</a> on my Mac for free. Two of the others I had (TubeAlfred and the Watch Any Video connector) are paid, and my laptop can do the job anyway.

### Running the business and legal

**small-business** covers proposals, chasing unpaid invoices, cash flow, leads and outreach. Our tasks already live in our ERP, so the separate productivity plugin was just doing the same thing twice.

For legal, **commercial-legal** reviews NDAs and contracts and tracks renewal dates. That's what I need for our maintenance contracts. I don't need privacy or patent tooling right now.

---

## The Ones That Cost Money

This was the second question. Most plugins are just instructions, so they're free. The ones that need paid credits or a subscription to be useful:

- **Creative Claw** (AI image, video, voice and music generation, paid with credits)
- **Mobbin** (the full library of real app screens needs a subscription)
- **TubeAlfred** and the **Watch Any Video** connector
- **Firecrawl** (API credits, with a small free tier)
- **OpenSEO** (it estimates the cost before running some checks, so it's pay per use)
- probably **OpenRush**, **Legal Data Hunter**, **AnythingMCP**, **Superdesign** and **AnimatedWebs** too. I'm going by their descriptions here, I haven't checked each pricing page.

Then there are ones like Supabase, Neon, Firebase, Cloudflare, Canva and Figma. They're free to start and you pay when you grow.

> **One that's easy to miss: Remotion.** It's free for individuals and for teams of up to 3 people, but a bigger company needs a paid licence. Check the [Remotion licence page](https://www.remotion.dev/docs/license/pricing) before you use it for client work.

I also learned that the Shopify developer toolkit plugin sends usage data (your queries and code) to Shopify by default. Its description tells you how to opt out, so read that before you use it.

---

## Two Small Surprises

**I had three database plugins and barely use two of them.** When I checked, Neon had zero projects. Supabase had one, a lead form from a few months back, and it's paused. Firebase stays because a client app I'm building runs on Google's stack.

**Half-installed things add up.** 11 connectors were sitting there as "connect incomplete", including tools like Klaviyo and Typefully I never got around to. Those are going too.

---

## What's Next

From 91 plugins I'm going down to around 25. I'm going to use this set on real client work for the next few weeks and then write a detailed update here:

- which of these actually helped, and which I ended up removing too
- whether my token usage really dropped after the cleanup
- anything I got wrong in this list

If you're trying to clean up your own setup, my one suggestion is to **write down what your work actually is first**, then keep one plugin per job. It's much easier than comparing plugins with each other.

And if you've got a plugin you swear by that isn't on my list, tell me in the comments or message me. I'd love to know what I missed. Till then, happy debugging👍

---

<dl class="glossary" id="glossary">
  <dt id="g-plugin">Claude plugin</dt>
  <dd>An add-on you install in Claude. A plugin can bundle skills, helper agents and connections to other apps. Most are free to install. Some only work properly with a paid account on another service.</dd>

  <dt id="g-connector">Connector</dt>
  <dd>A connection between Claude and another app, such as Gmail, Shopify or Figma. It lets Claude read or change things in that app for you. Under the hood these use <strong>MCP</strong> (Model Context Protocol), an open standard for plugging AI into tools.</dd>

  <dt id="g-token">Token</dt>
  <dd>AI models read and write text in small chunks called tokens, roughly a few characters each. Everything Claude reads in a chat, including the list of installed skills, counts toward the tokens it uses. More tokens means higher cost and slower replies.</dd>

  <dt id="g-skill">Skill</dt>
  <dd>A folder of instructions that teaches Claude how to do one kind of task well, like auditing a page or writing a contract summary. Claude sees a short description of every installed skill in each chat, and opens the full instructions only when it needs one.</dd>

  <dt id="g-ada">ADA</dt>
  <dd>The Americans with Disabilities Act. It's a US law, and businesses there are expected to make their websites usable for people with disabilities, for example people using screen readers or only a keyboard.</dd>

  <dt id="g-wcag">WCAG</dt>
  <dd>The Web Content Accessibility Guidelines. It's the checklist most accessibility work follows, covering things like colour contrast, text alternatives for images and keyboard navigation. ADA compliance work usually uses WCAG as the yardstick.</dd>

  <dt id="g-remotion">Remotion</dt>
  <dd>A tool for making videos by writing React code instead of dragging clips on a timeline. It's handy for videos with lots of text, numbers or repeatable templates. It's free for individuals and small teams, and bigger companies need a paid licence.</dd>

  <dt id="g-whisper">Whisper</dt>
  <dd>An open-source speech-to-text model from OpenAI. You can run it on your own computer for free, so your audio never leaves your machine. On a recent Mac it's fast enough for normal video lengths.</dd>
</dl>

---

*Drowning in AI tools and not sure which ones your business actually needs? [Talk to us at Klickspell](https://klickspell.com/#contact), we're happy to help.*
