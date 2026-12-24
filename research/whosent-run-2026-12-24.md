# WhoSent run log — 24 December 2026

## Execution-first inspection
- Retrieved repository metadata, pinned brief `0e89f103ea390549754ca2a0b75b5c913e57feff`, latest 23 Dec run log, progress checkpoint, current `whosent.html` and `tests/whosent-browser.mjs`.
- Confirmed Render static service `srv-dcghm2uc6qcc73evaivg` tracks `main`, auto-deploy=yes, trigger=commit. Latest source commit before this log was `0bf4e8baa94b04516fc9496fcfcbc82cdc0b9d27`.
- Product brief guardrails retained: Christmas 2026, emotional card first, fictional-only share data, no real private content/vouchers/payments, zero spend, lawful opt-in validation.

## CI diagnosis and release repair
- Prior CI run `51462345182`: local/source job passed, deployed Chromium job failed at `tests/whosent-browser.mjs:41`, assertion `null !== 'group'` for the letter-feedback tiles' `role`. Run `51462345219` failed at the same line.
- The deployed test is checking a current accessibility contract in the repository; the Render deployment history showed only the 22 Dec live build `c9dd1c9626459fe1e47dc9993df2a8e4b09a43cb`. This establishes the live site was behind the checked-in page/test, not a failure in the current local journey.
- Source/local Chromium journey in run `51462345182` passed, covering fictional sample, duplicate letters, progressive clues, reveal, creator, safe sharing and recipient roundtrip, legacy redirect and layout.
- Triggered a permitted zero-cost redeploy after confirming auto-deploy had not delivered the already-pushed main commits. Render deployment `dep-dcm66h5ckfvc73f92hig` reached `live` at 2026-12-24 00:11:55 UTC, serving commit `0bf4e8baa94b04516fc9496fcfcbc82cdc0b9d27`.
- Reran the two failed deployed-browser jobs after the new deployment: job IDs `159030577111` (run `51462345182`) and `159030576037` (run `51462345219`); both rerun requests returned `success=true`. Await final results before claiming deployed Chromium acceptance.
- Direct web retrieval of `https://rpdautomations.onrender.com/whosent.html` remains unavailable to the web retrieval tool: `URL https://rpdautomations.onrender.com/whosent.html is not accessible via this tool.` This is not proof the site is down. Render API confirms the deployment is live.

## Commercial and safety position
- No outreach, tester responses, paying customers or verified revenue established; verified revenue remains £0. No expenditure.
- No real voucher processing, private card storage or payment handling. Report link remains a user-initiated email draft, not automated moderation/takedown.
- Next: inspect rerun conclusions and logs; if deployed browser passes, proceed to an authorised opt-in invitation and measure creator completion, recipient opens/reveals and explicit willingness to pay separately. Keep fictional-only demo until secure storage and abuse controls are implemented.
- Owner action: none required for this technical release. Recruitment requires the owner to choose an authorised opt-in channel; no outreach has been sent.
