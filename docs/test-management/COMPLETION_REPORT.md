# Test completion report

**SE3002 Software Quality Engineering · Phase 9 final · 29 November 2026**

**Phase 9A recommendation: HOLD (historical).** PR #18 fixes the two High ownership defects. The integrated five-VU Book Visit regression exceeded the 750 ms p95 limit in one of two required measurements. Diagnose and repeat the unchanged workload under a comparable quiet window before release. Separately, academic submission readiness depends on missing team CI, browser, management and review evidence. [Phase 9A results](../member-c/PHASE_9_REGRESSION_RESULTS.md).

## Scope and ownership

W1 adds a Pet to a seeded Owner. W2 books a Visit for that same Pet. Local secured Spring PetClinic REST tests used synthetic fixtures on integrated backend `4e4bd3c20cf53f6a09b453f5db0d87323e1e0cdf` and the locked Angular revision `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`. The release gate's hosted evidence is attributable to the PR #18 test merge and actual master merge `e245b0af24e321385e0cfde72005d9520edd0baf`. A owns unit, mutation, CI, risk and UC-1/2. B owns API, defects, canonical traceability and UC-3/4. C owns Area 3, UC-5/6 and shared planning and completion records. [Test plan](TEST_PLAN.md) · [Traceability matrix](traceability_matrix.md).

## Residual risk by canonical risk

| Risk | Phase 9A residual evidence and next owner |
| --- | --- |
| P1 · 15 · Role authorization | Preserve direct status, sanitization and state evidence for withheld Owner permissions. Basic credentials over plaintext HTTP and production-edge policy remain outside the local role result. A/C. |
| P2 · 15 · Birth-date rule | Preserve exact coverage, MC/DC source and mutant evidence. Pet API malformed-date responses still require separate contract evidence. A/B. |
| P3 · 16 · Visit path ownership | PR #18 validates the association before saving. Keep the local ordinary UC-2 E3 and supplemental independent readback. PR #19 added the Area 2 regression and removed the stale skips. |
| P4 · 20 · Pet modification ownership | PR #18 checks the Pet in the specified Owner before mutation. Retain targeted API state conclusions. UC-3 E3 remains missing from the browser selection. A/B/C. |
| P5 · 12 · Error handling | #8/#13 are closed in GitHub, but PR #18 did not correct or test integrity error handling and malformed-path error mapping. Keep the documented wrong statuses and internal class disclosure as residual. B. |
| P6 · 8 · Shared-record consistency | Keep independent normal-workflow, recovery and performance readback. Duplicate accepted POSTs, absent browser variants and database-restart durability remain distinct limitations. A/B/C. |
| P7 · 9 · Visit UI readiness | #13's early-submit race was documented on the unchanged client. Passed ready-state workflows leave the race unresolved. The three automated contrast follow-ups are also pending. A/C. |
| P8 · 12 · Test effectiveness | Keep the generated PIT survivor and historical original analyses. Hosted tests omit several required levels. A. |
| P9 · 9 · Dependencies and quality gates | Five-class JaCoCo, PIT and Sonar ran successfully on both hosted PR #18 revisions. HTTP/CORS/header findings and the three DOMPurify advisories remain scoped residuals. Archive feed/scan limitations. A/C. |
| P10 · 6 · Concurrent response time | One five-VU run measured p95 1,721.080 ms and failed the 750 ms limit. All 591 measured Visits reconciled. Diagnose the wait-time increase and host-resource variability. C with A. |
| R1 · 12 · Tool compatibility | Reused pinned versions. Windows build-subprocess permission friction affected local browser setup and is recorded with its retry. The complete team gateway still needs compatible CI setup. A/C. |
| R2 · 12 · Late integration | The feature contains the verified master merge. Reporting, owner approvals, required CI selections and independent/student review remain pending. A/B/C. |
| R3 · 6 · CI infrastructure | Hosted selected gates are green. Keep failure attribution, nonempty checks and exact run artifacts when adding test levels. A. |
| R4 · 8 · Secret handling | Authenticated GitHub reads kept the selected credential in memory. Keep sensitive local traces private and credentials in the intended secret store. A/C. |

The scores are the original Appendix B values. P10's local result warrants a HOLD decision without changing the frozen assessment limits or the five canonical criteria. The assessed product scope excludes production systems, external attacks and restart durability beyond the documented H2 boundary.

## Controls before academic submission

Obtain registration evidence and dates, instructor storage interpretation if required, genuine attended effort and comparable A/B inputs, and the remaining exact AI prompts. A/B should validate their evidence and reconcile the owner-controlled CI and issue records. Complete independent and student review, coordinate the final team report, rehearse the viva and live rule/spec change, then verify the eventual PDF, public repo reference and the ZIP including `.git`. These controls were recorded at the Phase 9A checkpoint. [Outstanding actions](../member-c/MANUAL_ACTIONS.md#phase-9a-human-and-team-actions).


## Tested scope and deviations

| Scope | Integrated evidence or outstanding gap |
| --- | --- |
| W1/W2 role and record ownership | Both core writes denied VET_ADMIN with 403 and no internal exception name in B's targeted API suite. Both authorized but mismatched requests independently returned 404 with unchanged Owner, Pet and Visit state. Matching controls returned 201 and 204. The five separate browser role decisions passed. |
| Unit and mutation | Hosted selected Java suite 76/76, five-class JaCoCo 100% line/branch and scoped validator metrics. PIT 303/304 and a retained survivor. See the exact current custom-operator result in the [regression report](../member-c/PHASE_9_REGRESSION_RESULTS.md). |
| Browser and usability | 35/35 ordinary passes and 2/2 usability included. A's UC-2 E3 passed. B's UC-3 E3 still needs an actual browser case and API-only rejections need disposition. |
| API | Historical Phase 9A: a 126-case run timed out and the 41-case selection returned 33 passes, three skips and five xfails (25/30 pairs). B's post-fix report records 121 passes, zero skips and seven xfails (28/30, 93.33%). Raw post-fix Area 2 runner files remain outstanding. |
| Performance | Four matched current snapshots and 591/591 persisted results, one missed p95 threshold. |
| Recovery | One passing isolated test verified real insert, rollback, dependency restoration, single replay and exactly one intended persisted Pet. |
| Accessibility and defensive assessment | Prior pinned frontend Lighthouse/axe, owned remediation and passive ZAP retained. Three contrast checks and original dependency/transport observations remain. |
| CI | Required `quality-gate` runs the selected Java tests, JaCoCo, PIT and Sonar. Team change proposal covers the missing API, browser, usability, roles, recovery and assessment selections. |

## Canonical exit criteria at the Phase 9A cutoff

| Criterion | Target | Phase 9A actual | Verdict |
| --- | --- | --- | --- |
| EC1 | 403 for VET_ADMIN with sanitized body on 100% of W1/W2 writes and zero open role defects | 2/2 core writes returned 403 with no internal exception name in the API role selection. Nested edit and both scoped reads were also covered. All five separate role decisions passed and #7 is closed. | Met |
| EC2 | 100% birth-date statement and branch coverage, complete MC/DC, PIT ≥90% and all custom mutants killed | PetAgeValidator 39/39 instructions, 15/15 lines and 6/6 branches. Eight hosted cases include all four source basis paths and both boundaries. The single-condition decisions have both truth values exercised. PIT 303/304, 99.67%. Exact-revision custom results 5/5. | Met |
| EC3 | Zero open High-severity data-integrity defects on the shared Pet record | Zero at the verified issue cutoff. #9 and #10 are closed and both targeted integrated retests returned 404 with full unchanged state. Current API and browser evidence corroborate #9. The #10 browser case is still missing. | Met |
| EC4 | All 12 UC-1/UC-2 flows automated, with postconditions; pass or documented expected failure | All 12 passed ordinarily, including UC-2 E3 in 2.115 s. The separate vet smoke also passed. B/C populations are outside this criterion. | Met |
| EC5 | 100% of master merges pass tests, JaCoCo 100%, PIT ≥90% and the Sonar gate | Eight of eight matched master merges passed the configured required gate. Both PR #18 runs selected 76 Java cases with integrated 100% scoped line/branch and PIT above threshold plus a passed Sonar gate. The all-level CI gap remains open. | Met for configured gate |

The earlier release HOLD for EC3 remains the historical decision. The Phase 9A scoped product recommendation was **HOLD** because the five-VU Book Visit result measured 1,721.080 ms against the frozen 750 ms p95 limit. The observed host resource deviation and response wait-time increase require a quiet comparable retest. The formal canonical thresholds are unchanged. Academic submission readiness has additional open items.

## Final product and submission disposition

The historical Phase 9A assessment and original supplementary HOLD are recorded above. After the single controlled follow-up Member C recommends **scoped RELEASE** on the tested local W1/W2 baseline. EC1–EC3 remained met. EC4 and the configured EC5 remained met as supporting criteria. The repeat passed p95, failure, duration and stored-state acceptance. P10 retains the original 1,721.080 ms fail and unresolved cause. The earlier EC3 HOLD was resolved by verified #9/#10 corrective behavior. P5 and P7 retain #8/#13 wrong-status, exception-title and early-submit risks pending attributable correction or disposition. Existing residuals for each risk remain recorded above. [Full technical assessment](../member-c/PHASE_9_FINAL_ASSESSMENT.md).

The Phase 9 controls actually applied were owner-scoped corrective code by A, two independent no-change retests plus matching positive controls, scoped browser and API reruns during Phase 9A, exact-revision mutation/recovery evidence, and one follow-up with a fresh seed and fixed limits. Preventive controls already in the evidence are negative association assertions, test state isolation, fixture/threshold freeze and hash preservation. Proposed corrective/preventive actions are the all-level CI proposal for A, updated exception/duplicate/race tests and evidence for B, and preserved telemetry/review of the scope and growing history if the latency tail returns. The 5 × 5 register continues to have ten product risks and four project risks. Risks and owner actions are carried to handover with existing scores.

Academic readiness remains partial. The C evidence and approved 20-page Word/PDF pair passed independent and student review. Both reports are installed. A/B evidence completeness, all-level CI, formal team release acceptance, registration, attended effort, storage interpretation, remaining exact prompts, feature publication and combined packaging remain pending. The private review ZIP is for technical review. See the [submission readiness matrix](../member-c/HANDOVER.md#phase-9-final-handover).

The final local assessment preserves 35/35 ordinary integrated browser and usability passes, five role decisions, both ownership regressions, recovery counts 0, 0, 0, 1, scoped JaCoCo 100%, PIT 303/304 and five of five custom mutants caught. Nine measured runs reconciled all 1,553 successful Visit requests with zero unexpected failures. The 210.119 ms p95 repeat met 750 ms. The historical 1,721.080 ms failure and unproven cause remain. All three members reported RELEASE. B also reported EC3 met and 10/10 executable UC-3/4 Playwright cases. UC-3 E3 is API-verified. Browser-visible UC-3 E2 and UC-4 E2 rejection assertions still need confirmation. GitHub shows #8 and #13 closed. Both remain Medium residual product risks. Exact-master CI succeeded for the configured Java gate. [Post-fix evidence](../member-c/PHASE_9_REGRESSION_RESULTS.md#member-b-post-fix-regression-and-hosted-verification).
