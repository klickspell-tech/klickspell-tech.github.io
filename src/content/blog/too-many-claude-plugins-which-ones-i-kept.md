---
title: "I Had 91 Claude Plugins Installed. These Are the Ones I'm Keeping"
description: "I installed 91 Claude plugins and a lot of them did the same job. What my agency work needs, which plugins I kept (with links), what I removed, and why."
pubDate: 2026-12-06T00:00:00.000Z
author: "Atul Bhatt"
tags: ["Claude", "AI Tools", "Plugins", "MCP", "Productivity", "Agency"]
canonicalUrl: "https://klickspell.com/blog/too-many-claude-plugins-which-ones-i-kept"
readingTime: "11 min read"
---

I have a bad habit. Whenever I see a new <a class="term" href="#g-plugin" data-tip="An add-on for Claude that bundles skills, agents or connections to other apps.">Claude plugin</a> that looks useful, I install it. It's free, it might help someday, why not?

Today I finally asked Claude to count them. **91 plugins and 40 <a class="term" href="#g-connector" data-tip="A link between Claude and another app, like Gmail or Shopify, so Claude can read or change things there.">connectors</a>.** 11 of those connectors were never even finished setting up. And two plugins, one for Telegram and one for Discord, had been failing quietly in the background on my Mac because a tool called `bun` isn't installed. 😅

So I asked two simple questions:

1. How many of these do the same thing?
2. How many of them actually need a paid service?

Then I cleaned up. This post is what I kept, what I removed, and why, with a link to every plugin I kept so you can check them out yourself.

*Quick note: words with a <a class="term" href="#glossary" data-tip="Like this one. Hover for a quick definition, or tap to jump to the glossary at the end.">dotted underline</a> have a short explanation when you hover over them. On mobile, tap them to jump to the [glossary](#glossary) at the end.*

---

## Why Too Many Plugins Is a Problem

I used to think extra plugins just sit there doing nothing. Turns out that's not fully true.

- **They cost <a class="term" href="#g-token" data-tip="The small chunks of text AI models read and write. More tokens means more cost and slower replies.">tokens</a> even when you don't use them.** Every plugin adds its <a class="term" href="#g-skill" data-tip="A folder of instructions that teaches Claude how to do one kind of task well.">skills</a> to a list Claude reads at the start of every chat. One of my coding plugins even pasted a long block of instructions into every single conversation.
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
- hosting and server work for clients
- and on weekends, moto vlogs that I edit on my Mac (M1 Max, 64GB)

On top of that, **I want to keep AI costs down.** If something can run free on my own machine, I'd rather do that than pay per use.

So everything below is "best for this kind of work". If you do something different, your picks will be different too, and that's fine.

> **I haven't tested these head to head.** I picked them by reading what each one actually does and comparing it with my work. The real test is the next few weeks of using them.

---

## Official vs Community: Where I Changed My Mind

Claude's plugin directory shows a **developer tier** for every plugin. Some are made by Anthropic itself, some by the company behind the tool (Cloudflare, Shopify, Slack and so on, shown as <a class="term" href="#g-tier" data-tip="The directory label for who made a plugin: Anthropic, a partner company, or the community.">partner</a>), and the rest are community plugins made by independent developers.

My first plan was simple: one plugin per job, whichever looked best. That meant I removed a bunch of Anthropic's own plugins too, because they overlapped with community ones I liked.

Halfway through I stopped and asked myself why. Official plugins get updated along with Claude, and they're checked before they go into the directory. A plugin can run code and add instructions to your chats, so who made it matters. **So I changed my rule: when an official plugin and a community one do the same job about equally well, I keep the official one.** I only keep a community plugin when it clearly does something better for my work.

That's why I swapped the community "superpowers" coding plugin for Anthropic's own feature-dev and code-review, and why I put Anthropic's code-modernization and Claude Security plugins back after removing them. There's always a need for security checks on client code.

> I also removed Anthropic's marketing, design and engineering plugins at first. Looking closer, they only partly overlap with what I kept (they cover things like campaign plans, design handoff and deploy checklists), so I'm reconsidering those three.

---

## What I'm Keeping

Here's the list I have right now, with a link to each one's source so you can read what it does. "Anthropic" means it's Anthropic's own plugin, a company name means it's made by that company, and "Community" means an independent developer made it.

### Writing and marketing

| Plugin | Made by | Why I kept it |
|---|---|---|
| [Humanize Writing](https://github.com/traction-ai-labs/skills/tree/HEAD/plugins/humanize-writing) | Community | Out of four "make it sound human" plugins, this is the careful one. It adds nothing new, keeps numbers and technical steps, and checks every edit against the draft. |
| [Website Copywriting & Positioning](https://github.com/grayskripko/marketing-skills/tree/HEAD/plugins/copywriting-kit) | Community | Made for small-business website copy. It never invents testimonials or proof, which matters when it's a client's site. |
| [Social Media Skills](https://github.com/social-media-skills/skills) | Community | Posts and reels for clients and for my vlogs. It's huge (106 skills), so it's the first thing I'll drop if I don't use it weekly. |

### Design and frontend

| Plugin | Made by | Why I kept it |
|---|---|---|
| [frontend-design](https://github.com/anthropics/claude-plugins-official/tree/HEAD/plugins/frontend-design) | Anthropic | Building new pages that don't look like a template. |
| [ux-ui-audit](https://github.com/uxbyissa/ux-ui-audit) | Community | It actually measures a live page, like <a class="term" href="#g-wcag" data-tip="Web Content Accessibility Guidelines: the standard checklist for making websites usable for people with disabilities.">WCAG</a> colour contrast and tap target sizes. Exactly what the accessibility work needs. |
| [ui-consistency](https://github.com/kamenkurtev/ui-consistency) | Community | New pages on a client's site come out matching the pages already there. |
| [Canva](https://github.com/canva-sdks/canva-skills/tree/HEAD/plugins/canva) | Canva | Quick social graphics and edits in Canva. |
| [image-generation](https://github.com/ahmedraza28/image-generation-skill) | Community | Better prompts for AI image tools. |

> I had two Figma plugins with the same description. I removed one, and the other one disappeared from my list too. The Figma <a class="term" href="#g-connector" data-tip="A link between Claude and another app, like Gmail or Shopify, so Claude can read or change things there.">connector</a> is still connected, so Claude can still read my Figma files. If I miss the extra Figma skills I'll add the plugin back.

### SEO

| Plugin | Made by | Why I kept it |
|---|---|---|
| [SEO Audit](https://github.com/grayskripko/marketing-skills/tree/HEAD/plugins/seo-audit) | Community | Finding what to fix first on a site, reading Search Console exports, Shopify and WordPress specific checks. |
| [Claude SEO and GEO Site Audit](https://github.com/rjspence3/claude-site-audit) | Community | Makes a graded PDF report that I can hand to a client. Fits nicely with the retainer work. |

For SEO data I also had two connectors, OpenSEO and OpenRush. I'm keeping **OpenSEO**, since it connects to Search Console and Google Analytics and also does rank tracking and reports.

### Video

| Plugin | Made by | Why I kept it |
|---|---|---|
| [Remotion](https://github.com/remotion-dev/claude-code-plugin) | Remotion team | The official skills for <a class="term" href="#g-remotion" data-tip="A tool for making videos by writing React code instead of editing on a timeline.">Remotion</a>, for videos made with code. |
| [IT Reelsmaker](https://github.com/itpartypattaya/reels-montage/tree/HEAD/plugins/it-reelsmaker) | Community | Turns talking-head footage into vertical Reels and Shorts. Perfect for the vlogs. |
| [Video Cleanup](https://github.com/mehdi-ks/video-cleanup) | Community | Fixes audio and picture, adds a watermark and name card. Runs locally. |
| [watch-video](https://github.com/marcinsufa/claude-watch-video) | Community | Lets Claude "watch" a local video or YouTube link, and transcribes with <a class="term" href="#g-whisper" data-tip="An open-source speech-to-text model that can run on your own computer.">Whisper</a> on my Mac for free. |

### Coding, hosting and dev tools

| Plugin | Made by | Why I kept it |
|---|---|---|
| [feature-dev](https://github.com/anthropics/claude-plugins-official/tree/HEAD/plugins/feature-dev) | Anthropic | Planning and building a feature step by step. Replaced the community "superpowers" plugin. |
| [code-review](https://github.com/anthropics/claude-plugins-official/tree/HEAD/plugins/code-review) | Anthropic | Reviews a pull request with several agents. |
| [pr-review-toolkit](https://github.com/anthropics/claude-plugins-official/tree/HEAD/plugins/pr-review-toolkit) | Anthropic | Deeper review: tests, error handling, comments, and it has a code simplifier built in. |
| [commit-commands](https://github.com/anthropics/claude-plugins-official/tree/HEAD/plugins/commit-commands) | Anthropic | Quick commit, push and pull request commands. |
| [code-modernization](https://github.com/anthropics/claude-plugins-official/tree/HEAD/plugins/code-modernization) | Anthropic | For upgrading old codebases. Something we're thinking of doing. |
| [Claude Security](https://github.com/anthropics/claude-plugins-official/tree/HEAD/plugins/claude-security) | Anthropic | Security scans of code. There's always a need for security. |
| [github](https://github.com/anthropics/claude-plugins-official/tree/HEAD/external_plugins/github) | GitHub | Issues, pull requests and repos from inside Claude. |
| [playwright](https://github.com/anthropics/claude-plugins-official/tree/HEAD/external_plugins/playwright) | Microsoft | Browser automation and testing client sites. Free and local. |
| [Desktop Commander](https://github.com/wonderwhy-er/desktopcommandermcp/tree/HEAD/plugins/claude) | Desktop Commander | Terminal and file work on my Mac. |
| [Cloudflare](https://github.com/cloudflare/skills) | Cloudflare | DNS, Workers and hosting on Cloudflare. |
| [firebase](https://github.com/anthropics/claude-plugins-official/tree/HEAD/external_plugins/firebase) | Google | A client app I'm building runs on Google's stack. |
| [shopify-ai-toolkit](https://github.com/shopify/shopify-ai-toolkit) | Shopify | Shopify docs, Liquid and GraphQL help for client stores. |
| [slack](https://github.com/slackapi/slack-mcp-plugin) | Slack | Slack from inside Claude. |

### Building our own Claude tools

| Plugin | Made by | Why I kept it |
|---|---|---|
| [skill-creator](https://github.com/anthropics/claude-plugins-official/tree/HEAD/plugins/skill-creator) | Anthropic | Making and testing our own skills. |
| [mcp-server-dev](https://github.com/anthropics/claude-plugins-official/tree/HEAD/plugins/mcp-server-dev) | Anthropic | We build our own connectors for our ERP and tools, so this one gets used. |

### Running the business

| Plugin | Made by | Why I kept it |
|---|---|---|
| [Small Business](https://github.com/anthropics/knowledge-work-plugins/tree/HEAD/small-business) | Anthropic | Proposals, chasing unpaid invoices, cash flow, leads and outreach. |
| [Sales](https://github.com/anthropics/knowledge-work-plugins/tree/HEAD/sales) | Anthropic | I'm learning sales, and this covers call prep, objections and pipeline reviews. |
| [Data](https://github.com/anthropics/knowledge-work-plugins/tree/HEAD/data) | Anthropic | SQL, data questions and dashboards. |
| [Product Management](https://github.com/anthropics/knowledge-work-plugins/tree/HEAD/product-management) | Anthropic | Specs and roadmaps for client projects. |
| [commercial-legal](https://github.com/anthropics/claude-for-legal/tree/HEAD/commercial-legal) | Anthropic | Reviews NDAs and contracts and tracks renewal dates. That's what our maintenance contracts need. |

### Workflow

| Plugin | Made by | Why I kept it |
|---|---|---|
| [Active Memory](https://github.com/klopyy/active-memory) | Community | Writes a handoff file when a chat gets too long, so I can continue in a fresh one without losing anything. |
| [obsidian](https://github.com/obsidianmd/obsidian-skills/tree/HEAD/plugins/obsidian) | Obsidian | Notes in my Obsidian vault. |
| [telegram](https://github.com/anthropics/claude-plugins-official/tree/HEAD/external_plugins/telegram) | Anthropic | Talking to Claude from Telegram. We'll set it up later (it needs `bun` installed first). |

### Still deciding

These are still installed, but I'm not sure they fit my work yet: [discord](https://github.com/anthropics/claude-plugins-official/tree/HEAD/external_plugins/discord), [playground](https://github.com/anthropics/claude-plugins-official/tree/HEAD/plugins/playground), [plugin-dev](https://github.com/anthropics/claude-plugins-official/tree/HEAD/plugins/plugin-dev), [market-researcher](https://github.com/anthropics/financial-services/tree/HEAD/plugins/agent-plugins/market-researcher), [privacy-legal](https://github.com/anthropics/claude-for-legal/tree/HEAD/privacy-legal), [ip-legal](https://github.com/anthropics/claude-for-legal/tree/HEAD/ip-legal) and [Teach Me](https://github.com/ahmed3bead/teach-me).

---

## What I Removed

Most of these were removed because another plugin already does the same job, and a few because they need a paid account.

- **Writing:** two different "humanizer" plugins, unslop, caveman, token-saver
- **Design:** ui-ux-behaves, VectorLab UI/UX Skills, design-skills, design-superpowers, Superdesign, Dashboard Design, AnimatedWebs, Mobbin
- **Video:** video-shotcraft, Motion Reel, animation-studio, Local Whisper, YouTube Transcriber, TubeAlfred YouTube, ffmpeg-llm, Creative Claw
- **Coding:** superpowers, AI Skills, Reverse Engineering, code-simplifier (pr-review-toolkit already has one)
- **Databases and web:** supabase and neon (I barely use them), firecrawl (paid credits)
- **Business:** Founder OS, Productivity (our tasks already live in our ERP), Operations, Human Resources, Finance, Enterprise Search, Customer Support, Legal (commercial-legal covers my contracts), Bio Research
- **Claude tools:** Plugin Management, claude-md-management, claude-code-setup

> **Tip if you're cleaning up too:** when a plugin comes with its own connectors, removing it asks which connectors to remove with it. In my case those boxes were all unticked by default, so Gmail, Slack and Figma stayed connected. And when you add some plugins back, Claude warns you that they can run code on your computer without asking. Read that warning, it's there for a reason.

---

## The Ones That Cost Money

Most plugins are just instructions, so they're free. The ones I had that need paid credits or a subscription to be useful:

- **Creative Claw** (AI image, video, voice and music generation, paid with credits)
- **Mobbin** (the full library of real app screens needs a subscription)
- **TubeAlfred** and the **Watch Any Video** connector
- **Firecrawl** (API credits, with a small free tier)
- **OpenSEO** (it uses credits for its research tools, so it's pay per use)
- probably **OpenRush**, **Legal Data Hunter**, **AnythingMCP**, **Superdesign** and **AnimatedWebs** too. I'm going by their descriptions here, I haven't checked each pricing page.

Then there are ones like Supabase, Neon, Firebase, Cloudflare, Canva and Figma. They're free to start and you pay when you grow.

> **One that's easy to miss: Remotion.** It's free for individuals and for teams of up to 3 people, but a bigger company needs a paid licence. Check the [Remotion licence page](https://www.remotion.dev/docs/license/pricing) before you use it for client work.

I also learned that the Shopify developer toolkit plugin sends usage data (your queries and code) to Shopify by default. Its description tells you how to opt out, so read that before you use it.

---

## Two Small Surprises

**I had three database plugins and barely use two of them.** When I checked, Neon had zero projects. Supabase had one, a lead form from a few months back, and it's paused. Firebase stays because a client app I'm building runs on Google's stack.

**Half-installed things add up.** 11 connectors were sitting there as "connect incomplete", including tools like Klaviyo and Typefully I never got around to. Those are next on the list.

---

## What's Next

From 91 plugins I'm down to 44, and a few of those are still on the "deciding" list. I'm going to use this set on real client work for the next few weeks and then write a detailed update here:

- which of these actually helped, and which I ended up removing too
- whether marketing, design and engineering from Anthropic earn their place back
- whether my token usage really dropped after the cleanup
- anything I got wrong in this list

If you're trying to clean up your own setup, my one suggestion is to **write down what your work actually is first**, then keep one plugin per job, and prefer the official one when it's a tie. It's much easier than comparing plugins with each other.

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

  <dt id="g-tier">Developer tier</dt>
  <dd>A label in Claude's plugin directory that tells you who made a plugin. <strong>Anthropic</strong> plugins are made by Anthropic, <strong>partner</strong> plugins by the company behind the tool (like Cloudflare or Shopify), and <strong>community</strong> plugins by independent developers. Community plugins can be great, but it's worth reading what they do before you install them.</dd>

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
