---
title: "How I Check a Claude Plugin Before Installing It Now"
description: "After cleaning up 91 Claude plugins, I now check a few things before installing a new one: who made it, what it can run, where it sends data, and what it costs."
pubDate: 2026-12-09T00:00:00.000Z
author: "Atul Bhatt"
tags: ["Claude", "AI Tools", "Plugins", "Security", "Checklist"]
canonicalUrl: "https://klickspell.com/blog/how-to-check-a-claude-plugin-before-installing"
readingTime: "6 min read"
---

A few days ago I went from 91 Claude plugins down to 44. I wrote about that cleanup [here](https://klickspell.com/blog/too-many-claude-plugins-which-ones-i-kept).

While removing them one by one, I kept noticing small things on each plugin's page that I had completely ignored when I installed them. Who made it. Whether it can run code on my computer. Which websites it can send data to.

So this post is the checklist I'm going to use from now on, before I click "Add" on anything. It's short, and every point comes from something I actually ran into during that cleanup.

*Quick note: words with a <a class="term" href="#glossary" data-tip="Like this one. Hover for a quick definition, or tap to jump to the glossary at the end.">dotted underline</a> have a short explanation when you hover over them. On mobile, tap them to jump to the [glossary](#glossary) at the end.*

---

## 1. Who Made It?

Every plugin in Claude's directory shows a **developer tier**. There are three kinds:

- **Anthropic:** made by Anthropic itself
- **Partner:** made by the company behind the tool, like Cloudflare, Shopify or Slack
- **Community:** made by an independent developer

Community doesn't mean bad. Some of my favourite plugins are community ones. But it does mean you should read a bit more before installing.

My rule now: **when an official plugin and a community one do the same job about equally well, I keep the official one.**

---

## 2. Does It Only Add Instructions, or Can It Run Code?

This one I really didn't know about.

On a plugin's page, under "Safety and access", Claude tells you what kind of plugin it is. Some say **"Only adds instructions for Claude"**. That's a plugin made only of <a class="term" href="#g-skill" data-tip="A folder of instructions that teaches Claude how to do one kind of task well.">skills</a>, basically text.

Others can do more. When I added Anthropic's code-modernization plugin back, Claude stopped me with a box saying that in sessions on my computer, it **can run code there without asking**. That's because it includes <a class="term" href="#g-hook" data-tip="A small script a plugin runs automatically when something happens, like when you send a message.">hooks</a>, which are scripts that run on their own.

> That warning is there for a reason. Read it, and only click Continue for plugins from people you trust.

Hooks also explain something I noticed earlier: one of my coding plugins was pasting a long block of instructions into **every single chat**. That's a hook at work. Useful if you want it, expensive if you don't.

---

## 3. Where Can It Send Data?

Plugins that come with a <a class="term" href="#g-connector" data-tip="A link between Claude and another app, like Gmail or Shopify, so Claude can read or change things there.">connector</a> show a list called **"Can send data to these services"**.

When I opened Anthropic's Marketing plugin, that list had a dozen services on it, including Ahrefs, Amplitude, Canva, Figma, HubSpot, Klaviyo, Notion, Similarweb, Slack and Supermetrics. That's not a red flag on its own. It just means the plugin can work with all those tools if you connect them. But it's good to know what you're agreeing to.

Also check the description for **telemetry**. The Shopify developer toolkit says right in its description that its scripts send usage data (your queries and code) to Shopify by default, and how to turn that off. Most people never read that line.

---

## 4. Does It Need a Paid Account?

A plugin being free to install doesn't mean it's free to use. From my own list:

- **Creative Claw** generates images, video, voice and music, and that runs on paid credits
- **Mobbin** needs a subscription for the full library
- **Firecrawl** needs API credits after a small free tier
- **OpenSEO** (a connector) uses credits for its research tools

Look for words like "credits", "API key", "sign in to X" or "after adding, connect your account" in the description. That's usually the hint.

> **Remotion** is a sneaky one. The plugin is free, but Remotion itself is only free for individuals and teams of up to 3 people. Bigger companies need a licence. Check the [Remotion licence page](https://www.remotion.dev/docs/license/pricing) if that's you.

---

## 5. Will It Actually Run on My Machine?

Two plugins I had installed, the Telegram and Discord ones, had been failing quietly in the background for who knows how long. The reason was simple: they need a tool called `bun`, and it wasn't installed on my Mac.

So before installing, check the description for things it needs: Python, ffmpeg, Node.js, bun, Docker. If you don't have them, either install them first or skip the plugin.

---

## 6. Do I Already Have Something That Does This?

This is where most of my 91 came from. I had **four** plugins to make text sound less like AI, and around **ten** for UI/UX design rules.

Before installing, I now ask: what job is this for, and do I already have a plugin for that job? If yes, I either skip the new one or replace the old one. Not both.

Every installed plugin adds its skills to a list Claude reads at the start of every chat, so duplicates cost <a class="term" href="#g-token" data-tip="The small chunks of text AI models read and write. More tokens means more cost and slower replies.">tokens</a> even when you never use them.

---

## 7. What Happens When I Remove It?

One small thing to know for later. When you remove a plugin that came with connectors, Claude asks **which connectors to remove with it**. In my case the boxes were all unticked by default, so things like Gmail and Slack stayed connected.

Still, read that box before clicking Remove. If you tick one by mistake, you'll have to reconnect that app.

---

## My Checklist, Short Version

Before I click "Add" now:

1. Who made it: Anthropic, partner or community?
2. Does it only add instructions, or can it run code?
3. Which services can it send data to? Any telemetry?
4. Does it need a paid account or credits?
5. Does my machine have what it needs?
6. Do I already have a plugin for this job?

That's it. Takes about a minute per plugin, and it would have saved me from most of the 47 I removed. 😅

If you check something else before installing, tell me in the comments. I'd love to add it to the list. Till then, happy debugging👍

---

<dl class="glossary" id="glossary">
  <dt id="g-skill">Skill</dt>
  <dd>A folder of instructions that teaches Claude how to do one kind of task well, like auditing a page or writing a contract summary. A plugin made only of skills just adds text for Claude to read. It can't run anything on its own.</dd>

  <dt id="g-hook">Hook</dt>
  <dd>A small script that a plugin runs automatically when something happens, for example every time you send a message or when Claude finishes a reply. Hooks are powerful, which is why Claude warns you before you add a plugin that has them.</dd>

  <dt id="g-connector">Connector</dt>
  <dd>A connection between Claude and another app, such as Gmail, Shopify or Figma. It lets Claude read or change things in that app for you. Under the hood these use <strong>MCP</strong> (Model Context Protocol), an open standard for plugging AI into tools.</dd>

  <dt id="g-token">Token</dt>
  <dd>AI models read and write text in small chunks called tokens, roughly a few characters each. Everything Claude reads in a chat, including the list of installed skills, counts toward the tokens it uses. More tokens means higher cost and slower replies.</dd>
</dl>

---

*Not sure which AI tools are safe to roll out in your business? [Talk to us at Klickspell](https://klickspell.com/#contact), we're happy to help.*
