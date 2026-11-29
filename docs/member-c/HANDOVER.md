# Member C handover

## Phase 9A integration checkpoint

The student published both screenshot closeout commits, 4455652326613828bcbb5c401cef30bf8900132b and 8921fd2a59147f28a85b5388fc3a5f4a95fec122. Git verified the starting feature tracking and hosted heads matched 8921fd2, with 46 original non-merge Member C contributions and an empty index and worktree. The one authorized synchronization merge, 4e4bd3c20cf53f6a09b453f5db0d87323e1e0cdf, incorporates verified master e245b0af24e321385e0cfde72005d9520edd0baf. Both historical stashes remain intact. The feature branch is ahead locally by three reachable commits and has an unstaged documentation review set.

The earlier EC3 HOLD is retained in the historical reports. PR #18 corrects the two High ownership defects. The Phase 9A release recommendation remains **HOLD** because the fourth frozen Book Visit run failed the local five-VU latency limit. The integrated gate, regression, report and outstanding coordination evidence are in the [Phase 9A results](PHASE_9_REGRESSION_RESULTS.md), [execution journal](PHASE_9_EXECUTION_JOURNAL.md) and [draft completion report](../test-management/COMPLETION_REPORT.md). The next checkpoint is independent and student review of the consolidated archive and the measured release decision. Contribution staging and final team packaging require later authorization.

## Historical screenshot integration checkpoint

The student published all eleven Phase 7 and Phase 8 contributions at `e09c6ae5944f7bd03cae978eaaaf2f3549dd4528` on `feat/area3-24i-3014` (44 original published Member C contributions, zero ahead/behind `origin/feat/area3-24i-3014`). In a separate manual capture session using preserved Phase 3–8 artifacts without rerunning the application or test suites, Muhammad Huzaima Malik personally captured all thirteen deferred screenshots (`A3-F05` through `A3-F17`), and ChatGPT visually reviewed and approved each screenshot individually. Antigravity verified all 17 original PNGs in `D:\SQE-Project\Area3-Manual-Screenshots\`, preserved the pre-integration 10-page report (`36f579cd6f7a0cf2590d640d7dbf19b449c2fac73a12e3164daf0c1a851e9398`) and byte-identical PNG copies under `D:\SQE-Project\Private-Evidence-Backup\manual-screenshots-20261129\`, embedded all thirteen new PNGs byte-for-byte into `D:\SQE-Project\reports\i243014_HuzaimaMalik_sqe-project.docx` (15 pages, SHA-256 `c05426c9bac90eb6a68d4635181e8a2a0004cec8f1b3862054422538ef526b37`), rendered and visually inspected every page, updated Member C documentation, and assembled `manual-screenshot-integration-review.zip` without staging, committing, pushing or altering technical results. [Screenshot register](SCREENSHOT_REGISTER.md#manual-screenshot-integration-a3-f05-through-a3-f17) · [AI-use record](AI_USE_RECORD.md#manual-screenshot-capture-and-report-integration).

| Checkpoint | Scoped result |
| --- | --- |
| Phase 7 | k6 OSS 2.2.0 ran two 1-VU and two 5-VU, 62-second Book Visit executions. All frozen p95/failure limits passed, with 687/687 independently reconciled Visits (C10/C11 verified within scope). [Performance results](PHASE_7_RESULTS.md) |
| Phase 8 | One selected Add Pet test passed. A real insert rolled back after HTTP 500. Restored state matched before one retry returned 201 and committed Pet 15. The four intended counts are 0, 0, 0 and 1 (C12 verified within isolated H2 lifetime). [Recovery results](PHASE_8_RESULTS.md) |
| Evidence and report | `D:/SQE-Project/Private-Evidence-Backup/manual-screenshots-20261129/` preserves `pre-integration-report.docx` (`36f579cd...`), all 17 original PNGs, `i243014_HuzaimaMalik_sqe-project.pdf` (`e12fc3e4...`, 15 pages), 15 QA page renders and `manual-screenshot-integration-review.zip` (alongside historical `phase78-20261129-120824/`). The cumulative report at `D:/SQE-Project/reports/i243014_HuzaimaMalik_sqe-project.docx` is 15 pages (`c05426c9...`) with all 17 embedded PNGs (`A3-F01`–`A3-F17`) matching byte-for-byte and 0 deferred placeholders. [Register](EVIDENCE_REGISTER.md#manual-screenshot-integration-private-preservation) · [Report](AREA_3_REPORT.md) |
| Service state | Four checkpoint-owned load JVMs and the isolated recovery JVM exited. No checkpoint listener remains on 9966, 4200 or recovery port 60563. No application or test suite was rerun. [Journal](PHASE_7_8_EXECUTION_JOURNAL.md) |
| Status and next action | EC3 **HOLD** for #9/#10. Published HEAD `e09c6ae5944f7bd03cae978eaaaf2f3549dd4528` (44 original published C contributions), with two local documentation closeout contributions pending manual publication (46 total original C contributions, two ahead and zero behind). Phase 9 remains unstarted. [Figure verification](SCREENSHOT_REGISTER.md#manual-screenshot-integration-a3-f05-through-a3-f17) · [Manual actions](MANUAL_ACTIONS.md#manual-screenshot-closeout-publication) |

## Manual screenshot closeout contributions

The published base is `e09c6ae5944f7bd03cae978eaaaf2f3549dd4528`. Both documentation contributions use Muhammad Huzaima Malik as author and committer.

| Commit subject | Paths | Reference |
| --- | ---: | --- |
| docs(area3): reconcile captured figures and assessment evidence | 4 | `4455652326613828bcbb5c401cef30bf8900132b` |
| docs(area3): record report integration and final review handover | 5 | Direct child of the first commit. Resolve its SHA with the command below. |

```powershell
git log --first-parent --grep='^docs(area3): record report integration and final review handover$' --format=%H feat/area3-24i-3014
```

The private `D:\SQE-Project\Private-Evidence-Backup\manual-screenshots-20261129\manual-screenshot-closeout-review.zip` records the full SHAs, committed paths and verification results. [Student publication preflight](MANUAL_ACTIONS.md#manual-screenshot-closeout-publication).

The approved Word file matches the reviewed archive byte-for-byte. Its cached page metadata reports 1, while the approved PDF contains 15 pages and supplies the verified pagination.

## Phase 9 handover recorded before Phase 9A

Phase 9 remains **unstarted** and requires separate authorization before any implementation, integration, or packaging begins.

- **Local state and publication boundary.** Published baseline is `e09c6ae5944f7bd03cae978eaaaf2f3549dd4528` on `feat/area3-24i-3014` (44 original published Member C contributions), with both historical recovery stashes intact and zero unauthorized commits/pushes/merges/rebases. Student Git identity is `Muhammad Huzaima Malik <i243014@isb.nu.edu.pk>` and authenticated GitHub account is `huzaimamalik`. ChatGPT passed the independent supplied-artifact review, and Muhammad Huzaima Malik separately confirmed personal review on 29 November 2026 (Asia/Karachi) and authorized this closeout. Codex verified the live Git state and artifact hashes and created the two local documentation commits. Manual publication remains with the student.
- **Completed Member C assessments and acceptance outcomes.** Phases 1–8 technical assessments are complete within scope (`C01`–`C12` scoped obligations satisfied; `C10`/`C11` local Book Visit limits passed with 687/687 reconciled Visits; `C12` isolated Add Pet rollback and single-replay passed). Overall release recommendation remains **HOLD** because EC3 is unmet for open defects **#9** and **#10**; any fixes require team approval and regression testing.
- **Remaining team-level obligations.** Member A's UC-2 E3 browser assertion reachability, Member B's API-only rejection cases, Member B's source-only UC-3 E3 evidence, attribution of Member B's separately reported 26.0 s vs 28.1 s timings, and the duplicate accepted Pet POST behavior remain open. Team CI integration (`E-CI-01`, `E-CI-02`, nonempty suite selections, Sonar/PIT/JaCoCo gates, and CI inclusion of `MemberCAddPetRecoveryTest`) remains pending.
- **Open findings and evidence gaps.** MIS accessibility findings and three incomplete contrast checks requiring manual evaluation, passive security deployment observations (HTTP/CORS/headers), three unique Swagger UI DOMPurify 3.4.16 advisories and scanner coverage limits, instructor/team storage durability interpretation (`E-ENV-06` / H2 JVM-restart loss), BSE-5A section registration proof (`S02`), and student attended effort (`M02`) remain open.
- **Figures, screenshots and reports.** All seventeen original PNGs (`A3-F01`–`A3-F17`) are preserved byte-for-byte in `D:/SQE-Project/Area3-Manual-Screenshots/` and embedded byte-for-byte in `D:/SQE-Project/reports/i243014_HuzaimaMalik_sqe-project.docx` (15 pages, `c05426c9...`, 0 deferred placeholders remaining). [Screenshot register](SCREENSHOT_REGISTER.md#manual-screenshot-integration-a3-f05-through-a3-f17). Final team report consolidation and submission ZIP packaging belong to Phase 9.
- **AI attribution.** OpenAI Codex implemented and executed Phases 7 and 8; ChatGPT passed the independent supplied-artifact review (`phase78-independent-review.zip`) and subsequently visually reviewed and approved `A3-F05`–`A3-F17` individually; Muhammad Huzaima Malik confirmed Phase 7/8 personal review, published `e09c6ae5944f7bd03cae978eaaaf2f3549dd4528` and personally captured `A3-F05`–`A3-F17`; Antigravity performed Phase 7/8 static closeout, the eleven local commits (`e09c6ae5`), and the subsequent 13-figure screenshot integration, 15-page render verification, documentation reconciliation and `manual-screenshot-integration-review.zip` assembly. [AI-use record](AI_USE_RECORD.md#manual-screenshot-capture-and-report-integration).

## Historical Phase 5 and Phase 6 closeout baseline

The student manually published all seven Phase 3/4 contributions from `c895f22e69b25a8a0bfd209fd1f7dcaae0481028` to `aea2c1f990318285bf4fbf2cabd940a8580868b4`. At Phase 5/6 closeout entry, local, tracking and hosted feature tips matched `aea2c1f990318285bf4fbf2cabd940a8580868b4` with zero ahead/behind, 23 original contributions and both recovery stashes (`657f7d81f422f5c64f87528996238cd5f15af8e7`, `37aa721162eab784e45ad200a51805f8ed5de118`). ChatGPT passed the independent supplied-artifact review (`phase56-independent-review.zip`, 159 manifest-matched entries), Muhammad Huzaima Malik confirmed personal review, and Antigravity completed static closeout and the ten authorized local commits using `Muhammad Huzaima Malik <i243014@isb.nu.edu.pk>` (`huzaimamalik` verified via GitHub API) without modifying reviewed technical sources or rerunning suites. [History and exact authorized paths](COMMIT_LOG.md).

| Scope | Result on 29 November 2026 (Asia/Karachi) |
| --- | --- |
| Phases 3 and 4 | All ten C browser flows and both usability tasks passed. The independent review and student review are recorded. Antigravity completed the historical closeout after Codex's implementation. The student published the seven contributions. [Historical journal](PHASE_3_4_EXECUTION_JOURNAL.md) |
| Phase 5 | Six authenticated screen states across UC-1 through UC-6 (Lighthouse A/BP/SEO: Add Pet 100/100/91, New Visit empty 96/100/91, Edit Pet 94/100/91, Owner Information 96/100/91 [snapshot 95/100/80], Filtered Owners 96/100/91 [snapshot 96/100/80], New Visit populated 100/100/91). Owned HTML demonstration corrected `for="typeId"` to `for="type1"` (86/100/100 to 100/100/100; axe critical `label` 1 to 0). PetClinic findings remain open. C05/C06 passed within scope. [Phase 5 results](PHASE_5_RESULTS.md) |
| Phase 6 | Five Playwright role decisions passed in 10.872 s (`roles-03`; `roles-01` and `roles-02` failures retained). Safe-mode loopback ZAP 2.17.0 recorded W1/W2 HTTP 201 (messages 70 and 76), zero passive queue twice, 26 scoped alert records (9 names) and 3 corroborated controls. Dependency-Check 13.0.0 public bulk-feed audit (29 Nov 2026 06:00:05 Asia/Karachi) checked 75 entries and reported 3 unique DOMPurify 3.4.16 advisories in Swagger UI 5.34.0 (OSS Index unavailable). npm 11.19.1 audited 569 Angular dependencies with 0 advisories. C07/C08/C09 passed within scope. [Phase 6 results](PHASE_6_RESULTS.md) |
| Evidence and runtime | H2, Angular, demo server and ZAP are stopped. Working evidence and verified external copies are linked in the [evidence register](EVIDENCE_REGISTER.md#phase-5-and-phase-6-private-preservation). The cumulative Word report has nine visually reviewed pages and the four original embedded PNGs; `phase56-reviewed.docx` (`fce2bbb1f7d045fed80071f9e0600efdcf20cfebd26f7ca0311d9d602dd56a20`) and the closeout Word update are preserved privately. |
| Review, commits and screenshots | Independent review and student personal review passed. Ten local contribution commits completed (33 total original Member C contributions, 10 ahead / 0 behind published `aea2c1f`). The student subsequently published at the verified Phase 7/8 entry tip. A3-F05 through A3-F13 remain pending. [AI use](AI_USE_RECORD.md) · [Screenshot register](SCREENSHOT_REGISTER.md) · [Manual actions](MANUAL_ACTIONS.md) |
| Remaining team scope | EC3 stays HOLD for open defects #9 and #10 (not fixed here; require team coordination). A's UC-2 E3 reachability, B's API-only rejections and source-only UC-3 E3, 26.0/28.1 s timing attribution, duplicate Pet POSTs, mixed-level CI integration, storage durability interpretation, registration evidence and student attended effort remain open. |

## Authorized Phase 7 and Phase 8 execution record

The implementation scope, exact commands, conditions, failed attempts, verification results and remaining authorization are in the [execution journal](PHASE_7_8_EXECUTION_JOURNAL.md). The prior Phase 5/6 source and both stashes remain preserved. Use the earlier closeout sections only as historical references.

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

## Phase 9 final handover

Member C's independent and personal reviews are complete. The exact approved 20-page Word/PDF pair is installed under `D:/SQE-Project/reports/`. The previous reports and 17 original PNGs remain preserved. Both installed hashes are recorded in the [evidence register](EVIDENCE_REGISTER.md#installed-final-individual-report-and-closeout).

| Readiness area | Verified status | Remaining owner |
| --- | --- | --- |
| Individual assessment | Member C recommends RELEASE for assessed local W1/W2. EC1–EC5 met in scope. The nine-run results include one historical five-VU failure and an accepted repeat. | Muhammad explains the evidence and scope in viva and records actual attended effort. |
| Team decision | A, B and C each reported RELEASE. #8/#13 are GitHub-closed with Medium product risks. | Team records formal acceptance and residual-risk ownership. |
| Member A | The exact latest master passed its configured Java gate. Additional test levels remain absent. | Eiman coordinates the protected-master PR, required checks and final integration, and confirms scope and effort. |
| Member B | PR #19 removes stale API skips and adds both ownership regressions. The updated Area 2 report records 121 passes, zero skips, seven xfails, 28/30 pairs, 10/10 executable UC-3/4 cases and 5.0 h actual. | Hamza supplies attributable post-fix raw reports, explains timing discrepancies, confirms browser-visible E2 assertions and dispositions #8/#13. UC-3 E3 is API-verified. |
| Feature publication | The 46 published original Member C contributions and four final local contributions total 50. PR #19 overlaps both RTM formats. The closeout reconciles both members’ evidence in the two formats. The private package records the refs, integration check and exact contribution history. | Muhammad runs the secure preflight and non-force feature push. Eiman coordinates the subsequent PR. |
| Final submission | Registration/uniqueness and dated five-day evidence, agreed storage interpretation, remaining original prompts and comparable actual effort remain open. | Team confirms those items, rehearses viva and checks the combined report and repository ZIP including `.git`, public access, filenames and clean extraction. |

[Manual publication and team actions](MANUAL_ACTIONS.md#final-student-and-team-actions) · [Area 2 evidence](PHASE_9_REGRESSION_RESULTS.md#member-b-post-fix-regression-and-hosted-verification).
