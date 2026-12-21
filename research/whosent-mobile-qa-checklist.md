# WhoSent mobile journey acceptance checklist

Status: manual production-browser verification outstanding. This checklist is a test plan, not a claim that the current production build passes.

## Test environments
- Mobile viewport: 360×800 and 390×844; test portrait and keyboard-open states.
- Desktop viewport: 1365×900.
- Browsers: current iOS Safari, Android Chrome, desktop Chromium.
- Check keyboard-only operation, visible focus, screen-reader labels, zoom to 200%, and reduced-motion preference.

## Creator journey
- [ ] Trial page clearly explains fictional-preview limits before creation.
- [ ] Template selection fills a usable fictional example; all fields remain editable.
- [ ] Empty fields, invalid sender nickname and long content are rejected accessibly.
- [ ] Preview shows all three clues, message and optional simulated voucher.
- [ ] Creator can return to edits without losing the local preview.
- [ ] Sharing creates only a safe preset sample URL; custom names, clues, messages and voucher codes never enter the URL.
- [ ] Share cancellation is handled without a false delivery-success claim.

## Recipient journey
- [ ] Sample card opens with readable artwork, greeting and clue.
- [ ] Guess accepts exactly the sender-name length and gives correct-position / elsewhere / absent feedback.
- [ ] A correct guess reveals the sender and heartfelt sample message.
- [ ] Skip/reveal works and is clearly labelled.
- [ ] Recipient can start their own local preview.
- [ ] The simulated voucher is clearly marked as having no monetary value and no redemption code.

## Safety, privacy and accessibility
- [ ] Abuse-report link opens a clear reporting route; no private content is placed in URL or email subject.
- [ ] No real personal messages, names, voucher codes, account details or payments are accepted in public demo URLs.
- [ ] No analytics or tracking are added without an appropriate privacy review and lawful basis.
- [ ] Text remains legible at 200% zoom and controls remain reachable with the on-screen keyboard.
- [ ] Focus is moved to meaningful headings after navigation; status updates are announced.
- [ ] No false anonymity promise: sharing from a sender's own account may identify them.

## Deployment parity gate
- [ ] A harmless documentation commit on main is visible in Render's deploy list.
- [ ] Render deployment commit SHA matches GitHub main.
- [ ] Production URL serves the new commit, not merely a successful build record.
- [ ] Re-run creator and recipient smoke checks against production after deployment.

## Known limitations to resolve before real gifts
- Creator edits are local-only; recipient links use fictional presets, not a private gift record.
- Abuse reporting currently opens an email link; it is not a moderated report intake system.
- Feedback is voluntary email prepared by the visitor; counts shown are local session counts, not analytics.
- No payments, real voucher redemption, user accounts, private message storage or verified sales exist.
- Do not accept real confidential content or claim secure anonymity until server-side storage, access controls, retention, abuse handling and privacy terms are implemented and tested.
