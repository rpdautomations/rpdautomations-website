# WhoSent live acceptance checklist — 27 December 2026

## Scope and safety
Run only against the fictional public preview. Use invented names and messages. Do not enter real voucher codes, private messages, email addresses or personal data. Do not submit the feedback mail draft.

## Deployment baseline observed at 01:12 UTC
- Render static site: `rpdautomations` (`srv-dcghm2uc6qcc73evaivg`).
- Repository/branch: `rpdautomations/rpdautomations-website`, `main`.
- Auto-deploy: `yes`, trigger `commit`; root directory empty; publish path `.`; build command `echo Static website`.
- Latest deployment returned by Render: `dep-dcm66h5ckfvc73f92hig`, live source `0bf4e8baa94b04516fc9496fcfcbc82cdc0b9d27`, completed 24 Dec 2026 00:11:55 UTC.
- Current repository head observed: `cf1041ccfb7abbf2e14b88c4b6e44b4123d0a0fb`. Intervening commits are validation/research documents; no newer production HTML commit was established.
- Render service API does not return Build Filters. Owner dashboard inspection remains necessary.

## Browser acceptance matrix
Record browser/version, viewport, date, result and defect; do not record participant identity.

| ID | Journey | Pass condition |
|---|---|---|
| L1 | Open `/whosent.html?trial=1` | Trial introduction visible; no console/page errors. |
| L2 | Open each `?card=friend`, `?card=family`, `?card=thinking` sample | Correct fictional clue, sender and message; no creator data exposed. |
| L3 | Create using invented details | Required fields validate; preview shows the entered local-only card. |
| L4 | Guess sender | Exact-length input; position feedback; correct guess reveals once. |
| L5 | Wrong guesses / next clue | Progressive clues work; feedback is understandable and keyboard accessible. |
| L6 | Skip / reveal | Sender and message appear; no duplicate reveal count or broken controls. |
| L7 | Sample sharing | URL contains only preset card key, greeting index and gift boolean; no typed creator fields or message. |
| L8 | Gift choice | Simulated gift label only; no redemption code, claim of monetary value or payment. |
| L9 | Report link | Opens a clearly labelled email draft; no automatic transmission. |
| L10 | Mobile widths 320, 360, 390 px | No horizontal overflow; buttons/inputs usable; readable text and visible focus. |
| L11 | Keyboard/reduced motion | All actions keyboard reachable; visible focus; reduced-motion preference respected. |
| L12 | Feedback | Email draft only after deliberate submit; no automatic analytics or background submission. |

## Known limitations to preserve visibly
- Creator edits are local-only and cannot be shared.
- Shareable links intentionally contain only fictional preset data.
- Report link is an email draft, not automated moderation or takedown.
- Feedback email is prepared locally and sent only if the user chooses to send.
- No accounts, payment collection, real vouchers or secure private-gift storage.

## Current run result
- Public web retrieval of the live URL returned an internal accessibility error.
- A separate attempt to launch the connected cloud Chromium sandbox was blocked by the tool with: `User input required but current turn is running in a non-interactive mode.`
- Therefore no new live browser pass is claimed. The prior 25 December browser run remains historical only.

## Next actions
1. Owner checks Render Dashboard → service Settings → Build → Build Filters and reports the displayed include/ignore rules.
2. In an interactive browser-capable run, execute L1–L12 against the live URL and record screenshots only if they contain fictional data.
3. If live HTML is confirmed stale after a production-code commit, inspect the corresponding Render deploy event and GitHub App permissions before changing configuration.
4. Recruit five voluntary testers only after the owner selects an authorised opt-in channel; use the existing blank scorecard and record aggregate results only.
