# WhoSent run log — 23 December 2026

## Execution-first inspection
- Retrieved the pinned product brief at `0e89f103ea390549754ca2a0b75b5c913e57feff`; confirmed positioning, Christmas 2026 default, fictional-only public demo, opt-in validation and zero-spend guardrails.
- Retrieved `research/whosent-progress.md` and the current page, browser test and workflow before choosing work. The progress file's latest dated entry is 18 December; recent main commits through 23 December include accessibility/test and deployment-evidence work, so this run is recorded separately rather than overwriting the historical checkpoint.
- Latest pre-run commits included `07199ef691332c4864aa76c3b376ebd9b510dbea` (accessibility/deployment evidence), `0a93e58784e8952feee7514b4b3621a3861e648b` (accessible guess feedback test), and `38eaa23dc7ea36d547b52c11550aefe261a00b84` (accessible guess feedback labels).

## Tangible improvement
- Updated `whosent.html` (commit `e60e54064ae768b21ae230540d1450e090f0ec5b`) to make the abuse-report link's limitations explicit beside the control: it opens an email draft, nothing is sent without user action, users should not include private details or voucher codes, and the prototype has no automated moderation/takedown. Added an accessible description association.
- Updated `tests/whosent-browser.mjs` (commit `883d2899f977491287a30e1caefaf9bc7c3bbf6e`) to assert the disclosure text and `aria-describedby` association. Existing recipient report-route assertion remains intact.
- CI lookup for push event on `883d2899f977491287a30e1caefaf9bc7c3bbf6e` returned `workflow_runs=[]`; no test pass claimed. No workflow-dispatch action was available in the connected GitHub tool list. Do not weaken assertions.

## Fresh Render and browser evidence
- Render service `srv-dcghm2uc6qcc73evaivg` is active, branch `main`, `autoDeploy=yes`, trigger `commit`, URL `https://rpdautomations.onrender.com`. Service metadata updated 22 Dec 09:18 UTC.
- Latest listed Render deployment is `dep-dcl40tvlot8c73d9qfng`, live, API-triggered, commit `c9dd1c9626459fe1e47dc9993df2a8e4b09a43cb`, started 22 Dec 09:18:47 UTC and finished 09:18:54 UTC. It predates this run's page and test commits. Auto-deploy behavior for these new commits is therefore not yet verified; the absence of a GitHub workflow run is not itself proof of a Render failure.
- Direct public retrieval attempt for `https://rpdautomations.onrender.com/whosent.html` failed with: `URL https://rpdautomations.onrender.com/whosent.html is not accessible via this tool.` No interactive live browser result available in this run.
- No Render redeploy was manually triggered because auto-deploy is enabled and the source push should trigger it. Re-check deployment history and CI after the push settles; do not trigger duplicate deployment.

## Commercial and safety status
- No outreach sent, no participants or feedback verified, no paying customers and £0 verified revenue. No spend, domain purchase, payment handling or real voucher use.
- Feedback and abuse reporting are user-initiated email drafts, not analytics intake or automated moderation. Creator edits remain local-only; public share URLs use fictional preset/greeting/gift parameters only.
- Next: confirm GitHub push workflow and Render deployment for `e60e540` / `883d289`, then run local and deployed Chromium acceptance. Only after that, use the prepared invitation through an authorised, permitted opt-in channel. Owner action: publish the invitation only if choosing to recruit; no action required for this code change.

## CI follow-up
- Push-triggered GitHub Actions were visible on re-check. Safety run `51462337076` completed success; its fictional-sharing regression test passed.
- Browser smoke run `51462337097` and prototype/deployment run `51462337113` were still in progress at final poll. The second page/test push also produced browser run `51462345219` and prototype/deployment run `51462345182`, both still in progress. No Chromium pass or deployment pass is claimed until their final conclusions are retrieved.
- The duplicate runs arose because the page and browser test were committed sequentially; allow both to finish rather than dispatching another run. Render deployment history still has no entry newer than the 22 Dec API deployment at the time of final poll.
