---
title: "Claude Plugins vs Connectors vs Skills: What's the Difference?"
description: "Plugins, connectors and skills all show up in the same Claude settings page, and I mixed them up for a while. Here's the difference, with real examples from my own setup."
pubDate: 2026-12-12T00:00:00.000Z
author: "Atul Bhatt"
tags: ["Claude", "AI Tools", "Plugins", "MCP", "Explained"]
canonicalUrl: "https://klickspell.com/blog/claude-plugins-vs-connectors-vs-skills"
readingTime: "5 min read"
---

When I counted everything in my Claude setup recently, the number was **91 plugins and 40 connectors**. And honestly, for a while I couldn't have told you the difference between a plugin, a connector and a skill. They all live on the same page in Claude's settings, and some plugins even show up as connectors. 😬

So here's the simple version, the way I'd explain it to a colleague, with real examples from my own setup.

*Quick note: words with a <a class="term" href="#glossary" data-tip="Like this one. Hover for a quick definition, or tap to jump to the glossary at the end.">dotted underline</a> have a short explanation when you hover over them. On mobile, tap them to jump to the [glossary](#glossary) at the end.*

---

## The One-Line Version

- **Skill:** instructions. It teaches Claude *how* to do a kind of task.
- **Connector:** access. It lets Claude *reach* another app, like Gmail or your ERP.
- **Plugin:** a box. It bundles skills, connectors and a few other things together so you install them in one click.

Now a bit more on each.

---

## Skills: Instructions for Claude

A skill is basically a folder with a text file of instructions in it. When a task matches, Claude opens it and follows it.

For example, I have a skill I uploaded myself that tells Claude how to keep token usage down on long jobs. It doesn't connect to anything. It just changes *how* Claude works.

A few things worth knowing:

- Claude sees a **short description** of every installed skill in every chat, and only opens the full instructions when it needs one. That's why lots of skills still cost something even when you don't use them.
- Some skills come built in, like the ones for making documents or doing deep research.
- A skill on its own can't run anything. It's just text.

---

## Connectors: Access to Your Apps

A connector is what lets Claude actually *do* something in another app: read your inbox, check a Shopify store, create a task in a project tool. Under the hood they use <a class="term" href="#g-mcp" data-tip="Model Context Protocol: an open standard for plugging AI assistants into apps and data.">MCP</a>.

Examples from my setup:

- **Gmail, Google Drive, Google Sheets:** Claude can search mail, read files and update sheets
- **Shopify:** Claude can look at store data
- **Our own ERP:** we built a connector for our ERPNext at Klickspell, so Claude can read projects, create tasks and draft quotations. Each person signs in as themselves and only sees what their ERP account allows. (I'll write a separate post on how we built it.)

Connectors usually need you to sign in once. That's the part that tripped me up: **11 of my 40 connectors were never finished**. I had added them and never completed the sign-in, so they did nothing.

> A connector is only as safe as what it can reach. Before connecting an app, it's worth asking what Claude will be able to change there, not just read.

---

## Plugins: The Bundle

A plugin is a package that can contain any mix of:

- skills
- connectors
- <a class="term" href="#g-command" data-tip="A shortcut you type, starting with a slash, that runs a saved workflow.">commands</a> (like `/commit` or `/modernize`)
- <a class="term" href="#g-agent" data-tip="A helper Claude can hand a focused job to, like reviewing code or researching one topic.">agents</a>
- <a class="term" href="#g-hook" data-tip="A small script a plugin runs automatically when something happens, like when you send a message.">hooks</a>

Some real examples:

- The **Canva** plugin comes with Canva skills *and* the Canva connector. That's why my Canva shows up twice in the list.
- The **Slack** plugin has skills, the Slack connector and commands.
- The **Humanize Writing** plugin is just one skill. Nothing else.
- Anthropic's **code-modernization** plugin has commands, agents and hooks. Because of the hooks, Claude warned me it can run code on my computer without asking before I could add it.

So "plugin" doesn't tell you much by itself. You have to open it and see what's inside.

---

## Which One Do You Need?

The way I think about it now:

- **You want Claude to work with an app you use** (mail, store, CRM): look for a **connector**.
- **You want Claude to do a kind of task better** (write in your style, follow your checklist): a **skill** is enough.
- **Someone already packaged both for your job** (a Canva plugin, a Shopify plugin): install the **plugin**, but check what's inside first.

> One thing I learned while cleaning up: when you remove a plugin that came with connectors, Claude asks which of those connectors to remove too. Read that box, so you don't disconnect an app you still use.

---

## Why This Matters

Knowing the difference is what finally let me clean up. Once I could see that four plugins were all just "a skill that rewrites text", it was easy to keep one and drop three. I wrote about that whole cleanup [here](https://klickspell.com/blog/too-many-claude-plugins-which-ones-i-kept), and the checklist I now use before installing anything [here](https://klickspell.com/blog/how-to-check-a-claude-plugin-before-installing).

If something here is still confusing, ask me in the comments and I'll add it to the post. Till then, happy debugging👍

---

<dl class="glossary" id="glossary">
  <dt id="g-mcp">MCP (Model Context Protocol)</dt>
  <dd>An open standard for connecting AI assistants to apps and data. An app that offers an MCP server can be plugged into Claude as a connector. You can also build your own MCP server for an internal system, which is what we did for our ERP.</dd>

  <dt id="g-command">Command</dt>
  <dd>A shortcut you type that starts with a slash, like <code>/commit</code>. It runs a saved workflow, so you don't have to explain the same steps every time.</dd>

  <dt id="g-agent">Agent</dt>
  <dd>A helper that Claude can hand a focused job to, such as reviewing a pull request or exploring a codebase. Some plugins include several agents that work on different parts of a task.</dd>

  <dt id="g-hook">Hook</dt>
  <dd>A small script that a plugin runs automatically when something happens, for example every time you send a message. Hooks can run code on your computer, which is why Claude warns you before you add a plugin that has them.</dd>
</dl>

---

*Want Claude connected to your own business tools? [Talk to us at Klickspell](https://klickspell.com/#contact), we're happy to help.*
