# Member C handover

## Phase 1 closeout

| Item | State as of 29 November 2026 (Asia/Karachi) |
| --- | --- |
| Scope | Phase 1 technical and report closeout. Phase 2 is unstarted. The student personally reviewed the Phase 1.3 materials, captured all figures and authorized the four local contributions. The reported independent ChatGPT review covered supplied artifacts and the four images. Codex verified the final six-page layout. Student review of the new layout and manual publication are pending. [AI-use record](AI_USE_RECORD.md). |
| Branch and identity | `D:\SQE-Project\sqe-petclinic-project` on `feat/area3-24i-3014`, tracking its matching origin branch. Origin is `https://github.com/EimanW/sqe-petclinic-project.git`. Git author and committer are Muhammad Huzaima Malik (`i243014@isb.nu.edu.pk`). Git Credential Manager’s repository HTTPS credential authenticated to GitHub as `huzaimamalik`. Reconfirm it before the student’s manual push. |
| Local integration and prior publication | Pre-closeout `36ad46317225db739b085d6af8e7e4d98140327a` has parents `5d8f3298aa408128b6959ab48cb1a1933dd38143` and `6767f19cb04bbe04dcc06942c9c7b9209d7d0f02`. Hosted feature and tracking at `c300c4cb2f1a0f85d7619c8ec55576eea6019eb5`. Nine published original contributions and four synchronization merges are preserved, including local integration of PRs #15 and #16. [Commit log](COMMIT_LOG.md). |
| Recovery | Preserve stashes `657f7d81f422f5c64f87528996238cd5f15af8e7` and `37aa721162eab784e45ad200a51805f8ed5de118`. The worktree was restored before this closeout. |
| Environment | Historical frontend `f497b8fd61ec9cb896aa09447263b8872fb233be` and common `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe` are clean detached external sibling checkouts. Use portable Node 24.22.3/npm 11.19.1, secured Maven wrapper with `h2,spring-data-jpa`, fresh seed verification and `start-angular-runtime.ps1 -Mode Proxy -Profile Common`. Ports 4200, 9966 and 9323 were free at closeout. [Startup and runner](ENVIRONMENT.md#phase-13-common-frontend-and-browser-run). |
| Browser results and release | Phase 1.2 returned 1 pass, 1 failure and 3 skips. Initial Phase 1.3 returned 10 passes, 1 unexpected failure and 1 serial skip. Both PR #15 runs passed all 12 selected cases (33.012 s and 30.824 s). PR #16 passed all 12 selected in 33.712 s with exit 0, including the new vetted browser rejection checks. UC-2 E3 was excluded from the 13-case inventory and its later assertions remain unverified. Member A’s separate 15.4 s run reports one expected failure alongside 12 ordinary passes. Defects #9/#10 remain open and Member A’s canonical EC3 keeps release on HOLD. [PR #16 results](PHASE_1_3_RESULTS.md#pr-16-targeted-regression). |
| Area 2 dependency | Hamza’s final Word report and completion note were received. [PR #17](https://github.com/EimanW/sqe-petclinic-project/pull/17) merged to hosted master `0adb83254f73649d5359216683ef5ab38e4531e8` with successful CI. The merge is outside this local feature history. His ten executed browser flows and source-based UC-3 E3 are distinct. [Area 2 results and paths](PHASE_1_3_RESULTS.md#member-b-area-2-completion). |
| Private evidence | Phase 1.2, initial 1.3 and PR #15 backups retain 60, 147 and 190 scoped originals. PR #16 source at `target/member-c-phase13-pr16-20261128-223732/`. The separate backup at `D:\SQE-Project\Private-Evidence-Backup\phase-1.3-closeout-20261129` verifies 100 PR #16 files, excluding the 187-file reproducible Angular cache. [Evidence register](EVIDENCE_REGISTER.md#phase-1-closeout-preservation). |
| Cumulative report | [Area 3 Markdown](AREA_3_REPORT.md) and six-page Word report `D:\SQE-Project\reports\i243014_HuzaimaMalik_sqe-project.docx`. The four originals remain under `D:\SQE-Project\Area3-Manual-Screenshots` with matching backup and embedded-media hashes. [Figure register](SCREENSHOT_REGISTER.md#verified-original-pngs). |

## Local commit continuation

| Order | Authorized subject | Local SHA or continuation |
| ---: | --- | --- |
| 1 | `build(area3): pin the common Angular setup and proxy` | `68cdf908263e311b8a3eb1edf4974eb500dee7f3` |
| 2 | `test(area3): compare secured browser readiness` | `71217791e98205bf4a8caa8ed5a0e51209b2782f` |
| 3 | `docs(area3): record the verified environment and team test basis` | `745637aaec7a4572ae166ed7e28e340c4478eca9` |
| 4 | `docs(area3): initialize the report and checkpoint handover` | Commit identifies itself as the checkpoint HEAD. Record its SHA at the next authorized checkpoint. |

Use `git log -4` and `git rev-parse HEAD` for the actual result after the four commits. After closeout the expected feature is 17 commits ahead of the previously published tip, with 13 original Member C contributions and a clean index and worktree. Record the final checkpoint SHA in the next authorized update without rewriting history. The student controls the push after reviewing both reports and the commit evidence.

## Phase 2 starting point

Start in a fresh authorized session after Phase 1 publication. Verify the hosted feature and review latest master, then synchronize only with separate authorization. Inspect actual UC-3 and UC-4 implementations and reconcile Member B’s canonical requirements, rules and RTM with Member A’s Appendix B and the assignment. Resolve documented retry and no-duplicate expectations. Specify distinct UC-5 and UC-6 cases within W1/W2 with browser-visible and persisted postconditions.

Phases 3–9 cover UC-5/UC-6 Playwright, automated usability, accessibility improvement and matched reruns, defensive security and passive ZAP/dependencies, k6 performance, controlled recovery and final integration/submission. Durable-storage interpretation, complete team browser evidence and shared management actuals are open. Follow the [roadmap](IMPLEMENTATION_PLAN.md) and the [environment](ENVIRONMENT.md). Publication is manual. Any further runtime executions, synchronization or Phase 2 work requires the next authorization.

## Authorized staging list

These are the four exact authorized chunks. Private originals, overlays, frontend checkouts, private prompts, caches and the external Word report stay outside Git.

### 1 `build(area3): pin the common Angular setup and proxy`

```text
scripts/team/setup-angular.ps1
scripts/team/start-angular-runtime.ps1
```

### 2 `test(area3): compare secured browser readiness`

```text
scripts/team/probe-secured-browser.cjs
```

### 3 `docs(area3): record the verified environment and team test basis`

```text
docs/member-c/COMMIT_LOG.md
docs/member-c/evidence/browser/E-UC-01/2026-11-28-pr15-01/execution-summary.md
docs/member-c/evidence/browser/E-UC-01/2026-11-28-pr15-02/execution-summary.md
docs/member-c/evidence/browser/E-UC-01/2026-11-28-pr16-01/execution-summary.md
docs/member-c/DECISIONS.md
docs/member-c/EFFORT_LOG.md
docs/member-c/ENVIRONMENT.md
docs/member-c/IMPLEMENTATION_PLAN.md
docs/member-c/PHASE_1_3_RESULTS.md
docs/member-c/PROJECT_CONTRACT.md
docs/test-management/TEST_PLAN.md
```

The three derived summaries record commands, counts, seed conditions and private-source hashes. The PR #16 summary adds assertion and network proof for the two vet exceptions.

### 4 `docs(area3): initialize the report and checkpoint handover`

```text
docs/member-c/AI_USE_RECORD.md
docs/member-c/AREA_3_REPORT.md
docs/member-c/EVIDENCE_REGISTER.md
docs/member-c/HANDOVER.md
docs/member-c/MANUAL_ACTIONS.md
docs/member-c/PROGRESS.md
docs/member-c/README.md
docs/member-c/REQUIREMENTS_CHECKLIST.md
docs/member-c/SCREENSHOT_REGISTER.md
docs/member-c/VIVA_PREPARATION.md
```

See the published `c300c4c` version of this handover for the historical Phase 1.2 staging paths.
