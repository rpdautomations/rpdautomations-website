# WhoSent market and accessibility evidence — 24 December 2026, 04:15 UTC

## Execution-first inspection
- Repository: `rpdautomations/rpdautomations-website`, default branch `main`.
- Read the committed product brief, latest run log (`research/whosent-run-2026-12-24-0320.md`) and demand-validation protocol before choosing this work.
- Latest GitHub commit at inspection: `0514838c52a41db99ee5748e033113cc92b6dae4` (accessibility validation log).
- Product brief blob SHA: `f4527f675dd02ffa311a050c6dcab91681c891f6`.

## Fresh public research (searched 24 Dec 2026)
- Good Things Foundation, Digital Nation 2026 (page updated 14 July 2026): reports 34m adults online with barriers/vulnerabilities, 8m lacking basic digital skills, and only 1 in 3 adults comfortably online. It also reports 2.2m offline and says 66% of those offline are aged 65+. These are population-level inclusion indicators, not evidence that a specific age/gender segment wants WhoSent.
- British Geriatrics Society article, 20 July 2026: stresses that older adults are diverse and that digital services should be designed and tested with older users rather than assuming uniform ability or preferences.
- Good Things Foundation page also states that people offline are more likely to be older or in ill health. This reinforces accessible defaults and broad participation; it does not justify age-exclusive targeting.
- No reliable current directly comparable UK price for personalised mystery-sender ecards was found in this search. Keep all WhoSent price points as hypotheses.

Sources:
- https://www.goodthingsfoundation.org/policy-and-research/research-and-evidence/research-2024/digital-nation
- https://www.bgs.org.uk/digital-health-tools-are-transforming-healthcare-but-are-they-transforming-it-for-older-people

## Product decisions
1. Keep audience broad; retain women 50+ as an unvalidated recruitment hypothesis only.
2. In first usability sessions, observe people with varied levels of digital confidence, and ask permission before recording any observation. Do not collect private card text or identities.
3. Make the first action obvious, use descriptive labels, readable type, high contrast, forgiving controls and a clear sample/demo boundary.
4. Do not infer willingness to pay from compliments, page visits or survey-only price choices. A stated price preference is not a sale.
5. Continue to pause feature development until user evidence identifies a concrete blocker.

## Connected service checks
- Render static site `srv-dcghm2uc6qcc73evaivg`: `main`, autoDeploy `yes`, trigger `commit`, not suspended; public URL https://rpdautomations.onrender.com.
- Latest deployment returned by Render: `dep-dcm66h5ckfvc73f92hig`, status `live`, source commit `0bf4e8baa94b04516fc9496fcfcbc82cdc0b9d27`, trigger `api`, finished 00:11:55 UTC on 24 Dec.
- Newest repository commit `0514838...` is documentation-only and has no associated push workflow run (GitHub returned an empty workflow_runs array). This is not evidence of a failed website build. The deployment history has no later deployment; do not trigger a deployment for documentation-only changes.
- Earlier reports say an API-triggered deployment was needed despite autoDeploy being enabled. Available evidence confirms API-triggered deploys, but does not establish why the expected push deploy did not occur. Root cause remains unproven.

## Commercial baseline
- Paying customers: 0
- Verified revenue: £0
- Confirmed external testers: 0
- Feedback responses: 0
- Spend this run: £0
- No outreach published or sent; no owner-approved distribution channel is recorded.
- No real vouchers, private content, payment processing, tracking or personal data added.

## Next action
- Obtain owner-approved invitation channel before publishing the prepared opt-in invitation. Until then, continue only safe product/research work; no unsolicited outreach.
- When authorised, conduct the ten-person accessible usability and demand test, reporting denominators and separating stated intent from verified sales.
