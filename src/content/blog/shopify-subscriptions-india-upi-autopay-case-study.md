---
title: "Shopify Subscriptions in India: What We Learned Before Writing Any Code"
description: "A client wanted subscriptions on their Shopify store in under two weeks. Here is how we gathered the requirements, why Indian payment rules ruled out the obvious setup, and which apps we tested. A living post, updated as we build."
pubDate: 2026-12-11T00:00:00.000Z
updatedDate: 2026-12-11T00:00:00.000Z
tags: ["Shopify", "Subscriptions", "UPI AutoPay", "E-Mandate", "India", "Payments", "Case Study"]
canonicalUrl: "https://klickspell.com/blog/shopify-subscriptions-india-upi-autopay-case-study"
readingTime: "16 min read"
---

A client of ours, an Indian D2C brand that sells compostable household essentials on Shopify, asked us for something that sounds simple. Let customers subscribe. Pick your products, pick how often, and the order keeps coming without you thinking about it.

They also had a date. A physical meetup on 19 and 20 December 2026, with a demo table where people could sign up in person. That gave us roughly a week and a half from the first message.

This post is the story of that week and a half. I'm writing it while the work is still going on, so some sections end with "we don't know yet". I'll keep updating it until the feature is live (or until we fall back to plan B, which is also a valid ending).

> Words with a dotted underline have a short explanation. Hover over them, or tap them on mobile. There's a full glossary at the end.

---

## What the client actually asked for

The client sent us a proper requirements document, which honestly made life easier. The main points were:

- Subscriptions on their existing products, with delivery every 45, 60 or 90 days.
- A subscriber discount the client can change themselves, without calling a developer.
- One-time purchase stays available, and it should look clearly different from the subscription option.
- No duplicate products created just for subscription pricing.
- Offers should not stack on top of each other by default.
- It has to work at the meetup table, on the customer's own phone.

What the document didn't say was just as important. Before going back to the client, we sat down and listed every gap we could find. We ended up with over 20 of them. Most were small (what happens if a renewal is out of stock, what's the cut-off for skipping an order), but three of them changed the whole design.

---

## The three questions that shaped everything

### 1. What happens to the packs?

The store already sells Pack of 3 and Pack of 6 options. These are built with <a class="term" href="#g-shopify-bundles" data-tip="Shopify's free app that sells a group of existing products as one listing, while stock is tracked on the individual items.">Shopify Bundles</a> and get an automatic pack discount.

The requirements didn't say whether packs should be subscribable. So we went back to what the client told us in an earlier meeting. Customers were buying packs so they'd have enough to last a few months. The subscription idea came from that. Instead of buying a big pack, buy one or two on repeat and let the brand handle the delivery.

That reads like singles on repeat, not packs on repeat. And there was a technical reason to go that way too. Shopify Bundles and subscriptions don't mix well yet. A bundle sold with a subscription plan gets removed from the cart unless the subscription app explicitly supports it (it needs a newer API flag that most apps don't set yet).

So our proposal became: subscriptions use the single products only, customers build their own box, and packs stay one-time.

### 2. Do the discounts stack?

If someone subscribes to 6 rolls, do they get the Pack of 6 discount and the subscriber discount together? The requirements said offers shouldn't stack by default, so we closed this one internally. No stacking. Pack discounts apply to one-time purchases only, and the subscriber discount applies to subscriptions only.

Shopify makes this easier than I expected. Every discount has a setting for which <strong>purchase type</strong> it applies to: one-time, subscription, or both. When we checked the store's existing pack discounts, they were already set to one-time only. One less thing to change.

### 3. What happens when someone has both in their cart?

Say a customer subscribes to some rolls and also adds a one-off product. What does the cart do?

On a store with Shopify's normal subscription setup, this is boring in a good way. Both items go into one checkout and one order, and only the subscription item renews. That's how most global stores handle it.

But we found out pretty quickly that "Shopify's normal subscription setup" isn't available to us. Which brings us to the big one.

---

## Why Shopify's own subscriptions were out for us

Shopify's own subscription system only works with a short list of <a class="term" href="#g-payment-gateway" data-tip="The service that actually takes the customer's money at checkout, like PayU, Razorpay or Stripe.">payment gateways</a>: Shopify Payments, PayPal Express, Authorize.net, Adyen and Stripe. None of the gateways Indian D2C stores normally run on (PayU, Razorpay, Cashfree) is on that list.

Our client's checkout runs through GoKwik, with PayU behind it. So Shopify-native subscriptions were out on day one.

> If you've read Shopify subscription tutorials written for the US or UK, this is the bit they skip. They assume Shopify Payments, which isn't available in India.

### Why India is different

In most countries, a subscription just saves your card and charges it again later. In India, <a class="term" href="#g-rbi" data-tip="Reserve Bank of India, the central bank. It sets the rules for how recurring payments work.">RBI</a> rules don't allow that. A <a class="term" href="#g-recurring-payment" data-tip="A payment that repeats on a schedule without the customer paying by hand each time.">recurring payment</a> needs an <a class="term" href="#g-e-mandate" data-tip="A standing permission the customer approves once, letting a merchant debit them again later within agreed limits.">e-mandate</a>, which is a standing permission the customer approves once.

As we understand the current rules:

- The customer approves the mandate once, with extra authentication (<a class="term" href="#g-afa" data-tip="Additional Factor of Authentication, the OTP or PIN step that proves it's really the customer.">AFA</a>).
- Later debits up to a limit can go through without an OTP.
- The customer gets a notice before each debit.
- They can pause or cancel the mandate themselves, for example from their UPI app.

The common ways to set up a mandate are <a class="term" href="#g-upi-autopay" data-tip="A UPI feature that lets a customer approve a recurring debit once in their UPI app, like GPay or PhonePe.">UPI AutoPay</a>, card mandates and eNACH (bank account). For a meetup where people sign up on their phones, UPI AutoPay is the obvious first choice. We also want cards as a second option, since not everyone likes giving AutoPay access to their UPI. We skipped eNACH for now. It takes longer to set up and it's more of a B2B or high-value thing.

One more detail that matters for us: 45 and 60 days don't line up with a monthly mandate. The mandate has to allow debits "as presented" with a maximum amount, and the app decides the date. That's a question we put to every vendor.

### Two ways apps solve it

Once we knew Shopify's checkout couldn't take the mandate, we looked at how Indian subscription apps get around it. We found two patterns.

Pattern A: the app runs its own subscription checkout. The customer pays for the first order and approves the mandate in the same step. Renewals are then created as Shopify orders by the app.

Pattern B: the customer pays for the first order through the normal checkout. After that, they get a separate link to set up the mandate.

Pattern B looks simpler, but it has two problems. People drop off between the first payment and the mandate link. And with GoKwik owning the checkout, there's another layer in between that may not pass the subscription through. GoKwik itself doesn't do recurring payments. It's a checkout, not a payment aggregator.

So we went with Pattern A as the target. It also answers the cart question from earlier, in a slightly less elegant way. Subscriptions and one-time purchases become two separate journeys. The subscription goes through the app's checkout, and anything one-time goes through the normal GoKwik checkout. Not as neat as one cart, but it's honest about what the payment rails can do.

> Disclosure: Klickspell is a referral partner of GoKwik, Razorpay and Cashfree. None of them is a recommendation in this post. They're just what the client already uses, or what we'd fall back to. If you want the background on GoKwik's checkout, we wrote about it in [GoKwik checkout and RTO reduction](/blog/gokwik-checkout-rto-reduction-shopify-india), and compared it with Razorpay and Cashfree in [this checkout comparison](/blog/gokwik-vs-razorpay-vs-cashfree-checkout-comparison). Neither of those is about subscriptions though, they're one-time checkouts.

---

## The pipeline we're aiming for

Putting it all together, this is the flow we're planning:

```
Product page or meetup QR code
        |
        v
Build your box (single products, pick 45 / 60 / 90 days)
        |
        v
Subscriber discount applied by the subscription app
        |
        v
App's own checkout: first payment + mandate (UPI AutoPay or card)
        |
        v
Shopify order created, contract saved
        |
        v
Every 45 / 60 / 90 days: pre-debit notice, then debit, then new Shopify order
```

One-time purchases don't change at all. Same product page, same packs, same GoKwik checkout.

At the meetup, staff show a QR code and the customer signs up on their own phone. That part isn't optional. The mandate has to be approved in the customer's own UPI app, so a shared tablet at the table wouldn't work anyway. We'll add a tracking tag to the QR link so the client can see how many sign-ups came from the meetup.

---

## Making sure the client can change things without us

This was a hard requirement, so we planned it before picking any app:

- The subscriber discount percentage lives in the subscription app's settings, not in theme code.
- The intervals (45, 60, 90 days) are app plan settings.
- The no-stacking rule is the purchase-type setting on each Shopify discount.

We also found a small problem in our own theme. The Pack of 3 and Pack of 6 cards on the product page show their percentage from a theme setting, not from the actual Shopify discount. If the client changes the discount and forgets the theme setting, the page shows the wrong number. We've written that down as a rule in the handover notes. I'm also considering just removing that duplication later.

---

## The app POCs

This is where most of the week went. We had a few must-pass checks for every app:

1. Can it take a mandate through an Indian gateway (ideally PayU, which the client already has)?
2. Can it schedule exactly every 45, 60 and 90 days?
3. Can a customer build a box from several products as one subscription?
4. Does it work alongside GoKwik?
5. What does it cost, and is there a trial?

This is where each one stands so far.

### Shopify Subscriptions (Shopify's own app)

Ruled out without installing. It needs one of the supported gateways, and the store doesn't use any of them.

### Easy Subscriptions

We installed it on the store to look around. The settings themselves looked good:

- Plans with day-based intervals, so 45, 60 and 90 days are possible.
- Percentage, fixed-amount and flat-price discounts.
- Discounts that change by order number (for example a bigger discount on the first order).
- A customer portal with pause, skip and cancel.
- Retries for failed payments, then pause the subscription.

Then we saw the banner on the dashboard. It says the store must use one of Shopify's recommended payment gateways. We couldn't find any setting for an Indian gateway anywhere in the app. Their India marketing page does talk about Razorpay and Cashfree, so we've emailed their support to ask how that's meant to work. Until we hear back, it fails check 1.

We didn't create any plans. Nothing was saved, and the store still has zero subscription plans.

**Update, 11 December:** their support got back to us the same day, which I honestly didn't expect 😅. Here's what they told us:

- India isn't handled inside the normal app at all. There's a separate "manual" module for Indian stores, and their team does the onboarding with you.
- That module supports **Razorpay only**. No PayU.
- Subscription orders go through their own Razorpay checkout, and one-time orders stay on GoKwik. So it's Pattern A, which is what we were aiming for anyway.
- On each renewal, the app debits the customer and creates the Shopify order.
- For Indian stores there's a single plan: $19 a month, no limit on orders, and a 2-week free trial.
- They'll help us test the whole flow before it goes live.

So the banner we saw on the dashboard was about the normal app, not the India setup. And at $19 a month with a trial, it's a lot easier to justify for a meetup pilot than StackBack's listed price.

> The client already has Razorpay, so "no PayU" isn't a blocker on its own. We still need Razorpay to confirm that recurring payments are actually switched on for their account.

What the email didn't answer clearly:

- Whether the mandate can be UPI AutoPay and card, or only one of them.
- Whether build-your-own boxes work with this India setup. We asked, but the reply listed features (bundles, quantity breaks) instead of answering that directly.
- Whether 45 and 60 day cycles work on the Razorpay mandate side.

They offered a call the same day. We said not yet. With a meetup a week away, I'd rather have answers in writing that I can check against later than a friendly call where everything sounds possible. So we sent them 15 questions grouped by topic: setup and access, mandates, orders, the customer journey, and what happens if we leave. The call can come after, once it's only about setup.

#### Wait, won't we pay for two checkouts?

This was the first question from our side once the reply came in. The store already pays for GoKwik. Now subscriptions would go through a Razorpay checkout. Are we paying twice?

Mostly no, as far as we can tell. Gateway and checkout fees are charged per transaction, not per checkout you have installed. Each order goes through exactly one route:

| Order type | Route | What it costs |
|---|---|---|
| One-time | GoKwik checkout, PayU behind it | Same as today |
| Subscription | Easy Subscriptions checkout, Razorpay behind it | Razorpay's fee on that payment, plus the app's $19 a month |

A subscription order never touches GoKwik, so GoKwik shouldn't be charging for it. And Razorpay wasn't new for this store. It was already set up as one of their gateways.

But there are a few places where extra cost could still sneak in, and we don't have answers to these yet:

- Their reply mentioned **Razorpay Magic Checkout**. That's Razorpay's own one-click checkout, a separate product with its own fee. If the subscription flow needs it switched on, that really would be a second checkout to pay for. If it only needs the normal Razorpay gateway with recurring payments, it isn't.
- Shopify charges its own fee (2% on the Basic plan) when an order is paid through a gateway that isn't Shopify Payments. GoKwik orders avoid it because of how they get created in Shopify ([I explained that in the GoKwik post](/blog/gokwik-checkout-rto-reduction-shopify-india)). Whether subscription orders avoid it depends on how the app creates them.
- Recurring payments on Razorpay may not cost the same as a normal payment. We need to check the client's own Razorpay pricing.
- The client's GoKwik contract. If it has a minimum monthly fee, moving some orders off GoKwik doesn't make that number smaller.

> If you're in the same spot: before you sign up for any subscription app in India, ask which payment product it needs on the gateway side. "Works with Razorpay" can mean very different things on your bill.

The cost you can't put a number on is that the client will now have two payment dashboards to reconcile. For a pilot with a few dozen subscribers, I think that's fine.

### StackBack

StackBack is built in Mumbai specifically for Indian stores, and on paper it's the closest match to Pattern A. It has its own checkout for the mandate, claims to work alongside GoKwik, and lists build-your-own boxes, prepaid plans and a full customer portal.

Two things held us back from installing it straight away. On the Shopify App Store, the lowest plan is shown at roughly ₹9,248 a month for 10 subscriptions (Shopify's INR estimate, as of 11 Dec 2026), with no free trial mentioned. That's a real cost for a pilot at a weekend meetup. The app is also fairly new, with only a handful of reviews.

So instead of installing it, we've asked them for a demo and sent our five questions in writing. I'll update this section once they reply.

### Edesy

Edesy claims support for Razorpay, PayU, Cashfree and Paytm, with UPI AutoPay and card mandates, and it has a free trial. On features it ticks a lot of boxes.

The catch is that it's not on the Shopify App Store. You install it from their own website, which means Shopify hasn't reviewed it, and it would get access to the client's store and order data. That's a decision the client has to make, not us. For now it's our backup.

---

## Plan B (and plan C)

With a fixed meetup date, we needed a clear point where we stop hoping and switch to a fallback. Ours is Monday 14 December, 6 pm.

By then, all of these have to be true, or we don't launch recurring payments at the meetup:

- The app vendor confirms in writing that recurring works with the client's gateway.
- The gateway confirms recurring is actually enabled on the client's account. "Available" isn't the same as "switched on".
- A real UPI AutoPay mandate gets approved on a real phone.
- A renewal triggered early in the app debits the mandate without the customer doing anything, and creates a correct Shopify order.
- Cancelling the subscription stops the mandate.
- GoKwik doesn't break any of it.

If any one fails, the meetup runs on a fallback:

- Fallback 1 (default): sell the one-time packs at the table through the existing checkout, plus a simple interest form that records what each person would subscribe to and how often. They get a subscription link once recurring is proven.
- Fallback 2: since the client already has a Razorpay app installed, use Razorpay's own subscription links to take the mandate, and create the Shopify orders by hand. It's a lot of manual work, but for a few dozen sign-ups it's realistic.

> A fun timing problem: the first real 45-day renewal from the meetup falls on 2 February 2027. We can't watch a real one before launch. So we test the scheduling with the app's "charge now" button, check the next billing date it shows, and get the exact-day behaviour confirmed in writing. Then we watch the first real renewals in February.

---

## How we're testing it

We wrote the test plan before touching anything. It covers:

- One-time prices and pack discounts (to make sure nothing we add breaks what already works).
- Subscription prices at a placeholder discount, for single items and a mixed box.
- The no-stacking rules: pack discount, subscriber discount and coupon codes in every combination.
- Mandate flows: UPI AutoPay approve, decline and timeout, card mandate, cancel, pause and failed payment retries.
- Weak network and mobile, because a meetup venue's Wi-Fi is never as good as you hope.
- The QR flow end to end, including the meetup tracking tag.

Every change to the theme is made on a separate draft theme with a recorded way to undo it, and the client publishes it themselves.

---

## Progress log

I'll add to this as things happen.

### 11 December 2026

- Requirements reviewed, gaps listed, three design decisions made (singles only, no stacking, separate subscription checkout).
- Pipeline chosen (Pattern A, UPI AutoPay plus cards).
- Easy Subscriptions installed and explored. Blocked on the gateway, waiting on their support.
- StackBack demo requested. Edesy kept as backup, pending client approval.
- Go/no-go set for Monday 14 December, 6 pm.
- Later the same day, Easy Subscriptions replied. India runs on a separate manual module with Razorpay only, its own checkout for subscriptions, GoKwik kept for one-time orders, $19 a month with a 2-week trial. Still open: UPI AutoPay vs card, boxes, and 45/60-day cycles. Easy Subscriptions goes from "blocked" to the strongest option so far, pending a call.
- Decided to get answers in writing before any call, and sent 15 follow-up questions with a Saturday 12 December deadline. Also worked through whether running two checkouts means paying twice (short version: mostly no, with four things still to check).

Next update after the vendor calls and the go/no-go.

---

## Glossary

<dl class="glossary" id="glossary">
  <dt id="g-shopify-bundles">Shopify Bundles</dt>
  <dd>Shopify's free bundles app. It lets you sell a group of existing products (like a Pack of 3) as one listing, while stock is still tracked on the individual products. Bundles made this way don't work with most subscription apps yet.</dd>

  <dt id="g-payment-gateway">Payment gateway</dt>
  <dd>The service that actually takes the customer's money at checkout. Examples are <strong>PayU</strong>, <strong>Razorpay</strong>, <strong>Cashfree</strong> and <strong>Stripe</strong>. Which gateway a store uses decides which subscription setups are possible.</dd>

  <dt id="g-rbi">RBI</dt>
  <dd>The Reserve Bank of India, the country's central bank. It sets the rules for how cards, UPI and recurring payments work, which is why subscriptions in India work differently from most other countries.</dd>

  <dt id="g-recurring-payment">Recurring payment</dt>
  <dd>A payment that repeats on a schedule, like every 45 days, without the customer paying by hand each time. In India it needs an e-mandate approved by the customer first.</dd>

  <dt id="g-e-mandate">E-mandate</dt>
  <dd>A standing permission the customer approves once, which lets a merchant debit them again later within agreed limits. It can be set up through UPI AutoPay, a card, or a bank account (eNACH). The customer can pause or cancel it.</dd>

  <dt id="g-afa">AFA</dt>
  <dd>Additional Factor of Authentication. It's the OTP, PIN or similar step that proves the customer is really the one paying. For mandates, it's needed when the mandate is set up, and for debits above a set limit.</dd>

  <dt id="g-upi-autopay">UPI AutoPay</dt>
  <dd>A UPI feature where the customer approves a recurring debit once, inside their own UPI app (like GPay or PhonePe). After that, the merchant can debit them on schedule. The customer sees and manages it in the same app.</dd>
</dl>

---

Till then, happy subscribing👍

*Planning subscriptions on your Shopify store? [Talk to us at Klickspell](https://klickspell.com/#contact), we're happy to help.*
