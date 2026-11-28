# Area 3 Software Quality Engineering Report

**Muhammad Huzaima Malik · 24I-3014 · BSE-5A**

SE3002 · Member C · Phase 1 finalization · 29 November 2026

The secured Spring PetClinic REST and common Angular pairing supports Add Pet and Book Visit. After PR #15, two fresh-seed runs passed their 12 selected cases. PR #16 added browser-visible vet rejection checks and the final independent selection passed 12 cases in 33.712 s. Release remains **HOLD** under EC3. [PR #16 targeted regression](PHASE_1_3_RESULTS.md#pr-16-targeted-regression).

## 1 System and scope

The system under test is the Owners/Pets module of the team's Spring PetClinic REST repository and the official upstream Spring PetClinic Angular frontend. Team backend baseline is `220f4ba8e92cec9ad1faa03324723a3e9da63d95`. The initial Phase 1.3 backend was `58b2c7c`. The PR #15 reruns used `5d8f329`. PR #16 verification used `36ad46317225db739b085d6af8e7e4d98140327a`. The [repository audit](REPOSITORY_AUDIT.md) records the upstream, licences, request flow and storage model.

| Workflow | Starting state and actor | Action and expected outcome |
| --- | --- | --- |
| W1 Add Pet | An existing synthetic Owner and an Owner administrator | Submit valid Pet details. The response is 201, and the new Pet appears under the Owner and is independently readable. |
| W2 Book Visit | The Pet created in W1 is associated with that Owner | Submit valid Visit details from the Pet's form. The response is 201, and the Visit appears in the same Pet's history and is independently readable. |

The shared Pet ID links W1 and W2. FR-2/FR-3 cover creation and validation, FR-6/FR-7 cover Visit creation, and FR-1/FR-4/FR-8 cover independent reads and history. FR-9 applies to Owner administrator and vet-only access. P1, P2, P3, P4, P6 and P7 inform the environment checks and planned use cases. [Requirements and rule reconciliation](PHASE_1_3_RESULTS.md#team-test-basis).

## 2 Environment and reproducible setup

| Checkpoint | Frontend and tools | Executed result |
| --- | --- | --- |
| 1.1 | `f497b8fd61ec9cb896aa09447263b8872fb233be`, Angular core/CLI 22.1.0, TypeScript 6.0.3, portable Node 24.22.3/npm 11.19.1 | Exact detached checkout, locked install and default build exited 0. Installed 522 packages in 217.09 s. Build took 15.17 s elapsed. Manifest and lock remained identical. E-ENV-02. |
| 1.2 | Same historical frontend. Team backend `668a371cf4a180b2b6f9c868e14935df477177b2`, secured H2, Playwright 1.65.1 and Chromium 1255 | Direct browser origin hit 401 and CORS failures. Same-origin proxy carried authenticated reads and writes. The verified JVM restart restored the seed and removed a synthetic marker. E-ENV-03–05. |
| 1.3 | `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`, Angular core/CLI 22.3.0, TypeScript 6.0.3, portable Node 24.22.3/npm 11.19.1 | `npm ci` and `npm run build` exited 0. Installed 423 packages. Bundle generation took 13.245 s. Both package files retained their SHA-256. Node 26.13.1/npm 11.20.0 ran, but the project's own `24.x` engine rejected that major. E-UC-01. |

Run the existing Maven wrapper with `h2,spring-data-jpa` and bind to `127.0.0.1:9966`. Verify the seed with `verify-secured-h2.ps1 -Stage Seed`, using the synthetic roles. Start Angular on `127.0.0.1:4200` with `start-angular-runtime.ps1 -Mode Proxy`. The helper applies the relative API base to both environment files in a disposable tree. The canonical Playwright package is `e2e/`. [Exact setup and runner commands](ENVIRONMENT.md#phase-13-common-frontend-and-browser-run).

Figures A3-F01 to A3-F03 were captured during a separate student-operated manual session on 29 November 2026 (Asia/Karachi), with backend `36ad46317225db739b085d6af8e7e4d98140327a` and frontend `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`. The [figure register](SCREENSHOT_REGISTER.md) records provenance and the original PNG hashes.

**Figure A3-F01.** Owner Information displays George Franklin and the seeded Pet Leo through the secured Angular proxy.

## 3 Use cases and Playwright automation

The Phase 1.2 Member C probe saved Pet 15 and Visit 5 with HTTP 201 and verified the associations independently. Owner detail remained stale, so the probe verified the Pet on Owner Search and used the verified Pet's Visit form and its Previous Visits table. The historical teammate suite ended with 1 ordinary pass, 1 unexpected failure and 3 serial skips in 9.012 s (exit 1). Its Add Pet assertion saw a blank Owner after GET 200. [Phase 1.2 results](PHASE_1_2_RESULTS.md).

In Phase 1.3 the read-only probe found George Franklin on Owner detail and in Add Pet before input. The same probe against the historical frontend left both fields blank after GET 200 and five-second waits. Both runs used fresh H2 seeds and the same backend revision, Node and Chromium. The normal workflow probe saved Pet 17 and Visit 8 through the visible forms. Both writes returned 201, direct GETs matched the saved fields, IDs and associations, and Owner detail displayed both records. [Readiness and readbacks](PHASE_1_3_RESULTS.md#secured-runtime-and-readiness).

| Run | Evidence and outcome |
| --- | --- |
| Member C initial Phase 1.3 | 13 inventoried, 12 selected. 10 ordinary passes, 1 unexpected failure, 1 serial skip, zero expected failures and unexpected passes. 40.175 s, exit 1. |
| Member A summary | Separate reported run of 16.0 s. 12 ordinary passes and one expected failure for #9. |
| Member A Word report | Separate reported run of 17.7 s. 12 ordinary passes and one expected failure for #9. |
| Member A PR #15 summary | 13.4 s. The runner reported 13 passes, including 12 ordinary passes and one expected failure. One checked-in summary available. |
| Member C PR #15 run 1 | 13 inventoried, 12 selected. 12 ordinary passes, 0 unexpected failures, 0 expected failures, 0 unexpected passes and 0 skips in 33.012 s, exit 0. |
| Member C PR #15 run 2 | 13 inventoried, 12 selected. 12 ordinary passes, 0 unexpected failures, 0 expected failures, 0 unexpected passes and 0 skips in 30.824 s, exit 0. |
| Member A PR #16 summary | 15.4 s. 12 ordinary passes and one expected failure out of 13 runner-reported passes. |
| Member C PR #16 regression | 13 inventoried, 12 executed and passed. No failures, unexpected passes or skips among the selection. UC-2 E3 excluded. 33.712 s, exit 0. |

The initial UC-2 E1 run confirmed disabled submission with a blank description, then failed to return to Owner detail after Back. The unchanged-state assertion was unreached and UC-2 E2 skipped. Eiman's PR #15 waits for the Owner on Owner detail and waits for both the Pet and Owner on New Visit. The earlier Owner rendering limitation was a difference between frontend revisions. The later Back failure was consistent with an asynchronous Owner readiness race on the common frontend. No specific package or source change has been isolated for the historical rendering problem.

The independent Phase 1.3 selections used fresh secured H2 seeds and excluded UC-2 E3 from the 13-case inventory. Its oracle requires 404 and unchanged Visit history. Eiman's PR #16 places browser absence checks after hard state assertions. The teammate summary gives only the expected-failure result. Her earlier report records 201 and a booked Visit. Independent E3 assertion reachability remains unverified. [PR #16 targeted regression](PHASE_1_3_RESULTS.md#pr-16-targeted-regression).

In PR #16, UC-1 E3 and UC-2 E2 passed their visible banner and exception-string checks in separate vet contexts. UC-1 E3 left George Franklin absent from the Owner field and the attempted Pet absent from storage. UC-2 E2 showed New Visit without the protected Pet and verified an unchanged Visit count. Both direct writes returned 403. [Derived assertion evidence](evidence/browser/E-UC-01/2026-11-28-pr16-01/execution-summary.md).

A3-F02 documents form readiness at capture time. A3-F03 shows the manual Pet `Area3-Manual-01` and the 29 November Visit entered in the same manual session.

**Figure A3-F02.** The Add Pet form displays the selected Owner before any Pet fields are edited.

**Figure A3-F03.** Owner Information displays the synthetic Pet and its newly booked Visit after W1 and W2.

The student captured A3-F04 on 29 November from the existing 28 November automated PR #16 report. The screenshot covers the 12 selected cases out of 13 inventoried.

**Figure A3-F04.** Chromium execution results for the 12 selected cases following PR #16 integration.

## 4 Automated usability testing

Pending. The runtime probes establish navigation and successful submission. The assessed error-correction and keyboard task tests are pending.

## 5 Accessibility assessment and improvement

Pending. Key-screen Lighthouse and axe-core scans, remediation and matched before/after evidence are due in Phase 5.

## 6 Security assessment

The environment smoke verified anonymous Owner GET 401, admin Owner GET 200, vet directory GET 200 and vet Owner GET 403 directly and through the same-origin proxy. Chromium verified vet Owner Search returned 403 with zero matching Owner links. These checks support P1 and FR-9. The assessed access matrix, passive scan and dependency evidence remain pending.

## 7 Performance and load testing

Pending. Set the operation, p95 ceiling, unexpected-failure rate and workload protocol before measuring.

## 8 Failure and recovery testing

Phase 1.2 confirmed an H2 marker returned HTTP 201, could be independently read, and returned 404 on the fresh JVM with the original seed restored. The controlled pre-commit failure and exactly-once retry exercise, and the instructor's storage durability interpretation, are pending.

## 9 Defects and findings

| Finding | Expected and observed outcome | Impact and verification |
| --- | --- | --- |
| Historical Owner rendering | GET 200 should populate Owner detail and the Add Pet owner field. The Phase 1.2 UI could stay blank. | Blocked the historic browser suite before W1 save (P6/P7). Common pin rendered without typing and later displayed both new records. |
| UC-2 E1 Back navigation | With description blank, Add Visit stays disabled. Back should return to Owner 1. The initial run timed out on New Visit. | The failure prevented state readback and skipped UC-2 E2. PR #15 adds rendered Owner readiness checks. The two fresh-seed executions are reported in §3. |
| Shared-record integrity | An invalid Owner–Pet association should be rejected with HTTP 404 and storage should stay unchanged. | Defects #9 and #10 remain open (High, P3/P4). The expected-failure annotation and backend source support #9. Independent E3 status and history are unavailable. EC3 remains unmet. |

## 10 Tools and versions

Windows x64, PowerShell 5.1, Git for Windows 2.51.2, Microsoft OpenJDK 21.0.12.1, Maven Wrapper 3.3.4/Maven 3.10.0, Spring Boot 4.2.0, Node 24.22.3/npm 11.19.1, Angular 22.3.0, TypeScript 6.0.3, Playwright 1.65.1 and Chromium 159.0.8154.6 build 1255. Pin validation and digests appear with the [Phase 1.3 results](PHASE_1_3_RESULTS.md#frontend-and-toolchain).

## 11 AI use record

OpenAI Codex assisted with revision verification, private evidence backups, controlled regression execution, trace review and report updates. Member A authored the readiness and rejection changes. The student performed the merges and stash restores. On 29 November 2026, the student confirmed personal review of Phase 1.3 and captured the four original figures. The student reported a passing independent ChatGPT review of the supplied materials and visual approval of the screenshots. Codex performed the local finalization checks. Student review of this final layout is pending before publication. [AI-use record](AI_USE_RECORD.md).

## Appendix A Proposed UC 5 and UC 6

UC-5 is Owner lookup and Pet record verification. UC-6 is role-restricted access and protected record retrieval. Both are proposed within W1/W2. Validate exact actions, screens, independent postconditions and distinction from A/B cases in Phase 2.

## Appendix B Test management effort and progress

Member A owns UC-1/UC-2, Member B owns UC-3/UC-4 and Member C owns UC-5/UC-6. Eiman's retrospective estimate is O 20, M 30 and P 45 person-hours, with PERT 30.83. Actual hours are unknown. Hamza supplied a manual effort estimate of O 10, M 15 and P 24 person-hours with PERT 15.67, compared with 5.0 reported actual hours for AI-assisted Area 2 work. The estimate date was unspecified. Member C's original Phase 1.3 proposal remains 5/9/16, with PERT 9.50 and actuals pending. The checkpoint completed the common build, runtime and report foundation, with full browser suite acceptance open. [Effort and weekly control actions](EFFORT_LOG.md).

Member B reported 116 API passes, 3 skips and 7 expected failures with 93.33% API coverage (28/30 operation/status pairs). His 10 executable UC-3/UC-4 flows passed in 26.0 s. UC-3 E3 remains source-based evidence for #10. GitHub confirms Area 2 merged via PR #17. Source and RTM reconciliation are scheduled for Phase 2. [Area 2 handover](PHASE_1_3_RESULTS.md#member-b-area-2-completion).

## Appendix C Interim test completion position

Member A reports EC1 and EC2 met, EC3 unmet, EC4 met with deviation and EC5 met, with P1/P2 and P3/P4 linked to the release criteria. **HOLD** on EC3. Member C independently verified the local environment, normal W1/W2 and the selected PR #15 and PR #16 cases on fresh seeds. Remaining work includes complete team browser coverage, durable-storage interpretation, assessed usability/accessibility/security, performance and controlled recovery. [Canonical targets and actuals](../test-management/TEST_PLAN.md#canonical-exit-criteria).
