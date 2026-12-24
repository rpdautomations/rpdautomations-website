# WhoSent demand-validation protocol — 24 December 2026

## Decision

Pause further feature work until the product has evidence of voluntary use and willingness to pay. Keep the current demo public and fictional-only. Do not collect personal card content, voucher codes, recipient identities or private messages.

## What the public research does (and does not) tell us

- Royal Mail's current UK consumer postage page lists 2nd Class letters from 91p and 1st Class from £1.80 (checked 24 Dec 2026). This is a useful physical-card cost anchor, not a digital-card competitor price.
- A UK PION100 edition (published about 11 months before this check) ranks Moonpig and Funky Pigeon among the Books, Gifts & Hobbies brands. This supports the existence of established card-shopping behaviour, not demand for WhoSent.
- Search results did not yield reliable, current, directly comparable UK prices for personalised mystery-sender ecards. Do not present the £1.99 / £2.99 / £3.99 / £7.99 hypotheses as market-validated.

Sources:
- Royal Mail current postage prices: https://www.royalmail.com/current-postage-prices
- PION100 UK edition: https://s3.amazonaws.com/webflow-prod-assets/656db83f71068d4843c98023/69a56a46e4dfc965003e9594_Pion100%20UK%20Edition.pdf

## First experiment: 10 opt-in participants

Recruit only through a channel the owner has explicitly authorised, or through a participant who independently volunteers. Do not scrape groups, buy lists, bulk-DM, or infer consent from group membership. Do not target people solely because of age; invite a broad mix and record age band only if voluntarily offered and genuinely needed.

### Invitation (publish only in an authorised channel)

> I'm testing a free Christmas card idea called WhoSent. You create a little illustrated card with clues so someone can guess who sent it, then reveal a personal message. The current demo uses fictional sample cards only — please don't enter private messages or real voucher codes. If you'd like to try it and give honest feedback, open the demo and use the sample. There's no purchase and no obligation: [demo link]. I'd particularly value hearing what felt confusing or lovely, and whether you'd ever use something like this.

### Five questions

1. What did you think the card was for before you started?
2. Could you create and share the sample without help? Where did you hesitate?
3. As a recipient, was guessing/revealing enjoyable, confusing, or unnecessary?
4. Would you use this for family, friends, grandchildren, humour, romance, or another occasion? Why?
5. Which statement is closest: would only use free; might pay £1.99 for a premium card; might pay £2.99 for animation; would not use it; unsure? What would need to be included to justify that?

Do not lead with the price. Ask open questions first, then show the price options. Record stated interest separately from actual purchase; no payments are offered in this experiment.

## Measurement sheet

Use aggregate counts only; no names, emails, message text, recipient identities or tracking across sites.

| Metric | Definition | Evidence |
|---|---|---|
| Invitation reach | People who could see an authorised invitation | Channel's aggregate reach, if available |
| Demo visits | Voluntary visits attributable to the test link, if privacy-safe aggregate analytics exist | Aggregate count only |
| Creator starts | Participants who begin the creator flow | Observed/tester self-report |
| Creator completions | Participants who reach the safe sample-share step | Count / starts |
| Recipient reveals | Participants who complete a sample reveal | Count / opened sample |
| Recipient-to-creator | Recipients who voluntarily start their own sample | Count / recipients |
| Price preference | Explicit choice after neutral explanation | Count by option |
| Verified sales | Completed, reconciled paid orders | Must remain zero until payment is lawfully implemented |

Do not claim conversion rates from tiny or self-selected samples without showing denominators. Do not equate reach, clicks, compliments, stated willingness or hypothetical price selection with revenue.

## Stop/go rules

- Fix usability blockers before expanding recruitment if 2 or more of the first 5 testers need help to complete the basic flow.
- Continue the test if at least 5 of 10 complete the creator flow without help and at least 3 recipients independently say they would create one.
- Treat price as promising only if at least 3 of 10 explicitly choose a paid tier after seeing the demo and can explain the value. This is still stated intent, not validated willingness to pay.
- Do not build payments, real vouchers, accounts or private-message storage on the basis of this test. First specify secure server-side storage, retention/deletion, abuse handling, rate limits, reporting workflow and privacy information; then review the architecture before accepting real content.

## Current baseline — 24 Dec 2026

- Paying customers: 0
- Verified revenue: £0
- Confirmed external testers: 0
- Feedback responses: 0
- Spend this run: £0
- Audience hypothesis: unvalidated
- Price hypotheses: unvalidated

## Owner gate

Before invitations are published, owner must select/confirm the authorised distribution channel. Until then, prepare materials only; do not send or publish outreach.
