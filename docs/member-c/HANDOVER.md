# Member C handover

## Phase 2 local closeout

| Item | State on 29 November 2026 (Asia/Karachi) |
| --- | --- |
| Scope | Phase 2 design and documentation are complete. Independent ChatGPT review passed within the supplied-artifact scope. The student confirmed personal review on 29 November 2026 (Asia/Karachi) and authorized three local contributions. Manual publication is pending. Phase 3 awaits separate authorization. [Progress](PROGRESS.md) · [Authority](PROJECT_CONTRACT.md). |
| Branch and publication | Workspace is `D:\SQE-Project\sqe-petclinic-project` on `feat/area3-24i-3014` tracking its corresponding origin branch, `https://github.com/EimanW/sqe-petclinic-project.git`. Phase 1 was manually pushed. Entry HEAD, tracking and hosted tips were `9840ba6c29f04a01b18457ebc3f34b76db17d9ff`, zero ahead/behind and clean. |
| Exact integration | Authorized PR #17 master object `0adb83254f73649d5359216683ef5ab38e4531e8`. Local sync `6b99e9dd17dc4ba4376a7e2b25e46004835c60f8`, with first parent `9840ba6c29f04a01b18457ebc3f34b76db17d9ff` and second parent `0adb83254f73649d5359216683ef5ab38e4531e8`. It introduced 19 reviewed Area 2 files. Hosted PR and GitHub Actions quality-gate and SonarCloud succeeded. At closeout entry, four commits ahead of origin tracking and zero behind. The 13 published C contributions and four previous synchronization commits remain ancestors. The three closeout contributions bring the count to 16 originals and seven commits ahead of the published tip. [Commit history](COMMIT_LOG.md) · [PR #17](https://github.com/EimanW/sqe-petclinic-project/pull/17). |
| Identity and index | Configured, effective, and actual merge author/committer are Muhammad Huzaima Malik (`i243014@isb.nu.edu.pk`). The HTTPS credential separately authenticated to GitHub as `huzaimamalik` at closeout. The student repeats that check before manual publication. The approved local closeout ends with an empty index and clean worktree. |
| Canonical basis | B owns FR-1–FR-10, BR-1–BR-4, canonical [RTM](../test-management/traceability_matrix.md) and [RCA](../test-management/defect_management_rca.md). A owns Appendix B risk/release definitions. A/B documented 23 use-case flows plus one role smoke. 22 use-case tests and one smoke exist. B's E3 in UC-3 is source-only. [Inventory, source and counts](PHASE_2_TEST_BASIS.md). |
| Reports and release | [Cumulative Markdown](AREA_3_REPORT.md), cumulative Word in the sibling reports directory, and four unchanged original figures. Phase 1's six-page Word approval and technical review are separate. Phase 2 independent review covered the reviewed Word hash and all four embedded PNGs. Only the review-status sentence changed afterward, with separate six-page validation. EC3 stays HOLD because #9 and #10 remain open. [Figure verification and report metadata](SCREENSHOT_REGISTER.md) · [Test plan](../test-management/TEST_PLAN.md#canonical-exit-criteria). |
| Preservation | Both recovery stashes `657f7d81f422f5c64f87528996238cd5f15af8e7` and `37aa721162eab784e45ad200a51805f8ed5de118` remain. The four historical evidence scopes total 497 previously verified files. The Phase 1 Word backup and exact Phase 2 prompt are retained privately. [Evidence and backup](EVIDENCE_REGISTER.md#phase-2-private-preservation) · [Prompt and AI provenance](AI_USE_RECORD.md#phase-1-publication-and-phase-2-design-review). |
| Open inputs | Genuine attended effort and BSE-5A registration/date evidence. A's actual effort and PR #16 UC-2 E3 trace reachability, B's original browser run timing, and the instructor's durability interpretation or disputed rule eligibility if applicable remain open. [Manual actions](MANUAL_ACTIONS.md) · [Effort](EFFORT_LOG.md). |

## Execution and Phase 3 continuation

Complete each authorized numbered phase from Phase 2 onward in one session and consolidate findings at the phase boundary. Routine implementation decisions can proceed in scope. Continue independent work if an issue affects only one deliverable. Verify the exact workspace, author and committer identity, ancestry, state and authority in the next fresh session. Read the [README](README.md), [contract](PROJECT_CONTRACT.md), [plan](IMPLEMENTATION_PLAN.md) and [checklist](REQUIREMENTS_CHECKLIST.md).

The next session must have the reviewed Phase 2 outcome and separate authorization for Phase 3. Treat review, staging, commits, publication and phase start as distinct authorizations. After resolving the preceding checkpoint status, implement `e2e/tests/uc5-uc6.spec.ts` with the ten titled flows. Use Microsoft Java 21, the existing secured `h2,spring-data-jpa` backend and fresh seed, common Angular `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe` on proxy 4200, portable Node 24.22.3 and the existing Playwright 1.65.1 / Chromium 1255. Private destinations, credential handling, form readiness, exact discovery and execution commands are in the [assessment plan](AREA_3_ASSESSMENT_PLAN.md#phase-3-browser-implementation). Use the [flow oracles and fixture data](UC5_UC6_SPECIFICATIONS.md). Capture E-UC-03/04 only from genuine execution. In UC-5 main, click Add New Pet after selecting the intended Owner and wait for the Add Pet form to show the same read-only Owner. Keep ten tests. A/B's hybrid and API-only cases, B's 26.0 s and 28.1 s reports, and A's UC-2 E3 assertion reachability remain team evidence limitations and do not gate the scoped C work. Supply any necessary manual screenshot instructions only after actual results. The wider assessment design is already mapped for Phases 4–8.

## Proposed contribution commits

The student authorized these exact paths across three local commits. The synchronization is a separate merge commit. The external Word report, originals, backups and prompt stay private.

### 1 docs(area3) specify Owner lookup and pre-booking browser flows

Commit `6b395cc22cda4de5a38cf3296e45aee103975b29` finalizes the canonical test basis, A/B inventory, ten C oracles and implementation/evidence plan. Verify source paths, flow/title counts, fixture independence and acceptance mapping.

```text
docs/member-c/PHASE_2_TEST_BASIS.md
docs/member-c/UC5_UC6_SPECIFICATIONS.md
docs/member-c/AREA_3_ASSESSMENT_PLAN.md
```

### 2 docs(test-management) map planned Area 3 coverage and update controls

Commit `1d6f48da3ca5d467bce054f090a2980c60376e51` extends both canonical RTM formats and reconcile the shared plan, metrics and progress. Verify CSV/Markdown field parity, preserved original entries, controlled scope and EC3 HOLD.

```text
docs/test-management/traceability_matrix.csv
docs/test-management/traceability_matrix.md
docs/test-management/TEST_PLAN.md
docs/test-management/GQM_METRICS.md
docs/test-management/WEEKLY_PROGRESS_TEMPLATE.md
```

### 3 docs(area3) update the cumulative report and Phase 2 handover

The commit containing this handover finishes the local series. Its parent is `1d6f48da3ca5d467bce054f090a2980c60376e51`. Capture this commit's SHA from Git and persist it at the next authorized checkpoint. Verify checklist/register IDs, link targets, report/figure parity and exclusion of private artifacts.

```text
docs/member-c/AI_USE_RECORD.md
docs/member-c/AREA_3_REPORT.md
docs/member-c/COMMIT_LOG.md
docs/member-c/DECISIONS.md
docs/member-c/EFFORT_LOG.md
docs/member-c/ENVIRONMENT.md
docs/member-c/EVIDENCE_REGISTER.md
docs/member-c/HANDOVER.md
docs/member-c/IMPLEMENTATION_PLAN.md
docs/member-c/MANUAL_ACTIONS.md
docs/member-c/PHASE_1_3_RESULTS.md
docs/member-c/PROGRESS.md
docs/member-c/PROJECT_CONTRACT.md
docs/member-c/README.md
docs/member-c/REQUIREMENTS_CHECKLIST.md
docs/member-c/SCREENSHOT_REGISTER.md
docs/member-c/VIVA_PREPARATION.md
```

## Manual publication

The student performs a non-force push of `feat/area3-24i-3014` after checking the origin push URL, final HEAD and three commits' identity, the HTTPS GitHub account, and the known hosted feature tip. Verify hosted, tracking and local refs after push. Record the outcome and obtain explicit Phase 3 authorization for a fresh session. [Manual actions](MANUAL_ACTIONS.md) · [Completed review scope](AI_USE_RECORD.md#phase-1-publication-and-phase-2-design-review).
