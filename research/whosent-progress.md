# WhoSent progress checkpoint — 16 December 2026

## Verified this run
- Product brief at 0e89f103ea390549754ca2a0b75b5c913e57feff retrieved. Current whosent.html blob 5346cfe66756573a506b3c8ea5680291dca53129 retrieved.
- Render static site srv-dcghm2uc6qcc73evaivg is configured for main, autoDeploy=yes, trigger=commit. Latest listed live deployment dep-dcgqc8ss728c73dr6u8g was manual, commit 843c4995b36c51aef8bf385bbd93e7d64907af74, finished 15 Dec 20:42 UTC. Earlier two listed deployments also manual. Do not infer root cause from this discrepancy.
- Public URL https://rpdautomations.onrender.com/whosent.html could not be accessed by web retrieval; browser behavior not verified this run.
- This checkpoint path previously returned 404. Other historical logs may exist; preserve them.

## Release acceptance checklist (not executed)
1. At 320px and 390px widths, open homepage, create a fictional preview, check labels and keyboard focus; no horizontal overflow.
2. Enter a wrong-length guess, then a valid wrong guess twice; verify explanatory status and progressive clue. Reveal directly and verify message and optional pretend gift.
3. Edit preview with invented sentinel text, share sample, inspect URL: only card, g and gift parameters; no sentinel, name, clue, message or voucher code. Open link in fresh session and verify selected greeting and gift.
4. Test repeated letters: answer MOLLY, guess LLLLL should mark only positions 3 and 4 exact, others absent.
5. Verify report link and voluntary feedback draft; no automatic email or personal card content in draft.
6. Compare deployed commit to current main before declaring release live. Check Render deployment history after next code commit; do not upgrade plans or incur costs.

## Commercial gate
No real messages, vouchers or payments until secure storage and abuse controls are implemented. No verified sales or new expenditure established this run. Next: verify live browser journey, then consent-based demand test. RotationQuote and Availo unchanged.

## 16 December 2026 — 06:40 UTC execution checkpoint
- Retrieved current main 02c9816affd1eeca55e133e137c6471f0d8ad2a7, product brief at pinned ref, source and current checkpoint. Confirmed sender-first landing and recipient-specific cover copy in source.
- Browser run 49727530179 failed locally: AssertionError [ERR_ASSERTION]: The input did not match the regular expression /Clue 1/. Input: '' at tests/whosent-browser.mjs:12:8. The test clicked the new creator-first CTA, then incorrectly expected a recipient clue. Deployed smoke step skipped.
- Repaired test selectors and added explicit sender/recipient cover assertions, invalid-length and two-attempt clue checks, MOLLY/LLLLL duplicate test, and 320/390px overflow coverage in bb1642813bc1167c77ed6e64044cae6dcfbbd220. New run 49736949209 was in_progress at inspection; no pass claimed. See https://github.com/rpdautomations/rpdautomations-website/actions/runs/49736949209.
- Render still configured main/autoDeploy=yes/commit; latest listed live deployment dep-dch1s1utlv9c73fn43bg, API-triggered, commit 10481c5ed44c957c9e45d16775f3a8d69f69ae17, finished 05:13:50 UTC. Sender-first 05:34 commit not listed. No root cause proven. Direct public retrieval returned "URL https://rpdautomations.onrender.com/whosent.html is not accessible via this tool." No new manual deploy immediately after push while auto-deploy enabled. Check new CI and Render history before release; if missed, investigate existing permitted zero-cost redeploy path for unchanged code.
- Next: inspect new CI result/log and remedy remaining failures, establish current live code, then run opt-in trial. Product UX follow-up: offer return-to-edit and safe sample sharing without forcing creator to solve their own card. No new expenditure or verified revenue observed; no outreach, real gifts or payments. RotationQuote preserved.

## 16 December 2026 — 13:14 UTC release checkpoint
- CI run 49784294634 at d8c0b11: local Chromium mobile smoke PASS (fictional sample, duplicate letters, clues, reveal, creator, literal text, safe sharing and recipient roundtrip, legacy redirect, layout). Deployed smoke FAIL at tests/whosent-browser.mjs:12: actual 'With love at Christmas', expected 'Send a little Christmas magic'. This confirms stale live content rather than a local regression.
- Render still listed 10481c5 live. Triggered redeployment of unchanged d8c0b11 after hours of missed auto-deploys: dep-dch8te1ksfps738tjp9g accepted at 13:14:32 UTC, building. Verify live status then rerun failed CI job; do not weaken assertions. Root cause of missed auto-deploy remains unknown. No expenditure or revenue established. No outreach or real gifts.

## 16 December 2026 — 14:11 UTC release checkpoint
- Render confirms deployment dep-dch8te1ksfps738tjp9g of d8c0b11a7f243fbe0b19bd3be187a349d0fd114f reached live at 13:14:38 UTC. This verifies release metadata, not browser behavior.
- Requested rerun of failed browser workflow 49784294634; GitHub returned success=true. Immediate jobs lookup returned an empty jobs array, so no new browser pass claimed. Public search returned no results. Next: inspect rerun jobs and logs before inviting testers.
- No new expenditure, outreach or verified revenue. Auto-deploy root cause unresolved. Preserve fictional-only restrictions.

## 16 December 2026 — 15:12 UTC public acceptance and trial protocol
- GitHub run 49784294634 latest job 153486601239 completed success, including deployed Christmas site smoke step. Render deploy dep-dch8te1ksfps738tjp9g remains live at d8c0b11. Public browser release gate passed for fictional demo only.
- Trial protocol: invite 10 consenting adult testers via approved business channels or permitted organic posts. Ask each to create a fictional preview, share only a preset sample with a consenting recipient, and optionally submit existing feedback email. No real names, confidential messages, payment or gift codes. Suggested invitation: “Would you try a free Christmas card with a little mystery? Create a fictional card or guess the sender in a sample, then tell us whether you would send one yourself. No purchase or signup. https://rpdautomations.onrender.com/whosent.html”.
- Record distinct voluntary responses, creator starts/completions and sample opens/reveals separately; session counts are self-reported, not unique visitors. Record yes/maybe/no to £1.99 separately from sales. Initial decision threshold (hypothesis): at least 5 of 10 respondents would send and at least 3 would consider £1.99 before investing in premium features. No outreach sent, no respondents or sales verified. No new expenditure. Search yielded no relevant indexed WhoSent result. Next: establish authorized distribution channel and collect opt-in responses; secure storage and abuse controls remain prerequisites to real sales. Auto-deploy root cause unresolved.


## 17 December 2026 — 04:15 UTC release verification
- Render API confirms deployment dep-dchjfuuq1p3s73cp2blg of 9c4c78d567c926170332236d1d47b57f79a235bf live at 01:16:50 UTC. Public web retrieval reports URL not accessible via this tool; search returned no relevant indexed WhoSent result.
- GitHub push workflow 49881254506 previously failed. Requested failed-job rerun after deployment: {"result":{"success":true}}. Latest jobs response: {"result":{"jobs":[]}}. Do not claim a new browser pass unless completed success is verified.
- Correct log path recovered from commit 4b09333 after research/progress-log.md returned HTTP 404. Next: inspect rerun conclusion, then proceed with fictional-only opt-in trial and secure sharing design. Auto-deploy root cause remains unresolved. No new expenditure, outreach or verified revenue.

## 17 December 2026 — 05:16 UTC public acceptance
- GitHub run 49881254506, job 154039620703, completed success; deployed Christmas site smoke step succeeded. Fictional invitation release gate now passed. https://github.com/rpdautomations/rpdautomations-website/actions/runs/49881254506
- Public search returned unrelated results, no relevant indexed WhoSent page. No new outreach or sales verified.
- Next secure-sharing acceptance gate: server-generated opaque random tokens (at least 128 bits), no personal content in URLs, separate revocation credential, expiration and deletion, bounded input, rate limits, report and takedown workflow, no third-party tracking or voucher/payment processing. Verify zero-cost hosting limits before provisioning; no real data until tests and moderation are operational. Treat recipient link as bearer access, not guaranteed anonymity. Test expiry, revocation, malformed tokens, cross-card isolation and report handling using fictional data only.
- No new expenditure. Auto-deploy root cause remains unresolved. Prioritize permitted opt-in recruitment and secure implementation over repeated release checks.

## 17 December 2026 — 11:12 UTC backend checkpoint
- Offline prototype workflow 50030233180 completed success at b20f956. Added global fixed-window request budget (30/minute default), HTTP 429 and Retry-After, deterministic reset assertions in 8316748. Local-only; global budget can deny legitimate users and is not production abuse protection. New CI status at inspection: {"result":{"workflow_runs":[]}}.
- Render free documentation reconfirmed ephemeral storage and potential usage charges. No provisioning or deployment requested. No new outreach or verified revenue. Next: verify new CI, implement durable adapter offline, establish authorized opt-in distribution. No real content or payments.

## 17 December 2026 — 12:13 UTC
- Rate-limit workflow 50039600529 completed success at 8316748. Added offline PostgreSQL schema with fictional preset constraint, hashed revocation credential and expiry index in 2009d8ae590b969e1300048a50bc84f22c799ec4. Schema not executed; adapter and transaction tests pending.
- Render latest live remains 9c4c78d, API-triggered; auto-deploy root cause unresolved. Free hosting documentation reconfirmed storage and billing limitations. No provisioning, new browser test, outreach or verified sales. Next: implement transactional adapter and establish permitted recruitment channel; no real content or payments.


## 17 December 2026 — 14:16 UTC automation checkpoint
- Retrieved current main progress log, pinned product brief, PostgreSQL adapter, HTTP/storage prototypes and existing CI workflow before selecting work. Latest project commit at inspection was 1d38a417; adapter file confirms offline-only design. The SQL schema path is research/whosent-storage-schema.sql (an attempted fetch at research/whosent-postgres-schema.sql returned HTTP 404; corrected by inspecting schema commit 2009d8a).
- Added research/whosent-postgres-contract.test.mjs (commit 4c7d38b868af17d9167f4b715e2c0cce09318c4e). Static assertions cover fictional-only schema constraints, 256-bit identifiers, hashed revocation credentials, serialized transaction/rollback/release, expiry/report filters and parameterized revocation. These are source-contract checks, not a substitute for live PostgreSQL integration tests.
- Updated .github/workflows/whosent-prototype.yml (commit ea6d83c4343f147729eabe0473f57ddf28a31095) so changes to the adapter, schema and contract test trigger CI and execute the new check.
- Immediate push workflow lookup for ea6d83c returned workflow_runs=[]; no CI result claimed. Workflow tool discovery found no dispatch action. Next: inspect Actions again for the push run; if still absent, investigate workflow permissions/branch configuration through available GitHub metadata, and execute tests in a permitted Node environment. Then build an actual mock-pool transaction test and only later a real PostgreSQL integration test when a zero-cost database is available.
- Security review: adapter remains offline and fictional-preset-only; schema is not deployed, no public HTTP integration or report endpoint, no distributed rate limiting, no persistent production data, no real messages, vouchers or payments. No hosting provisioned.
- Render checkpoint remains the last recorded one: autoDeploy=yes on main but recent deployments were manually/API triggered; root cause unresolved. No new live deploy/browser verification.
- Commercial status unchanged: no new outreach, respondents, customers, sales or expenditure. Next commercial work should be opt-in trial recruitment via an authorized channel, not more speculative pricing claims. Availo and RotationQuote unchanged.

- Follow-up Actions run 50073588313 appeared after the initial empty lookup. Job 154375238773 reports storage, HTTP and new PostgreSQL static contract test steps all completed with conclusion=success; post-checkout cleanup was still in_progress at final poll, so overall job conclusion not yet claimed. Run: https://github.com/rpdautomations/rpdautomations-website/actions/runs/50073588313.


## 17 December 2026 — 16:16 UTC automation checkpoint
- Execution-first inspection completed: retrieved pinned product brief, current progress log, main commit 2f41957, active CI workflow, adapter and behavioural tests.
- Verified GitHub Actions run 50086043367 for commit 3cf19b3 completed success. Job 154419252522 succeeded; all four commands passed: storage prototype, HTTP prototype, PostgreSQL source-contract test and PostgreSQL fake-pool behavioural test. This is an offline deterministic fake-pool test, NOT live PostgreSQL integration or production persistence verification. Run: https://github.com/rpdautomations/rpdautomations-website/actions/runs/50086043367.
- Reviewed adapter and fake pool. Current test covers create/read/revoke, invalid input, rollback and release; it does not exercise concurrent transactions, expiry under real database time, report/takedown or actual SQL semantics. Adapter remains an offline injected-pool prototype, no real pg driver or database provisioned.
- Current repository main checkpoint at start: 2f41957af89be88af0605126fde62a286186e4a5. Existing behavioural test and workflow commits: 7680437 and 3cf19b3. No new code change made this run; the tangible completion was retrieving and verifying the previously pending full CI result.
- No Render deployment, public browser verification, opt-in recruitment, participants, customers, payments or verified revenue this run. Auto-deploy root cause remains unresolved. No real messages, voucher codes or private card content accepted.
- Next: add deterministic concurrent-capacity/locking tests or obtain an explicitly zero-cost disposable PostgreSQL integration environment without provisioning chargeable resources; then prioritize the already-documented opt-in tester recruitment and live mobile browser acceptance. Do not overstate fake-pool tests as PostgreSQL integration.
- No expenditure or owner action required. Availo and RotationQuote unchanged.


## 17 December 2026 — 17:15 UTC automation checkpoint
- Execution-first inspection: retrieved pinned product brief, current progress log, latest commits, PostgreSQL adapter, fake-pool behavioural test, SQL schema and CI workflow.
- Reviewed adapter's serialized creation path: table-level SHARE ROW EXCLUSIVE lock, expired-row purge, count check and insert are within one transaction. This only protects capacity if all writers use this same lock protocol; live PostgreSQL semantics remain untested.
- Added a deterministic sequential capacity-boundary test to research/whosent-postgres-behaviour.test.mjs (commit 54cb73963bc069062c8735f4ab6a4e753f2f73b4): 100 fictional cards accepted, 101st rejected, no extra row inserted, transaction client released. Uses FakePool; does not test concurrent transactions or actual SQL locking.
- Checked push workflow runs for commit 54cb739; GitHub returned workflow_runs=[]. No Actions workflow-dispatch tool was available in connector discovery. Therefore new capacity test has NOT been executed or CI-verified. Exact schema validation error on first run lookup: required property repo_full_name (corrected call used proper field; returned empty workflow_runs).
- Current CI workflow has a push path filter for research/whosent-postgres-* and should match the changed test path, but no run was visible at inspection. Investigate workflow permissions/Actions state or execute test in permitted Node environment before claiming pass.
- Commercial gate remains unchanged: no outreach, participants, sales or revenue. No verified authorised distribution channel was used this run. Existing 10-person opt-in protocol remains only a target, not recruitment evidence. Render auto-deploy root cause and public browser verification remain outstanding.
- Next: get capacity test executed; prioritize live mobile release acceptance and actual opt-in trial recruitment over additional backend scope. Do not use real messages, vouchers or payments. No expenditure, provisioning or owner action. Availo and RotationQuote unchanged.


## 17 December 2026 — 18:14 UTC automation checkpoint
- Execution-first inspection: retrieved pinned product brief and latest progress log, then current main source, adapter, fake-pool behavioural test and CI workflow.
- Verified capacity-boundary push workflow run 50111299590 for commit 54cb73963bc069062c8735f4ab6a4e753f2f73b4. Job 154508681494 completed success. All executed steps passed: checkout, Node version, storage prototype, HTTP prototype, PostgreSQL source-contract test and PostgreSQL behavioural test including sequential 100/101 capacity boundary. This remains deterministic fake-pool testing, not real PostgreSQL integration or concurrency verification. Run: https://github.com/rpdautomations/rpdautomations-website/actions/runs/50111299590.
- Render investigation: service srv-dcghm2uc6qcc73evaivg is an active static site on main with autoDeploy=yes and autoDeployTrigger=commit; configured URL https://rpdautomations.onrender.com. Deployment history still shows latest live commit 9c4c78d567c926170332236d1d47b57f79a235bf (deployment dep-dchjfuuq1p3s73cp2blg, trigger=api, 17 Dec 01:16:43–01:16:50 UTC). Latest recorded deploy events are that API-triggered deployment; querying 17 Dec events for commit_ignored, artifact_source_changed and auto-deploy toggles returned only that deploy's start/end events. This establishes a configuration/history discrepancy but not its root cause; no commit-ignored event was returned. No new deploy was triggered because autoDeploy is enabled and no public-source code change was made.
- Live browser behavior and current public deployed commit remain unverified in this run; Render metadata is not a browser smoke test. The public site still points to an old release relative to the backend test commits, which do not change whosent.html. Avoid describing backend-only changes as a public release.
- No code change or new deployment this run; tangible completion was executing and verifying the previously pending capacity test and updating this investigation record. The log was the current main file at start.
- Next: run the existing browser acceptance suite against the live URL using an authorized browser/CI route; separately inspect Render Git integration and deploy-ignore configuration if available. Then pursue opt-in trial distribution. Do not create real messages, voucher codes, payments or customer accounts. No outreach, participants, sales or revenue verified; no expenditure. Availo and RotationQuote unchanged.


## 17 December 2026 — 19:16 UTC automation checkpoint
- Execution-first inspection: retrieved pinned product brief, latest progress log and recent main commits. Latest preceding project checkpoint was 4a45fc0; verified prior Actions run 50111299590 and Render service/deployment metadata.
- Added research/whosent-opt-in-validation-protocol.md in commit b5dac8a7631471f5ec19efb9197fade3aaf886e0. It provides consent-first fictional-only test steps, seven short feedback prompts, distinct metric definitions, privacy-minimising aggregate response log and an explicitly provisional 10-response learning gate. This is a research artifact, not evidence recruitment occurred.
- Rechecked Render service srv-dcghm2uc6qcc73evaivg: active static site, main branch, autoDeploy=yes, trigger=commit, public URL https://rpdautomations.onrender.com. Latest deployment list still shows only API-triggered deploy dep-dchjfuuq1p3s73cp2blg of 9c4c78d567c926170332236d1d47b57f79a235bf as live (17 Dec 01:16:43–01:16:50 UTC); earlier entries also API/manual. This confirms auto-deploy history discrepancy persists; root cause remains unknown. No deployment triggered because latest commit changes only research documentation and service is configured for auto-deploy; avoid unnecessary redeploy.
- No public browser verification this run. Last recorded public browser acceptance was 16 Dec, not proof of current live browser behavior. No live PostgreSQL integration, actual recipient analytics, outreach, responses, customers, payments or revenue. Fake-pool tests remain distinct from real database verification.
- Next: verify current public mobile flow via an authorised browser/CI route, inspect Render Git integration/deploy-ignore settings if available, and recruit through an explicitly authorised opt-in channel. Use the new protocol; do not retain personal data or use private card content. No real messages/vouchers/payments until secure architecture and abuse controls are operational.
- Expenditure £0; verified revenue £0. No owner action currently required. Availo separate; RotationQuote preserved without commercial work.
