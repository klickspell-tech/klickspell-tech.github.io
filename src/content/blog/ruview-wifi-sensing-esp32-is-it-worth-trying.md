---
title: "RuView: Can Your WiFi Really Sense People? What I Found Before Buying Anything"
description: "I came across RuView, an open-source project that claims to detect people, breathing and even pose using ordinary WiFi. Here is what it needs, what people on the internet say about it, and whether it is worth a weekend of tinkering."
pubDate: 2026-11-15T00:00:00.000Z
author: "Atul Bhatt"
tags: ["RuView", "WiFi Sensing", "ESP32", "Home Assistant", "IoT", "Open Source"]
canonicalUrl: "https://klickspell.com/blog/ruview-wifi-sensing-esp32-is-it-worth-trying"
readingTime: "7 min read"
---

I came across a GitHub project called **RuView** that claims it can sense people in a room using nothing but WiFi. No camera. It says it can tell if someone is present, if they're moving, and even estimate breathing and heart rate. It has around 100k stars, which made me stop scrolling.

My first thought was the usual one: *this sounds too good to be true.* My second thought was: *can I do this with the router I already have at home?*

So this post is my notes from digging into it. **I haven't bought the hardware or run it yet.** Everything below comes from reading the repo and what other people have written about it. I'll update this post once I actually try it.

*Quick note: words with a <a class="term" href="#glossary" data-tip="Like this one. Hover for a quick definition, or tap to jump to the glossary at the end.">dotted underline</a> have a short explanation when you hover over them. On mobile, tap them to jump to the [glossary](#glossary) at the end.*

---

## What RuView Says It Does

The idea behind WiFi sensing is simple. WiFi signals bounce off everything in a room, including you. When you move, or even when your chest moves as you breathe, the signal changes a tiny bit. If you can measure those changes, you can guess what's going on in the room.

The measurement that makes this possible is called <a class="term" href="#g-csi" data-tip="Channel State Information: detailed per-channel readings of how a WiFi signal arrived. It is much richer than the simple signal-strength bars on your phone.">CSI</a>. RuView uses cheap <a class="term" href="#g-esp32s3" data-tip="A small, cheap microcontroller board with WiFi. The S3 version is the one RuView supports.">ESP32-S3</a> boards to capture it, then a server processes the data and shows presence, motion and (it says) vital signs on a dashboard. It also connects to <a class="term" href="#g-homeassistant" data-tip="Free, open-source smart home software that you run yourself. It connects lights, sensors and switches from different brands.">Home Assistant</a> through <a class="term" href="#g-mqtt" data-tip="A lightweight messaging protocol that small devices use to send readings to a hub.">MQTT</a>, so you could, for example, switch on a light when someone walks in.

The project is MIT licensed and the README itself calls it **beta software**.

---

## Can I Use My Existing Router?

This was my main question, and the answer is: **partly.**

- **The router can be the signal source.** The ESP32 boards listen to the WiFi traffic your router already sends. You don't need to replace it, and your home WiFi keeps working normally.
- **The router can't be the sensor.** Normal consumer router firmware doesn't give out CSI data, whatever the brand. Something has to receive the packets and report the CSI, and in RuView that is the ESP32-S3.
- **Your laptop won't do it either.** On a Mac, you only get rough signal strength, which is good enough for "is someone nearby" at best.

So the realistic minimum is **one ESP32-S3 board** (roughly ₹600 to ₹900, check the current price before you buy) flashed with their firmware. Two or three boards are better, placed across the room. Then you run the RuView server, which has a Docker image, on a laptop or a Raspberry Pi.

> Be careful when buying. The board must say **ESP32-S3**. The original ESP32 and the ESP32-C3 are not supported.

If you just want to look around first, there's a Docker demo that runs on simulated data and needs no hardware at all.

---

## What Does the Internet Say?

This part surprised me. The reaction is mixed, and a bit messy.

**The old version got called out hard.** RuView grew out of an earlier project called `wifi-densepose`. People on Hacker News went through its code and said it was generating **random CSI numbers** instead of reading real sensor data, and that the docs themselves described it as a prototype with the core processing mostly unbuilt. There's a [GitHub issue](https://github.com/ruvnet/wifi-densepose/issues/12) accusing it of being "vibe coded" with inflated stars, and someone made a "scam alert" fork documenting their audit. Those are accusations from critics. I haven't verified them myself, and the fork is clearly an advocacy page, not a neutral review.

**The current version looks more real.** It now has actual ESP32 firmware, a [step-by-step tutorial](https://github.com/ruvnet/RuView/issues/34), and Home Assistant support. [CNX Software covered it](https://www.cnx-software.com/2026/03/26/ruview-project-leverages-esp32-nodes-for-presence-detection-pose-estimation-and-breathing-heart-rate-monitoring/) in March 2026, and some people say presence detection works for them.

**But the project is honest about its own weak spots.** From the README:

- The on-device pose model scores about **3%** against a 35% target. The impressive pose numbers come from a separate research benchmark, not the live ESP32 setup.
- An earlier "100% presence detection" claim was **withdrawn**. The current figure is around 82% on their own test set.
- It **can't tell two people apart** using WiFi alone.
- It says clearly that it is **not a medical device**.

**Other things people mention:**

- Microwaves, fans and your neighbours' WiFi can cause **false "someone is here" alerts** until it recalibrates. The project's own tutorial warns about this.
- A release note mentions a Home Assistant bug where every sensor showed the same present/not-present value. I couldn't confirm if it was fixed.
- Home Assistant users are still [asking for a proper integration](https://community.home-assistant.io/t/ruview-support-component/992527), so it isn't plug and play yet.
- A German Home Assistant blog, [simon42](https://www.simon42.com/ruview-wlan-praesenzerkennung-home-assistant/), points out that the project has an **affiliate programme (25% commission)** on the related hardware. That might explain why some of the video coverage is so excited.

I couldn't find any independent test that reproduces the headline claims. That doesn't mean they're false, only that nobody has shown me proof yet 😅

---

## Is It Worth Trying?

My honest take, before I've touched it:

- **For room presence and motion, yes, it's a cheap experiment.** One ESP32-S3 and a free weekend. If you already use Home Assistant, even better.
- **Ignore the through-wall, pose and heart-rate marketing** for now. That's where the gap between claims and results looks biggest.
- **If you only need reliable "is someone in the room" detection**, a small **<a class="term" href="#g-mmwave" data-tip="Millimetre-wave radar sensor. It detects tiny movements, even a person sitting still, and costs very little.">mmWave</a> sensor** (like the LD2410, or a ready-made one like the Aqara FP2) is the proven option, and probably cheaper. I haven't compared them side by side, so take that as a pointer, not a verdict.

> **Privacy note:** this technology senses people through walls. If you try it, do it in your own space and tell everyone who lives there. It's not something to point at your neighbours.

---

## What I'll Do Next

I'll order one ESP32-S3, flash the firmware, and see what it actually gives me in my own room. If you're curious what the false-alert situation looks like, or whether it works with my router placement, I'll write it up here.

If you've already tried RuView, I'd love to hear how it went. Did it work for you, or did it feel like a demo? Drop a comment or message me, and tell me what I missed. Till then, happy tinkering👍

---

<dl class="glossary" id="glossary">
  <dt id="g-csi">CSI (Channel State Information)</dt>
  <dd>When a WiFi signal travels from a router to a device, it takes many paths and gets changed along the way. CSI is a detailed record of those changes for every small slice of the channel. Phone signal bars show one number. CSI shows hundreds, and that extra detail is what makes it possible to notice a person moving in the room. Most normal WiFi hardware doesn't let you read it.</dd>

  <dt id="g-esp32s3">ESP32-S3</dt>
  <dd>A small, cheap microcontroller board with built-in WiFi, made by Espressif. It's popular with hobbyists. RuView needs the <strong>S3</strong> version specifically, because it can capture CSI and has enough processing power to filter it. The original ESP32 and ESP32-C3 are listed as not supported.</dd>

  <dt id="g-homeassistant">Home Assistant</dt>
  <dd>Free, open-source smart home software that you run on your own hardware, such as a Raspberry Pi. It connects devices from many brands and lets you create automations, like turning on a light when a sensor sees someone.</dd>

  <dt id="g-mqtt">MQTT</dt>
  <dd>A very lightweight way for small devices to send messages to a central hub. A sensor <em>publishes</em> a reading, and anything interested, like Home Assistant, <em>subscribes</em> to it. It usually runs through a broker program such as Mosquitto.</dd>

  <dt id="g-mmwave">mmWave sensor</dt>
  <dd>A small radar chip that uses millimetre-wavelength radio waves. It can detect tiny movements, including a person sitting still or breathing, which ordinary motion sensors miss. Modules like the LD2410 are sold for presence detection and work well with Home Assistant.</dd>
</dl>

---

*Working on a smart home, IoT or custom software project and not sure which tech to pick? [Talk to us at Klickspell](https://klickspell.com/#contact), we're happy to help.*
