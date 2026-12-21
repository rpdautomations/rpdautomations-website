# WhoSent demand-validation protocol — 21 December 2026

## Purpose
Test whether people understand and value the Christmas 2026 mystery-sender greeting-card concept before building private-message infrastructure or taking payment. This is a research protocol, not evidence of demand.

## Safe test boundary
- Use only the existing fictional demo cards and public demo links.
- Do not ask participants to enter real names, private messages, phone numbers, email addresses, voucher codes, or other personal data.
- Do not imply the sender is technically anonymous: sharing from a personal social account may identify them.
- Do not collect analytics or contact details without a clear, separate opt-in and appropriate privacy notice.
- No payments, voucher redemption, or claims that a purchase is available.

## Recruitment
Use a small number of individually invited, relevant adults who have explicitly agreed to give feedback, or a public post where people can choose to participate. Do not scrape groups, harvest addresses, bulk-message, or target people based solely on age or gender. Welcome all adults; the 50+ segment is an unvalidated hypothesis.

## Five-minute test
1. Show the fictional landing/demo and ask the participant to explain in their own words what WhoSent does.
2. Ask them to create a fictional card using a made-up sender and harmless clue.
3. Ask them to open the resulting demo as a recipient and try one guess, a skip, and reveal.
4. Ask what felt confusing, impersonal, difficult to read, or untrustworthy.
5. Ask whether they would consider using it for a real greeting if secure private delivery existed. Make clear that this is hypothetical and not a purchase.

## Neutral questions
- What do you think this card is offering?
- Which part, if any, felt special or memorable?
- Was anything difficult to understand or use on your phone?
- Would you share a card like this with someone? Why or why not?
- If a secure paid version existed, which would you most likely consider: free basic, £1.99 illustrated premium, £2.99 animated, none, or unsure?
- What would need to be true before you would pay?
- May we use your anonymous answers in aggregated product research? (Yes/No)

Do not treat stated willingness to pay as a sale. Do not pressure participants or ask for payment details.

## Metrics and definitions
Record only aggregate counts unless a participant separately opts into identifiable follow-up:
- invited / opted in / completed session;
- creator task started / completed;
- recipient demo opened / reveal reached (observed during the supervised session, not inferred from server analytics);
- recipient says they would create a card (self-report);
- price option selected and confidence (self-report);
- top usability and trust issues.

Report denominators. Separate observed behaviour from self-reported intent. A share, click, compliment, or price preference is not revenue.

## Decision gates
- Fix any critical confusion, accessibility, privacy, or trust issue before wider sharing.
- Do not build payment integration based only on positive comments.
- Consider a small price test only after repeated independent use and clear willingness-to-pay evidence; disclose that checkout is not yet available.
- Real private gifts require secure server-side storage, access controls, retention/deletion policy, abuse-report intake and moderation process before launch.

## Current baseline (verified 21 December 2026)
- Verified revenue: £0.
- Paying customers: 0.
- Independent testers / feedback responses: 0.
- Expenditure: £0.
- Production mobile journey: not verified in this run.
- Analytics: no independent server-side creator/reveal analytics verified.

## Deployment gate
Render static service is configured for repository `rpdautomations/rpdautomations-website`, branch `main`, auto-deploy enabled, trigger `commit`. Its latest returned deployment is still commit `0b83525cd48d640072fccda931f73db8cbac4ef6`, trigger `api`, live from 2026-12-19 07:16 UTC. The GitHub repository's latest commit at inspection was `44f6ff90f8bd1d2e2b564e866138e52ce82abb77`. Render's returned event history has no later events. The service API does not expose GitHub webhook deliveries or historical connection authorisation. Do not force a deploy while auto-deploy is enabled; owner should inspect Render's Git connection and reauthorise only if explicitly prompted.

## Next actions
1. Resolve Render Git connection / webhook delivery and verify a harmless documentation push triggers deployment.
2. Run the mobile QA checklist against production.
3. Recruit a small opt-in tester group and record aggregate results using the definitions above.
4. Reassess the product based on observed task completion and repeated independent feedback, not reach.
