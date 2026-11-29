# Member C handover

## Current checkpoint

The student manually published all seven Phase 3/4 contributions from `c895f22e69b25a8a0bfd209fd1f7dcaae0481028` to `aea2c1f990318285bf4fbf2cabd940a8580868b4`. At Phase 5/6 closeout entry, local, tracking and hosted feature tips matched `aea2c1f990318285bf4fbf2cabd940a8580868b4` with zero ahead/behind, 23 original contributions and both recovery stashes (`657f7d81f422f5c64f87528996238cd5f15af8e7`, `37aa721162eab784e45ad200a51805f8ed5de118`). ChatGPT passed the independent supplied-artifact review (`phase56-independent-review.zip`, 159 manifest-matched entries), Muhammad Huzaima Malik confirmed personal review, and Antigravity completed static closeout and the ten authorized local commits using `Muhammad Huzaima Malik <i243014@isb.nu.edu.pk>` (`huzaimamalik` verified via GitHub API) without modifying reviewed technical sources or rerunning suites. [History and exact authorized paths](COMMIT_LOG.md).

| Scope | Result on 29 November 2026 (Asia/Karachi) |
| --- | --- |
| Phases 3 and 4 | All ten C browser flows and both usability tasks passed. The independent review and student review are recorded. Antigravity completed the historical closeout after Codex's implementation. The student published the seven contributions. [Historical journal](PHASE_3_4_EXECUTION_JOURNAL.md) |
| Phase 5 | Six authenticated screen states across UC-1 through UC-6 (Lighthouse A/BP/SEO: Add Pet 100/100/91, New Visit empty 96/100/91, Edit Pet 94/100/91, Owner Information 96/100/91 [snapshot 95/100/80], Filtered Owners 96/100/91 [snapshot 96/100/80], New Visit populated 100/100/91). Owned HTML demonstration corrected `for="typeId"` to `for="type1"` (86/100/100 to 100/100/100; axe critical `label` 1 to 0). PetClinic findings remain open. C05/C06 passed within scope. [Phase 5 results](PHASE_5_RESULTS.md) |
| Phase 6 | Five Playwright role decisions passed in 10.872 s (`roles-03`; `roles-01` and `roles-02` failures retained). Safe-mode loopback ZAP 2.17.0 recorded W1/W2 HTTP 201 (messages 70 and 76), zero passive queue twice, 26 scoped alert records (9 names) and 3 corroborated controls. Dependency-Check 13.0.0 public bulk-feed audit (29 Nov 2026 06:00:05 Asia/Karachi) checked 75 entries and reported 3 unique DOMPurify 3.4.16 advisories in Swagger UI 5.34.0 (OSS Index unavailable). npm 11.19.1 audited 569 Angular dependencies with 0 advisories. C07/C08/C09 passed within scope. [Phase 6 results](PHASE_6_RESULTS.md) |
| Evidence and runtime | H2, Angular, demo server and ZAP are stopped. Working evidence and verified external copies are linked in the [evidence register](EVIDENCE_REGISTER.md#phase-5-and-phase-6-private-preservation). The cumulative Word report has nine visually reviewed pages and the four original embedded PNGs; `phase56-reviewed.docx` (`fce2bbb1f7d045fed80071f9e0600efdcf20cfebd26f7ca0311d9d602dd56a20`) and the closeout Word update are preserved privately. |
| Review, commits and screenshots | Independent review and student personal review passed. Ten local contribution commits completed (33 total original Member C contributions, 10 ahead / 0 behind published `aea2c1f`). Manual publication and A3-F05 through A3-F13 remain pending. [AI use](AI_USE_RECORD.md) · [Screenshot register](SCREENSHOT_REGISTER.md) · [Manual actions](MANUAL_ACTIONS.md) |
| Remaining team scope | EC3 stays HOLD for open defects #9 and #10 (not fixed here; require team coordination). A's UC-2 E3 reachability, B's API-only rejections and source-only UC-3 E3, 26.0/28.1 s timing attribution, duplicate Pet POSTs, mixed-level CI integration, storage durability interpretation, registration evidence and student attended effort remain open. |

## Phase 7 and Phase 8 continuation (fresh Codex session handover)

Start the next authorized phase in a fresh Codex session after confirming manual publication of the ten Phase 5/6 commits (or verifying whether local HEAD still sits 10 ahead of `aea2c1f990318285bf4fbf2cabd940a8580868b4` if unpublished). Phase 7 and Phase 8 remain **unstarted**.

- **Published baseline and pending publication.** Published Phase 3/4 feature tip is `aea2c1f990318285bf4fbf2cabd940a8580868b4` on `feat/area3-24i-3014` (`origin` `https://github.com/EimanW/sqe-petclinic-project.git`). Ten Phase 5/6 local commits are completed locally; verify local, tracking and hosted refs before starting Phase 7 (`MA-02` in [Manual actions](MANUAL_ACTIONS.md#phase-5-and-phase-6-review-figures-and-manual-publication-preflight)).
- **Accessibility and security results.** Phase 5: 6 authenticated states, 4 deduplicated MIS accessibility findings + 1 SEO observation + 3 incomplete contrast manual checks, owned HTML demo 86→100 Accessibility / 1→0 critical `label` violation (MIS open). Phase 6: 5 role decisions in 10.872 s (`OWNER_ADMIN` 200/200, Pet 16 201, Visit 7 201; `VET_ADMIN` 403/403), passive ZAP Safe-mode 26 alerts / 9 names / 3 controls, Dependency-Check 75 entries / 3 DOMPurify 3.4.16 CVEs, npm audit 569 deps / 0 advisories.
- **Exact tool and runtime versions.** Windows x64, PowerShell 5.1, Git 2.51.2, Microsoft OpenJDK 21.0.12.1, Maven Wrapper 3.3.4 / Maven 3.10.0, Spring Boot 4.2.0, portable Node 24.22.3 / npm 11.19.1, Angular 22.3.0 (`9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`), TypeScript 6.0.3, Playwright 1.65.1, Chromium 159.0.8154.6 (build 1255), Lighthouse 13.6.0, axe-core 4.14.1, Puppeteer Core 25.19.0, ZAP 2.17.0, Dependency-Check Maven 13.0.0. k6 is **not** installed yet.
- **Existing evidence locations.** Working dirs: `target/member-c-phase13/`, `target/member-c-phase34-20261129-033131-148/`, `target/member-c-phase56-20261129/`. External private backups: `D:\SQE-Project\Private-Evidence-Backup\phase56-20261129\` (164 manifest entries, `phase56-independent-review.zip`, `phase56-closeout-review.zip`, `report\phase56-reviewed.docx`), plus 497 historical Phase 1 files and 258 Phase 3/4 entries. Original PNGs: `D:\SQE-Project\Area3-Manual-Screenshots\` (`A3-F01`–`A3-F04`). Cumulative Word report: `D:\SQE-Project\reports\i243014_HuzaimaMalik_sqe-project.docx`. Both recovery stashes (`657f7d81...`, `37aa7211...`) remain intact.
- **Nine deferred screenshots.** `A3-F05` through `A3-F13` remain pending student capture and insertion using the saved report/trace reopening commands in the [screenshot register](SCREENSHOT_REGISTER.md#phase-3-and-phase-4-deferred-figures).
- **Phase 7 performance prerequisites (C10, C11, M04, E-PERF-01–05).** Acquire and verify k6 OSS only under Phase 7 authorization; reserve a quiet comparable run window (`MA-08`). **Mandatory gate:** Select and document the operation (proposed: Book Visit `POST`) and obtain explicit approval of per-workload p95 latency and unexpected failure rate thresholds (provisional proposal: 500 ms for 1 VU, 750 ms for 5 VUs, <1% unexpected failures) *before* executing the four comparable ≥60 s measured k6 runs (2×1 VU, 2×≥5 VUs) with identical seed/W1 Pet reset, machine and script.
- **Phase 8 recovery prerequisites (C12, M10, E-REC-01).** Coordinate with Member A on the isolated Spring integration test location, profile/datasource, deterministic pre-commit dependency fault and non-interfering CI selection; preserve A's existing suites. Verify initial baseline state, inject fault, verify zero partial/duplicate rows via fresh read outside the failed transaction, restore dependency, recheck baseline, retry once and assert **exactly one intended persisted record** under the original Owner. Retain all four state snapshots and raw output. Clarify instructor storage durability expectation (`MA-09`) and account for B's duplicate identical-POST finding.
- **Existing defects and release HOLD.** Defects #9 and #10 remain open (not fixed in Phase 5/6 closeout; require separate team-coordinated backend fix and regression). EC3 remains unmet; overall release stays **HOLD**.
- **Student Git identity and agent attribution.** Commits must use `Muhammad Huzaima Malik <i243014@isb.nu.edu.pk>` with authenticated HTTPS account `huzaimamalik` (never AI Git identities or co-author trailers). Historical attribution: Codex performed Phase 0–2, Phase 3/4 implementation/execution, and Phase 5/6 implementation/execution; ChatGPT performed supplied-artifact independent reviews; Antigravity performed historical Phase 3/4 closeout resumption and Phase 5/6 static closeout/ten-commit work; Muhammad Huzaima Malik performed personal reviews, manual screenshots A3-F01–F04, merges/stash restores, and manual Git publication.

## Historical Phase 2 local closeout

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

## Historical Phase 2 plan for Phase 3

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

## Historical Phase 2 publication instructions

The student performs a non-force push of `feat/area3-24i-3014` after checking the origin push URL, final HEAD and three commits' identity, the HTTPS GitHub account, and the known hosted feature tip. Verify hosted, tracking and local refs after push. Record the outcome and obtain explicit Phase 3 authorization for a fresh session. [Manual actions](MANUAL_ACTIONS.md) · [Completed review scope](AI_USE_RECORD.md#phase-1-publication-and-phase-2-design-review).
