---
title: "How We Connected Claude to Our Own ERPNext"
description: "We built our own Claude connector for our ERPNext, Frappe CRM and Gameplan setup. How sign-in works, what it can and can't change, and the mistakes we hit along the way."
pubDate: 2026-12-15T00:00:00.000Z
author: "Atul Bhatt"
tags: ["Claude", "ERPNext", "Frappe", "MCP", "OAuth", "Automation"]
canonicalUrl: "https://klickspell.com/blog/how-we-connected-claude-to-our-erpnext"
readingTime: "8 min read"
---

At Klickspell our whole back office runs on one ERP: ERPNext for projects, tasks and accounts, Frappe CRM for leads and deals, and Gameplan for discussions and pages. It's all at erp.klickspell.com.

And I use Claude every day. So the obvious question was: **can Claude just look at the ERP itself, instead of me copying things back and forth?**

There's no ready-made connector for our setup, so we built one. The first version went live on **27 October 2026**, and we've kept adding to it since. This post is how it works, what it's allowed to do, and the things that went wrong.

*Quick note: words with a <a class="term" href="#glossary" data-tip="Like this one. Hover for a quick definition, or tap to jump to the glossary at the end.">dotted underline</a> have a short explanation when you hover over them. On mobile, tap them to jump to the [glossary](#glossary) at the end.*

---

## What It Is

It's a small <a class="term" href="#g-mcp" data-tip="Model Context Protocol: an open standard for plugging AI assistants into apps and data.">MCP</a> server written in Python. You add it in Claude as a custom connector with one URL, `https://erp.klickspell.com/mcp`, and sign in.

After that, Claude can do things like:

- give an **overview**: my overdue tasks, new leads, deals by stage, overdue invoices, unanswered emails
- **read** projects, tasks, customers, quotations, invoices and more
- **create and update tasks**, and turn an email into a task that links back to that email
- write **discussions and pages** in Gameplan
- log **accessibility audit findings** for client sites
- **draft** quotations and sales invoices

That last one is important, so more on it below.

---

## The Part I Cared About Most: Who Sees What

I didn't want a connector with one admin key that can see everything. If my teammate connects Claude, Claude should see what *they* can see in the ERP. Nothing more.

So the connector uses Frappe's own sign-in. Frappe acts as the <a class="term" href="#g-oauth" data-tip="A standard way to let one app act for you in another app without sharing your password.">OAuth</a> server, and the connector only checks tokens:

1. You add the connector in Claude.
2. Claude finds Frappe's sign-in details by itself and registers itself as an app in Frappe. We just had to tick three boxes in Frappe's **OAuth Settings**.
3. You sign in to the ERP as yourself and approve access.
4. Every request Claude makes carries **your** token, and the connector passes it on to Frappe.

So **each person only sees and changes what their own ERP account allows**. The connector stores no tokens and has no admin key. To cut someone off, you delete their token or disable their user in the ERP.

> **Gotcha we hit:** if your browser is already logged into the ERP as Administrator when you connect, the token is issued to *Administrator*. Connect from a private window, or log out first. We added a `whoami` tool just so you can ask Claude "who am I in the ERP?" and check.

---

## What It's Allowed to Change

Reading is fairly open (within your ERP permissions), but only for a list of document types we chose. Things like Customers, Projects, Tasks, Quotations, CRM leads and deals, and Gameplan pages. Everything else is simply not available through the connector.

Writing is much tighter. The only things it can create or change are:

- tasks, their assignments and comments
- Gameplan spaces, discussions and pages
- accessibility audit issues and test pages
- public website pages on the ERP site (created as **unpublished drafts**)
- **draft** quotations and sales invoices

> Quotations and invoices are **never submitted** by the connector. It saves a draft and gives you a link. Nothing reaches the books until a person opens it in the ERP and submits it.

---

## How It's Deployed

The connector runs as its own small container, separate from the ERP itself. That was a deliberate choice: building our ERP image takes **30+ minutes**, while this container redeploys in **about a minute**. Since we kept adding tools, that difference mattered a lot.

It's deployed with <a class="term" href="#g-coolify" data-tip="A self-hosted tool for deploying apps and containers, a bit like your own Heroku.">Coolify</a> from the same Git repo as the ERP. Pushes that only touch the connector's folder redeploy just the connector. On the server, nginx sends `/mcp` to the connector and everything else to Frappe, as before.

The connector only listens on the server itself (`127.0.0.1`), so nginx is the only way in.

---

## How It Grew

Looking at the commit history, this is roughly how it went:

- **27 Oct:** first version of the connector
- **28 Oct:** Gameplan discussions and pages
- **4 Nov:** accessibility audit issues and test pages, for our client audits
- **9 Nov:** public website pages
- **11 Nov:** creating Gameplan spaces, plus draft quotations and invoices
- **6 Dec:** tasks moved from Gameplan to ERPNext, because Gameplan deprecated its own tasks

---

## Things That Went Wrong

**A merge conflict crashed the server.** On 11 November, some leftover merge-conflict markers made it into the code and the server wouldn't start. Since then the connector has tests that run every tool against a fake version of Frappe, with no network, so this kind of thing gets caught before deploy.

**Frappe 16 changed how counts work.** Our overview counts things (open tasks, deals by stage). Frappe 16 stopped accepting the old way of writing a count, like `count(name) as count`, and wants a small object instead. That broke the overview until we updated it.

**The server couldn't reach itself.** The connector talks to Frappe through the public URL. On some clouds, a server can't reach its own public IP (this is called <a class="term" href="#g-hairpin" data-tip="When a server tries to reach itself through its own public IP address, and the network doesn't allow it.">hairpin NAT</a>). We kept a fallback setting that talks to the ERP container directly instead.

**IP restrictions.** If a user in the ERP has "Restrict IP" set, their Claude requests come from the server's IP, not their laptop. So the server's IP has to be added to their allowed list.

---

## If You Want to Build One

The nice thing about this setup is that nobody has to share a password or an admin key, and the ERP's own permissions still decide everything.

If you run ERPNext or Frappe and want something similar, the pieces are all there: Frappe's OAuth settings, a small MCP server, and a reverse proxy. The hard part is deciding **what Claude should be allowed to change**. Start with read-only and drafts, and add more only when you're sure.

If you've built something like this for your own tools, I'd love to hear how you handled sign-in. Drop a comment. Till then, happy debugging👍

---

<dl class="glossary" id="glossary">
  <dt id="g-mcp">MCP (Model Context Protocol)</dt>
  <dd>An open standard for connecting AI assistants to apps and data. If you run an MCP server for your system, you can add it to Claude as a custom connector, and Claude can then use the tools it offers, like "list tasks" or "create quotation".</dd>

  <dt id="g-oauth">OAuth</dt>
  <dd>A standard way to let one app act on your behalf in another app without giving it your password. You sign in on the real site, approve access, and the app gets a token it can use. You can take that token away at any time.</dd>

  <dt id="g-coolify">Coolify</dt>
  <dd>A self-hosted tool for deploying apps and containers on your own server. You point it at a Git repo and it builds and runs the app, and can redeploy when you push.</dd>

  <dt id="g-hairpin">Hairpin NAT</dt>
  <dd>When a server tries to reach a service on its own public IP address, the request has to go out and come straight back in. Some networks don't allow that. The usual fix is to talk to the service on its internal address instead.</dd>
</dl>

---

*Running ERPNext or Frappe and want Claude connected to it? [Talk to us at Klickspell](https://klickspell.com/#contact), we're happy to help.*
