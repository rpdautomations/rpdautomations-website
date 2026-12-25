# WhoSent CI follow-up — 25 December 2026, 03:20 UTC

## New evidence from the controlled test commit
- Test-only commit `52a4b51f863ce72df6312e6227e3a8b4a1a74064` successfully caused two GitHub Actions workflows to queue. This corrects the earlier empty-run observation, which was queried before the API-created push event had become visible.
- Workflows: `WhoSent browser smoke` run 30 (`51715779560`) and `WhoSent prototype and deployment checks` run 25 (`51715779552`).
- The four non-browser prototype checks all passed: `whosent-storage-prototype.mjs`, `whosent-http-prototype.mjs`, `whosent-postgres-contract.test.mjs`, and `whosent-postgres-behaviour.test.mjs`.
- Both browser workflows then failed on the newly added assertion at `tests/whosent-browser.mjs:27`: expected an empty form to be invalid, but it was valid because the creator form is intentionally pre-seeded with example values by `fill()`. This is a test assumption error, not a discovered product defect.
- The same failing assertion prevented the live Chromium step from being reached. Therefore no live browser result is available from run 30 or run 25.
- Corrected the test to clear the five required fields before asserting empty-form invalidity, while retaining punctuation rejection and 12-character maxlength checks.
- Correction commit: `aabf34225f8d393c4ffc22e3f30bd323943a3b44`.
- New runs queued for the corrected commit: `WhoSent browser smoke` run 31 (`51715879164`) and `WhoSent prototype and deployment checks` run 26 (`51715879162`). At last poll run 31 was starting; run 26 jobs remained queued. Results are pending and must not be described as passed.

## Render auto-deploy
- After the test-code commit and its correction, Render still reports latest deployment source `0bf4e8baa94b04516fc9496fcfcbc82cdc0b9d27`, trigger `api`; no deploy for either test commit.
- Render service settings remain `autoDeploy=yes`, trigger `commit`, branch `main`.
- Render's current public deployment guide states that a Git-connected service set to On Commit should deploy when changes are pushed or merged to its linked branch: https://render.com/docs/deploys
- GitHub's current webhook guide says repository admins can inspect delivery time, request payload, and response under Settings > Webhooks > Recent Deliveries, for the preceding 3 days: https://docs.github.com/en/webhooks/testing-and-troubleshooting-webhooks/viewing-webhook-deliveries
- GitHub's troubleshooting guide recommends checking Recent Deliveries after a known test event; if no matching delivery appears, verify correct hook scope, subscribed event and active status: https://docs.github.com/en/webhooks/testing-and-troubleshooting-webhooks/troubleshooting-webhooks
- The connected GitHub tool set does not expose repository webhook-delivery inspection, so this remains the precise owner-side diagnostic if the Render integration does not trigger. No settings were changed and no manual deployment was started.

## Live browser and commercial status
- No actual live page browser test has passed. Earlier cloud browser invocation returned: `Script error: User input required but current turn is running in a non-interactive mode.`
- Verified revenue £0; paying customers 0; confirmed external testers 0; spend £0. No outreach, payments, or real voucher handling.
- Continue demo-only; preserve RotationQuote; keep Availo separate.

## Next
1. Poll workflow runs 31 and 26. Fix any newly reproduced defects or test harness issues, then rerun.
2. If the deployed Chromium job can reach the production URL, use its result as the live behavior check.
3. Inspect GitHub webhook Recent Deliveries for the test commits and compare timestamps/response codes with Render events. Only then decide whether the integration needs a configuration fix or manual-deploy workaround.

## Owner action
If no commit-triggered Render deployment appears, inspect repository Settings > Webhooks > Recent Deliveries for the push around 03:17–03:20 UTC on 25 December 2026 and provide the delivery status/response. No expenditure or external outreach required.
