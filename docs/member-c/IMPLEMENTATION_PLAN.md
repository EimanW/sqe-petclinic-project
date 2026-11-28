# Member C implementation plan

Planning baseline dated 2026-11-28 (Asia/Karachi). Use the [checklist](REQUIREMENTS_CHECKLIST.md) for acceptance, the [runbook](ENVIRONMENT.md) for setup, and the [evidence register](EVIDENCE_REGISTER.md) for proof. The paths and commit subjects below are proposed. Each new checkpoint needs its own authorization. If a stop condition is reached, preserve evidence, record the blocker and seek the named decision before proceeding with dependent work.

## Phase 0 — planning and audit

| Checkpoint and status | Objective, IDs and prerequisites | Scope, tasks, paths and team dependencies | Verification, evidence and acceptance | Stop, manual action and commit |
| --- | --- | --- | --- | --- |
| 0.1 · Committed and pushed | Establish project contract and assignment mapping (S01–S09, M01–M13, C01–C12, F01–F05). Requires the brief, Member C branch and agreed workflow scope. | Read the brief and local source. Create the contract, checklist and continuation records in `docs/member-c/`. A/B own their respective technical inputs. | Git and checklist review. E-MGT-01 identifies seven documents and the genuine commit. Acceptance was the documented scope and requirements mapping. | Ended at review before separately authorized commit and student push. Actual scope and subject in [commit log](COMMIT_LOG.md). |
| 0.2 · Committed and pushed | Establish reproducible setup plan and audit (S01, S03, S06, S08, S09, M10, M11, M13). Requires resolved 0.1. | Read source, CI and tool metadata. Add `docs/member-c/REPOSITORY_AUDIT.md` and `docs/member-c/ENVIRONMENT.md` and update continuation records. A's source artifacts informed the audit. | Verify source paths, Git baseline and candidate/tool facts. E-ENV-01 identifies the commit. Acceptance was a reviewed audit and runbook with runtime gaps recorded. | Ended before startup. Student supplied review and push output. Actual scope and subject in [commit log](COMMIT_LOG.md). |
| 0.3 · Committed and pushed | Prepare the implementation, management and evidence baseline (M01, M02, M04, M08, M09, C01, F04, F05). Requires verified 0.2 state and current planning authorization. | Write the six Member C planning docs and three provisional shared drafts. Update continuation records. Coordinate canonical ownership and prospective estimates with A/B. The 0.3 commit records the exact paths. | Check Git, Markdown, checklist, evidence IDs and private file exclusions. E-MGT-02 records the draft scope. Acceptance is a coherent plan with open items assigned and reviewable. | Checkpoint `e182f1333f3d1e9cd55d677839816905a17f4db2` was reviewed, committed and manually pushed by the student. The student separately authorized Phase 1.1. Historical scope is in the [commit log](COMMIT_LOG.md). |

## Phase 1 — secured environment and shared Playwright framework

### 1.1 — evaluate and acquire Angular

- **Status.** Phase 1.1 technical acceptance met locally on 2026-11-28. The student reported review and published both commits. Phase 1.3 preserves this frontend as the historical control. The original estimates remain proposed. [Commit log](COMMIT_LOG.md) · [Effort log](EFFORT_LOG.md).
- **Acceptance results.** The exact `f497b8fd61ec9cb896aa09447263b8872fb233be` checkout is clean and detached at the authorized sibling path. Origin and licence observations are recorded. Portable Node 24.22.3 and npm 11.19.1 passed the engine check. The locked install and build exited `0`, with both package hashes unchanged. The 1.1 diff contains Member C setup, evidence and documentation. [E-ENV-02](EVIDENCE_REGISTER.md#existing-documentation-evidence).
- **Scope and limitations.** The [runbook](ENVIRONMENT.md#angular-acquisition-and-compatibility) records the W1/W2 source mappings, potential request mismatches, authentication and CORS questions, and reproduction commands. The setup script passed parser and safe checkout/refusal checks. Clean-machine script reproduction awaits a separate run. Runtime adoption depends on authorized Phase 1.2 proof and team approval.
- **Published series.** The script is in `e5fd284aa83bf4751cb739703bb807da47216cbe` and the documentation and evidence are in `5306226dbe002a842e013c55a7b2eac776f3332c`. [Commit log](COMMIT_LOG.md).

### 1.2 — verify secured W1/W2 integration

- **Objective and IDs.** Demonstrate the secured local pairing, seed/reset and workflow writes (S01, S03, S06, S08). The checkpoint reached its implementation review boundary. [Results and acceptance](PHASE_1_2_RESULTS.md).
- **Scope.** The secured Java 21 and H2 backend, pinned Angular, teammate `e2e/` lock and proxy are the verified local inputs. The proxy runs with a disposable development API URL overlay. A reviews any proposed shared change. Agree separately with A and the instructor on the required durability proof.
- **Paths and verification.** E-ENV-03 records wrapper, startup and auth. E-ENV-04 records the marker, readback and restored seed. E-ENV-05 records direct-origin behavior, the existing suite and independent Pet/Visit readback. E-ENV-06 remains a durability plan. [Runbook](ENVIRONMENT.md) · [Evidence register](EVIDENCE_REGISTER.md).
- **Publication.** The student reported personal review and published the four commits at `c300c4c`. Phase 1.3 verified the hosted feature and 60-file private backup. [Commit log](COMMIT_LOG.md) · [Handover](HANDOVER.md).

### 1.3 — adopt the shared browser framework

- **Objective and IDs.** Qualify the existing team browser entry point (S08, S09, C02, E-UC-01). Common secured runtime and normal flows verified. Full selected-suite acceptance remains open.
- **Implementation.** Adopt the confirmed `e2e/` package. Pin Angular 22.3.0 and portable Node 24.22.3 with locked setup. Keep one synthetic H2 seed per execution. Reuse the existing roles, unique fixture generator and independent readback.
- **Evidence.** Compare common and historical revisions with the same readiness probe. Record the exact teammate-mapped test selection, ordinary and exceptional outcomes, readbacks and report provenance. Initialize the cumulative report and screenshot register. [Phase 1.3 results](PHASE_1_3_RESULTS.md).
- **Review boundary.** Share the UC-2 E1 failure and API-only/serial concerns with Member A. Review the current unstaged files before separate authority for staging and committing. Shared package changes require exact-diff approval. Phase 2 remains unstarted.

- **Final Phase 1.3 review.** The restored scope and PR #15 delta were verified. The initial run was privately backed up before two secured fresh-seed reruns. Both runs selected 12 of 13 cases. UC-2 E3 was excluded, and defect #9 remains open. The student later completed the figure captures and authorized four local commits. [Results](PHASE_1_3_RESULTS.md#final-integration-and-reruns).

- **PR #16 closeout.** The single fresh-seed regression passed the 12 selected cases. UC-2 E3 was excluded. The two vet browser outcomes and independent readbacks were trace-verified. The student captured all four originals and confirmed personal review. The reported independent ChatGPT review passed. Codex completed the report and private preservation checks. Manual publication remains pending. [PR #16 targeted regression](PHASE_1_3_RESULTS.md#pr-16-targeted-regression).

## Phase 2 — use cases and coordination

- **Objective and IDs.** Agree on six distinct use cases with exactly two per member and at least 30 flow definitions ready for automation (S04, S05, S07, M05, C01). Status is proposed, pending team inputs.
- **Prerequisites, scope and tasks.** Agree on at least eight requirements including three per workflow and four source-grounded rules, the approved association and duplicate expectations, and the six-case split. Define actor, trigger, preconditions, one main, two alternative and two exception flows per case with visible and persisted outcomes. Keep the confirmed UC-1 through UC-6 case IDs. Align flow suffixes with Member B's canonical matrix. Map data setup, exact screen, rules and flow IDs to B's canonical matrix. Coordinate the split in parallel with 1.1.
- **Paths and verification.** Proposed `docs/use-cases/` for the six specs and flow matrix, or the canonical team location. Verify two per member, five distinct executable flows per use case and one mapped oracle per outcome. E-UC-02 holds the agreed specification and mappings. Acceptance includes team review and traceable screen and fixture coverage.
- **Stop, manual action and commit.** Pause affected flow approval where the test basis, inputs or screen behavior are unresolved. Ask the instructor about disputed transition eligibility (MA-07, MA-09). Proposed Member C-owned case specs and shared flow conventions `docs(area3): specify Member C use cases`.

| Proposed owner | Case and candidate key screen | Main, possible alternatives and possible exceptions | Expected observable and persisted outcomes |
| --- | --- | --- | --- |
| C | UC-5 · Owner lookup and Pet record verification | Proposed scope. Specify distinct flow branches in Phase 2. | Verify visible records and independent state within W1/W2. |
| C | UC-6 · Role-restricted access and protected record retrieval | Proposed scope. Specify distinct flow branches in Phase 2. | Verify visible role decisions and relevant independent state within W1/W2. |
| A and B | A owns UC-1 and UC-2. B owns UC-3 and UC-4. | Members own their cases and flow evidence. | Review overlap and reconcile oracles across the six cases before implementation. |

Verify the proposed screen names and routes at the pinned revision. Create unique synthetic fixture values per test and reserve existing seed IDs for lookups. The continuity case captures the W1 Pet ID from its real write and verifies the W2 Visit points to it.

Proposed rule basis for discussion is the inclusive pet-age boundary, required/valid visit fields, a compound decision and a state transition. Evaluate `Owner.getPet(name, ignoreNew)` as a source-backed compound decision only if its scope relevance is defensible. The age validator also combines two date-limit predicates at rule level, with separate source decisions. A should verify applicability before claiming MCC or MC/DC. Candidate transition is Pet absent → Pet persisted under the Owner → Visit persisted under that Pet. Confirm eligible states and a disallowed change from each state in the approved basis. The Visit model lacks a status lifecycle. [Source gaps](REPOSITORY_AUDIT.md#rules-and-test-basis-gaps).

## Phase 3 — Member C browser automation

- **Objective and IDs.** Automate and execute at least ten Member C flows with real UI outcomes and independent persistence oracles (S03, S09, M05, C02). Status is not started.
- **Prerequisites, scope and tasks.** Requires 1.3 and approved Phase 2 cases. Use the agreed Member C spec path within `e2e/`. Use isolated fixtures and link at least one W2 case to the actual W1 Pet ID. Verify values, IDs and counts using new read requests. Compare pre/post snapshots for rejected writes. Preserve failures and coordinate integration of A/B's own cases.
- **Verification, evidence and acceptance.** Use Playwright `test --list` and targeted Chromium execution, cross-check actual visible results and readback with the flow matrix. E-UC-03 and E-UC-04 retain reports, results and persisted-state observations. All approved C flows have an executed result. Team scope is at least 30 distinct automated flows with reports when A/B finish.
- **Stop, manual action and commit.** If the oracle is disputed or the environment invalid, preserve evidence and obtain a resolution. Record genuine failures for B's triage. Student performs personal verification (MA-10). Proposed `test(area3): automate pet and visit use cases`.

## Phase 4 — automated usability

- **Objective and IDs.** Verify one automated task per workflow (C03, C04). Status is not started.
- **Prerequisites, scope and tasks.** Use verified task routes, feedback and 1.3 fixtures. In existing C specs or an agreed usability spec path within `e2e/`, assert confirmation for both workflows. In one task reject a value, check correction-specific feedback, fix it and succeed. In at least one task navigate required fields and submit by keyboard, asserting focus order. Reuse Phase 3 flows where practical and count each case once within the browser level. C owns execution. Consult B on the validation oracle if ambiguous.
- **Verification, evidence and acceptance.** Target the two task cases in Playwright. E-USAB-01 stores the report, focus/feedback assertions and traceability. Accept when both tests cover the required task behavior with genuine outcomes. Stop on ambiguous error or focus evidence and route confirmed problems through B. Automated execution covers the tasks. Proposed `test(area3): verify workflow usability by keyboard and feedback`.

## Phase 5 — accessibility

- **Objective and IDs.** Scan all six use-case key screens and validate one improvement (C05, C06, F02). Status is not started.
- **Prerequisites, scope and tasks.** Requires Phase 2 screen mapping and secured application access. Under proposed `tests/team/accessibility/`, automate authenticated screen mapping and full `@axe-core/playwright` scans. Run Lighthouse Accessibility, Best Practices and SEO through an authenticated setup. Check final route, screen landmark and auth state. Preserve raw reports and record deduplicated elements, impact, severity, root cause, risk and proposed fix. Implement one approved fix in the MIS with A or in team-owned HTML and rerun both tools under matched conditions. B receives genuine findings for triage.
- **Verification, evidence and acceptance.** Use pinned Lighthouse and Playwright/axe tooling, compare matched route, state, build and browser conditions. E-A11Y-01 through E-A11Y-03 record coverage, original before/after reports and change. Acceptance requires valid scans for every mapped screen and an actual before/after comparison.
- **Stop, manual action and commit.** Mark scans of unintended or unauthenticated screens invalid. Seek approval for shared changes and use manual authenticated DevTools only when required (MA-06). Proposed `test(area3): audit and improve screen accessibility` with the reviewed fix scope.

## Phase 6 — defensive security

- **Objective and IDs.** Verify local access control, review controls and audit dependencies (S06, C07–C09, F02). Status is not started.
- **Prerequisites, scope and tasks.** Use isolated local synthetic data, two verified accounts, agreed access expectations and secured 1.2/1.3. Document in-scope routes and data. Propose admin owner read, admin W1 and W2 writes, vet directory read and vet owner denial, then verify at least four approved decisions including both outcomes. Use Playwright and corroborate actual backend authorization. Pass both ordinary workflow runs through passive-only ZAP. Review at least two applicable controls, for example server-side role checks and authentication/credential transport configuration. Run a pinned open-source dependency audit and record components, versions, advisory date, coverage, evidence, impact, severity and remediation. A corroborates source/configuration and B triages verified findings.
- **Paths and verification.** Proposed `tests/team/security/` and `docs/member-c/evidence/security/`. Verify proxy mode and both authorized workflow records, sanitized backend statuses and audit inventory. E-SEC-01 through E-SEC-03 capture the results. Acceptance requires at least four real decisions across two roles with allow/deny, both workflows in passive evidence, two reviewed controls and the dependency audit.
- **Stop, manual action and commit.** Stop capture if the proxy mode, local scope or credential handling is wrong. Manual installs or proxy setup apply only as needed (MA-04, MA-06). Proposed `test(area3): assess local workflow security`.

## Phase 7 — performance

- **Objective and IDs.** Measure one workflow operation against predeclared limits (C10, C11, M04). Status is not started.
- **Prerequisites, scope and tasks.** Choose a representative W1/W2 operation and justify it. Version the p95 latency and unexpected failure limits and workload definitions before measured execution. Agree with A on any release criterion. Under proposed `tests/team/performance/`, use one k6 OSS script. Run 1 VU twice and at least 5 VUs twice, each with at least 60 measured seconds at target. Reset to identical fixture state, hold build/machine/script constant and record p95 milliseconds, completed requests per second and unexpected failure percentage per run.
- **Verification, evidence and acceptance.** Use `k6 version`, `k6 inspect` and an unmeasured smoke before the four `k6 run` executions. Check target durations, run reset/readiness and raw structured output. E-PERF-01 through E-PERF-05 capture predeclared protocol and four runs. Acceptance requires comparable measurements, threshold comparison and limitations, including failures if observed.
- **Stop, manual action and commit.** Pause measurement for missing limits, nonrepresentative request mix or uncontrolled run conditions. Student arranges exclusive machine time if needed (MA-08). Proposed `test(area3): measure workflow performance with k6`.

## Phase 8 — failure and recovery

- **Objective and IDs.** Verify controlled failure and retry of one real workflow write (C12, M10). Status is not started.
- **Prerequisites, scope and tasks.** Agree with A on write, failure point, test profile, isolated datasource and CI selection. Use proposed `src/test/java/org/springframework/samples/petclinic/teamrecovery/`. Establish starting state, cause a controlled dependency failure before completion, verify no partial/duplicate rows via fresh reads outside the failed transaction, restore dependency, retry and assert exactly one intended persisted row and correct association. Preserve A's existing tests.
- **Verification, evidence and acceptance.** After agreeing on the test class, use the wrapper with explicit class selection, check nonzero execution and actual profile, and retain E-REC-01 with three state snapshots and raw results. Accept a reproducible failure and successful recovery with independent proof. Stop if the fault is not observed, the intended database is unverified or isolation fails. Student supplies review and any approved infrastructure access (MA-05, MA-10). Proposed `test(area3): verify workflow write recovery`.

## Phase 9 — integration, reporting and submission

- **Objective and IDs.** Demonstrate all test levels and gates, consolidate outcomes and prepare the final group package (S02, M03–M13, F01–F05). Status is not started.
- **Prerequisites, scope and tasks.** Work with A/B on explicit nonempty unit, API/integration, browser and recovery test execution, Sonar and mutation in PR CI. Preserve configured JaCoCo/PIT/Sonar gate expectations and enforce failure propagation. Secure actual failed-before/passed-after fix PR, blocked PR and protection evidence through separate approvals. Merge evidence into canonical traceability and risk/defect records. Finalize weekly reports, GQM and effort variance. Record tested/untested scope, deviations, open defects, residual risks and at least three criteria actuals versus targets with a release or hold recommendation. Complete personal checks, viva rehearsal and archive inspection.
- **Paths and verification.** A owns approved changes in `.github/workflows/quality-gate.yml`. Proposed `docs/test-management/COMPLETION_REPORT.md`, final PDF and ZIP with `.git`. Compare configuration/logs, real PR status and reports (E-CI-01, E-CI-02). Inspect release evidence and a clean extraction (E-MGT-03, E-MGT-04, E-SUB-01, E-SUB-02, E-SUB-03). Verify public GitHub link, exact group filename, history, clean setup/reset, actual rerun, individual contributions, AI disclosure and private-file exclusion.
- **Stop, manual action and commit.** Flag missing mandatory evidence and failed release checks in the completion report. Student handles approvals, access and final package/viva (MA-02, MA-10, MA-11). Coordinate CI commit with A. Proposed Member C reporting commit `docs(area3): complete release evidence and submission records`.

Update estimates before work, log actual person-hours as incurred, and maintain weekly GQM and control actions throughout Phases 1–9. [Effort log](EFFORT_LOG.md) · [Weekly reporting](../test-management/WEEKLY_PROGRESS_TEMPLATE.md).

Phase 2 resumes after the student reviews and publishes Phase 1 and separately authorizes reconciliation. Review and synchronize the latest master, inspect the actual UC-3/UC-4 implementations, and adopt Member B’s canonical requirements and RTM without duplication. Confirm the distinguishable UC-5/UC-6 workflows and new oracles against the shared test basis. [Area 2 handover](PHASE_1_3_RESULTS.md#member-b-area-2-completion).
