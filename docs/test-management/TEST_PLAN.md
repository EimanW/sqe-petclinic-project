# PetClinic test plan

**Phase 2 closeout revision · 2026-11-29.** Member C maintains the plan. Member A’s Appendix B remains the canonical risk and exit source. Member B’s integrated functional requirements, rules, RTM and defects are the canonical shared records. [Member C handover](../member-c/HANDOVER.md).

## Objectives, scope and test basis

Evaluate the reliability of the Owners/Pets module on the local secured Spring PetClinic REST backend and a pinned upstream Angular client, with synthetic records. W1 adds a Pet to an existing Owner. W2 books a Visit for that Pet. Verify success in the UI and independently verify the stored data and associations. Record initial state, user action, feedback, stored outcome and scope limits per flow. In-scope support includes owner and pet reads, visit readback, seeded roles, data validation, repeated requests, and a source-grounded recovery fault. Out of scope are unrelated modules, production or external systems, active attacks and human usability studies. Vet directory reads may serve as a local authorization control.

The test basis is the seven-page SE3002 brief, versioned backend code/config and OpenAPI, exact frontend revision, secured observed behavior and approved justified assumptions. The canonical basis covers ten requirements, at least three per workflow, and four rules including the inclusive boundary, compound authorization and Owner → Pet → Visit transition. The RTM retains A/B evidence and maps the executed C flow and usability checks. Successful identical POSTs can create two rows. Recovery must still end in exactly one intended Pet. Explicitly record discrepancies between the source, observed behavior and approved expectation. [Checklist](../member-c/REQUIREMENTS_CHECKLIST.md) · [Source audit](../member-c/REPOSITORY_AUDIT.md).

## Approach and risk-based test depth

| Level or activity | Planned method and owners |
| --- | --- |
| Static, unit and mutation | A interprets Sonar, compares a hand-calculated CFG and applies rule coverage, 100% server-side statement/branch coverage with exceptions justified, full MCC and derived MC/DC for the critical module, and PIT/custom operators and survivor analysis. |
| API and integration | B aligns versioned OpenAPI, generates EP and 3-point BVA data per input, demonstrates regeneration after two constraint changes and exercises decision tables, valid/invalid transitions, duplicate behavior and cross-workflow readback. Agree with B on coverage dimensions and targets. Use one invalid class per case and applicable below/at/above inputs for each limit. |
| Browser and usability | Each member specifies and automates two distinct use cases, minimum five flows each. C provides shared Playwright/Chromium setup. Test confirmations and independent postconditions for each flow and retain actual failures. C verifies error correction and keyboard navigation/submission within the two task tests. Reconcile unique executable cases per test level. |
| Accessibility and security | C covers all six key-screen mappings with authenticated Lighthouse and full axe scans and a matched before/after comparison for one approved fix. C runs local Playwright access checks, passive ZAP during W1/W2, reviews at least two controls and audits dependencies. |
| Performance and recovery | C predeclares workload limits, uses four comparable k6 runs and compares results. A and C coordinate an isolated controlled write failure and exactly-once final state proof. |
| CI | A coordinates integration with B/C. PR CI is to run all required test levels, Sonar and mutation with explicit nonempty selections and enforce agreed thresholds. Capture genuine failed/fixed and blocked PR evidence. Preserve the configured gates. |

A maintains the canonical 5 × 5 register of ten product and four project risks in Appendix B of `i243081_EimanWasim_sqe-project.docx`. High risks (15–25) receive cross-level checks, relevant boundaries or role decisions, independent readback and regression evidence. Medium risks (6–12) receive applicable valid/invalid and boundary cases, including critical error paths. Low risks (1–5) receive smoke and relevant regression. Required assignment coverage applies at all risk levels. [Team inputs and risk links](../member-c/PHASE_2_TEST_BASIS.md).

## Roles, environment and test data

Eiman owns Area 1 and UC-1/UC-2, and leads risk/exit criteria and CI. Hamza owns Area 2 and UC-3/UC-4, and leads traceability, defects, RCA and Pareto. Huzaima owns Area 3 and UC-5/UC-6, and leads the plan, weekly reporting, completion and shared browser setup. UC-5/UC-6 designs passed the Phase 2 consolidated review and their ten cases passed Phase 3. Both teammates confirmed `e2e/` as the shared Playwright package. Each member supplies their own evidence and effort.

Use Java 21 and the existing Maven wrapper, secured backend on loopback port 9966 with `/petclinic/`, separately pinned Angular and supported Node/npm. Use the verified H2 seed for repeatable browser/API runs. Existing Java tests use HSQLDB. Preserve separate account contexts and verify seed/reset before dependent tests. Document an approved PostgreSQL durability demonstration if required. Use seeded synthetic owners/types plus unique fixtures, pass W1's actual Pet ID into W2, reread outside the operation, and reset via verified seed restart or isolation. Serialize shared writes or provision per-worker instances. Record identical starting data and environment per measured performance run. [Environment and test data](../member-c/ENVIRONMENT.md).

## Schedule, entry, suspension and resumption

| Gate | Planned milestone | Entry and milestone evidence |
| --- | --- | --- |
| 0.3 | Review planning, management and effort baseline | Resolve local Git provenance and record ownership, assumptions and open risks. Draft is available for review. |
| 1.1–1.3 | Pin frontend, prove secured pairing, publish shared Playwright to A/B | Resolve 0.3 and authorize Phase 1. Verify lock, authenticated runtime, seed/reset and real smoke. Agree on shared package before 1.3. |
| 2–3 | Reconcile canonical basis and specify six cases, then execute browser suites | Phase 2 integrated the approved B revision and designed ten C flows. The consolidated review passed. Phase 3 requires its own authorization, a fresh seed and scoped discovery and execution. Preserve visible and persisted results. |
| 4–6 | Usability, accessibility and defensive security | Verify routes, data, authentication and role conditions. Keep original reports and compare the chosen accessibility fix. |
| 7–8 | Performance and recovery | Predeclare workload thresholds and comparable fixtures. Agree isolated recovery profile and failure point with A. |
| 9 | CI, completion, viva and package | Integrate actual results and enforce agreed gates. Verify report, evidence, releases and clean package reproduction. |

Each checkpoint requires current authorization, known revisions, approved scope and applicable fixtures. Suspend affected tests for incorrect target/auth/profile, compromised isolation, unavailable data, broken environment, unresolved oracle or lost evidence. Record the trigger, affected scope and evidence. Resume after the owner verifies contained scope, restored inputs and seed/reset, relevant smoke or failure-point check, approval where needed and a recorded new execution plan. Other independent work may continue within its authorized scope. Calendar dates and weekly cadence start when the team approves its first reporting period.

## Canonical exit criteria

Source is Appendix B of Member A's combined Area 1 report, `i243081_EimanWasim_sqe-project.docx`. EC1–EC3 are release gates. The reported results belong to Member A.

| ID | Criterion and target | Risks | Historical Member A result |
| --- | --- | --- | --- |
| EC1 | VET_ADMIN receives 403 on the applicable W1/W2 endpoints with no internal exception name in the body. Cover 100% of W1/W2 write endpoints and have zero open role defects. | P1 | Met. Add Pet, Add Visit and GET Owner returned 403 across the reported checks. #7 is closed. |
| EC2 | Verify the birth-date rule at 100% statement and branch coverage, complete MC/DC pairs, achieve PIT ≥90%, and kill all custom mutants. | P2 | Met. 100% statement and branch, MC/DC complete, PIT 99%, five of five custom mutants killed. |
| EC3 | Zero open High-severity data-integrity defects on the shared Pet record. | P3, P4 | Unmet. #9 and #10 are open in the report. |
| EC4 | Automate all 12 UC-1/UC-2 flows and check their postconditions. All must pass or have a documented expected failure. | P6, P7 | Met with deviation in Member A's report. Of 13 Playwright tests, 12 passed ordinarily and UC-2 E3 was an expected failure linked to #9. |
| EC5 | 100% of master merges pass tests, JaCoCo 100%, PIT 90% and the Sonar gate. | P8, P9 | Met in Member A's report. Ruleset enforced, PRs #5 and #11 merged green, and PR #6 was blocked. |

The historical Phase 2 recommendation was **HOLD** because EC3 was unmet. Member C's independently observed environment results and source-review gaps are recorded with the checkpoint evidence. The completion report will cite measured actuals, untested scope, deviations, open defects and residual risk. [Phase 1.3 results](../member-c/PHASE_1_3_RESULTS.md).

## Defects, deliverables and reporting

Supply reproduction context, expected versus observed outcome, sanitized original evidence, related requirement/risk and a severity/priority proposal to B. B leads deduplication, triage, approval of GitHub Issue activity and lifecycle tracking. Record owner, severity, priority, status, triage decision, retest outcome and reopen history. Use 5 Whys and fishbone with corrective/preventive actions on at least two genuine major defects, and Pareto by category. [Canonical defect log, RCA and Pareto](defect_management_rca.md) retains the original issue status and root-cause observations. The [Phase 9A reconciliation](../member-c/PHASE_9_REGRESSION_RESULTS.md#defect-reconciliation) records the subsequent GitHub closures and whether the corrective scope supports them.

C updates the plan and reports weekly using actual tests, risks, defects, effort, GQM and owner/date control actions. A/B validate their source and runtime results. Revisit the plan on scope or risk changes and record date, owner and approval. Archive claims with reproducible scripts, exact revisions/tool versions, safe original reports and actual CI links. Review submission and AI-use evidence before final packaging. [GQM](GQM_METRICS.md) · [Weekly report](WEEKLY_PROGRESS_TEMPLATE.md) · [Evidence register](../member-c/EVIDENCE_REGISTER.md) · [Effort log](../member-c/EFFORT_LOG.md).

## Approval and open decisions

The independent supplied-artifact review passed and the student confirmed personal review of Phase 2. Registration evidence, storage interpretation, C personal effort and comparable A actuals, the reconciled B browser run artifact and complete team gate coverage remain open. The owners, shared suite path and canonical exit-criteria source are confirmed. [Dependencies and response template](../member-c/MANUAL_ACTIONS.md).

## Phase 2 execution and control

Phase 1 is published at `9840ba6c29f04a01b18457ebc3f34b76db17d9ff`. Phase 2 integrated PR #17 at `6b99e9dd17dc4ba4376a7e2b25e46004835c60f8` and mapped two distinct C cases with ten planned browser flows. [Specifications](../member-c/UC5_UC6_SPECIFICATIONS.md) · [Canonical RTM](traceability_matrix.md) · [Weekly snapshot](WEEKLY_PROGRESS_TEMPLATE.md#phase-2-progress-snapshot).

A reports 72 unit tests, the stated scoped coverage and mutation results, and 12 ordinary browser passes plus one expected failure. C's separate PR #16 run passed the 12 selected including the role smoke and excluded UC-2 E3. B reports 116 API passes, 3 skips, 7 expected failures and 28/30 operation/status pairs. B's ten browser-runner cases include two API-only and two hybrid cases. UC-3 E3 remains source-only. [Reconciled inventory and evidence](../member-c/PHASE_2_TEST_BASIS.md).

GitHub confirms the PR #17 quality-gate and SonarCloud checks. Configured CI currently runs Maven team tests, JaCoCo, PIT and Sonar. A/B/C still need explicit nonempty API, Playwright and recovery selections at the later CI integration. Keep EC4's historical A-only definition and report the assignment-wide browser target separately. EC3 remains **HOLD** with #9 and #10 open. C's Phase 3–8 assessments and team release checks remain open. [Assessment plan](../member-c/AREA_3_ASSESSMENT_PLAN.md) · [Hosted quality-gate](https://github.com/EimanW/sqe-petclinic-project/actions/runs/46178379395).

## Phase 3 and Phase 4 execution and control

The Phase 3 scoped selection passed 10/10 with separate direct Owner and scoped Pet postconditions. Discovery listed 33, with 32 executable use-case flows and one role smoke. The Phase 4 scoped selection passed both usability tasks with actionable validation, correction, observable completion and keyboard submission. Final discovery listed 35. The two tasks reuse functional coverage and serve distinct usability objectives. Original failure and preflight evidence remain available. Team browser flow compliance and CI integration remain open. The canonical targets and EC3 HOLD are unchanged. [Phase 3](../member-c/PHASE_3_RESULTS.md) · [Phase 4](../member-c/PHASE_4_RESULTS.md) · [RTM](traceability_matrix.md).

## Phase 5 and Phase 6 execution and control

The secured H2/Angular baseline supported all six authenticated accessibility states. Lighthouse and full axe were run at desktop settings. The verified owned-Type-label demo supplies matched evidence and leaves the upstream finding open. Playwright verified five access decisions. Two legal writes passed through loopback-only passive ZAP with persisted readback and a drained queue. OWASP Dependency-Check completed against the public bulk feed, and npm audited the approved lockfile. Track the deduplicated accessibility problems, passive deployment observations and reported dependency advisories through normal team triage. Team browser reachability and scope, complete CI integration and durability interpretation remain open. EC3 remains **HOLD** under the existing targets. [Phase 5](../member-c/PHASE_5_RESULTS.md) · [Phase 6](../member-c/PHASE_6_RESULTS.md).

## Phase 7 and Phase 8 execution and control

Four local Book Visit measurements met the predeclared Member C limits of p95 ≤500 ms at 1 VU and ≤750 ms at 5 VUs, with unexpected failures below 1% for every run. Fresh seed and state verification reconciled 687 successful Visits. These are scoped assessment targets awaiting team adoption. EC1–EC5 retain the Appendix B criteria and release remains **HOLD** under EC3. The Add Pet recovery integration test proved one real rollback and a single successful replay after restoration. Scope is the isolated H2 lifetime. Team CI selection, instructor durability interpretation, A/B evidence limitations, known accessibility and deployment observations, and dependency-advisory triage remain open. [Phase 7](../member-c/PHASE_7_RESULTS.md) · [Phase 8](../member-c/PHASE_8_RESULTS.md).

## Phase 9A exit criteria reassessment

| Criterion | Target | Phase 9A actual | Verdict |
| --- | --- | --- | --- |
| EC1 | 403 for VET_ADMIN with sanitized body on 100% of W1/W2 writes and zero open role defects | 2/2 core writes returned 403 with no internal exception name in the API role selection. Nested edit and both scoped reads were also covered. All five separate role decisions passed and #7 is closed. | Met |
| EC2 | 100% birth-date statement and branch coverage, complete MC/DC, PIT ≥90% and all custom mutants killed | PetAgeValidator 39/39 instructions, 15/15 lines and 6/6 branches. Eight hosted cases include all four source basis paths and both boundaries. The single-condition decisions have both truth values exercised. PIT 303/304, 99.67%. Exact-revision custom results 5/5. | Met |
| EC3 | Zero open High-severity data-integrity defects on the shared Pet record | Zero at the verified issue cutoff. #9 and #10 are closed and both targeted integrated retests returned 404 with full unchanged state. Current API and browser evidence corroborate #9. The #10 browser case is still missing. | Met |
| EC4 | All 12 UC-1/UC-2 flows automated, with postconditions; pass or documented expected failure | All 12 passed ordinarily, including UC-2 E3 in 2.115 s. The separate vet smoke also passed. B/C populations are outside this criterion. | Met |
| EC5 | 100% of master merges pass tests, JaCoCo 100%, PIT ≥90% and the Sonar gate | Eight of eight matched master merges passed the configured required gate. Both PR #18 runs selected 76 Java cases with integrated 100% scoped line/branch and PIT above threshold plus a passed Sonar gate. The all-level CI gap remains open. | Met for configured gate |

The earlier release HOLD for EC3 remains the historical decision. The current scoped product recommendation is **HOLD** because the five-VU Book Visit result measured 1,721.080 ms against the frozen 750 ms p95 limit. The observed host resource deviation and response wait-time increase require a quiet comparable retest. The formal canonical thresholds are unchanged. Academic submission readiness has additional open items.

[Integrated outcomes, residual risk and CI proposal](../member-c/PHASE_9_REGRESSION_RESULTS.md).

## Phase 9 final review position

The EC1–EC3 canonical release gates remain met at the verified cutoff. EC4 and EC5 remain supporting evidence, with EC5 limited to the configured gate. The existing performance target was applied separately and unchanged. The [one-run reassessment](../member-c/PHASE_9_FINAL_ASSESSMENT.md) passed, with the Phase 9A failure preserved as P10 residual evidence. Member C recommends scoped RELEASE. The historic EC3 and Phase 9A supplementary HOLD decisions retain their original timing and grounds. Team acceptance remains pending. No exit gate or canonical risk score was changed.

Member B reported 121 API passes, zero skips, seven expected failures and 28/30 documented operation/status pairs on the PR #18 backend. Both ownership regressions returned 404 with unchanged records and 10/10 executable UC-3/4 Playwright cases passed. PR #19's source and the exact-master Java gate were verified. The Area 2 report supplies the post-fix runtime totals. Full-level CI remains open. Independent and student review of Member C's work is complete. All three members reported RELEASE. Formal team approval and final package verification remain open. [Result provenance](../member-c/PHASE_9_REGRESSION_RESULTS.md#member-b-post-fix-regression-and-hosted-verification).
