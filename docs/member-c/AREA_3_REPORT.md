# Area 3 Software Quality Engineering Report

**Muhammad Huzaima Malik · 24I-3014 · BSE-5A**

SE3002 · Member C · Final individual assessment · 29 November 2026

Member C recommends **RELEASE for the assessed local Add Pet (W1) and Book Visit (W2) workflows**. All five exit criteria were met within their documented scope. PR #18 corrected the two High ownership defects. The historical Phase 8 EC3 HOLD and Phase 9A five-VU HOLD remain in the record. The unchanged five-VU repeat met its 750 ms p95 threshold at 210.119 ms. The original 1,721.080 ms failure did not reproduce, and its cause remains unproven. [Integrated regression](PHASE_9_REGRESSION_RESULTS.md) · [Final assessment](PHASE_9_FINAL_ASSESSMENT.md).

## 1 System and scope

The system under test is the Owners/Pets module of the team's Spring PetClinic REST repository and the official upstream Spring PetClinic Angular frontend. Team backend baseline is `220f4ba8e92cec9ad1faa03324723a3e9da63d95`. The initial Phase 1.3 backend was `58b2c7c`. The PR #15 reruns used `5d8f329`. PR #16 verification used `36ad46317225db739b085d6af8e7e4d98140327a`. The [repository audit](REPOSITORY_AUDIT.md) records the upstream, licences, request flow and storage model.

| Workflow | Starting state and actor | Action and expected outcome |
| --- | --- | --- |
| W1 Add Pet | An existing synthetic Owner and an Owner administrator | Submit valid Pet details. The response is 201, and the new Pet appears under the Owner and is independently readable. |
| W2 Book Visit | The Pet created in W1 is associated with that Owner | Submit valid Visit details from the Pet's form. The response is 201, and the Visit appears in the same Pet's history and is independently readable. |

The shared Pet ID links W1 and W2. FR-2/FR-3 cover creation and validation, FR-6/FR-7 cover Visit creation, and FR-1/FR-4/FR-8 cover independent reads and history. FR-9 applies to Owner administrator and vet-only access. The canonical basis comprises FR-1–FR-10 and BR-1–BR-4. BR-2 requires both the Owner administrator role and the Owner–Pet association. BR-3 follows the Owner → Pet → Visit record sequence. Member C focuses on identity, error handling and continuity (P5/P6/P7). [Canonical requirements](../test-management/functional_requirements.md) · [Phase 2 reconciliation](PHASE_2_TEST_BASIS.md).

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

UC-5 verifies Owner lookup before Add Pet and UC-6 verifies the selected Pet and prior history before booking. Each has five implemented and executed Chromium flows with visible assertions and independent readback. A/B cover Pet creation and editing and Visit booking and management. Appendix A summarizes the distinct C coverage and state checks.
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

### Phase 3 Browser Results

All ten Member C flows passed in 46.481 s (exit 0), with no skips or exclusions in the scoped selection. The Owner flows covered exact selection, filter clearing, no-match feedback, stale bookmark recovery and Add Pet readiness. The Visit flows verified the actual W1 Pet, same-name disambiguation, draft abandonment, stale Pet feedback and required-date validation. Direct Owner and scoped Pet reads confirmed association and unchanged state during all assessed read and draft actions. The earlier 6-pass, 4-fail run is retained. The four failures shared a test locator that could not match a visible history row. Correcting the locator preserved the date, description and independent readback assertions. [Phase 3 results](PHASE_3_RESULTS.md).

**Figure A3-F05.** Chromium results for the ten UC-5 and UC-6 cases in the final Phase 3 selection.

## 4 Automated usability testing

Both automated tasks passed in 11.546 s (exit 0). W1 showed **Birth date cannot be in the future** when the user entered 30 November 2026. Save Pet stayed disabled after Enter, no write was issued and the Owner/Pet snapshot matched. Correcting to 30 October cleared the message. Save Pet returned 201 and Owner Information displayed Pet 20 under George Franklin. The independent direct Owner and scoped Pet records agreed.

W2 began on the verified Pet 21 with empty history. Tab moved focus from Specialties to Date, Open calendar, Description, Back and Add Visit. Keyboard input supplied the date and description, and Enter returned 201. The proper Pet card displayed Visit 10, dated 29 November 2026. Direct reads confirmed the same Visit, Pet and Owner. Both scoped tasks met their acceptance criteria. Team browser limitations and EC3 HOLD remain. [Phase 4 results](PHASE_4_RESULTS.md).

**Figure A3-F06.** Add Pet displays corrective feedback for a future birth date and keeps Save Pet disabled.

**Figure A3-F07.** Owner Information shows the Visit booked by keyboard in the intended Pet card.

## 5 Accessibility assessment and improvement

Authenticated Lighthouse 13.6.0 and full axe-core 4.14.1 scans covered six distinct rendered states across UC-1 through UC-6. The secured backend was `aea2c1f` and Angular was `9b5c39c`. Browser checks corroborated the final route, successful protected reads, filter and fixture-specific data. Lighthouse navigation scores are out of 100. Axe columns give violations, passes, incomplete and inapplicable checks.

| Rendered state | Use cases | A / BP / SEO | Full axe counts |
| --- | --- | --- | --- |
| Add Pet with Owner and loaded Types | UC-1 | 100 / 100 / 91 | 1 / 34 / 1 / 55 |
| New Visit for Pet 14 with empty history | UC-2 | 96 / 100 / 91 | 2 / 37 / 0 / 52 |
| Edit Pet with persisted fields | UC-3 | 94 / 100 / 91 | 2 / 34 / 1 / 55 |
| Owner Information with Pet 15 and Visits 5/6 | UC-4, UC-5 | 96 / 100 / 91 | 2 / 33 / 1 / 56 |
| Owners search filtered to George Franklin | UC-5 | 96 / 100 / 91 | 2 / 36 / 0 / 53 |
| New Visit for Pet 15 with Visits 5/6 | UC-4, UC-6 | 100 / 100 / 91 | 1 / 37 / 0 / 52 |

The two interactive snapshots scored 95/100/80 for Owner Information and 96/100/80 for filtered Owners. Four unique findings were recorded. The visible read-only Type field lacked a label, empty-history text and the Owner result link had insufficient contrast, and workflow screens lacked a level-one heading. Missing meta descriptions were an SEO finding. Best Practices scored 100 throughout. Three incomplete contrast checks require manual review.

Both tools found the Edit Pet label issue. An owned demonstration changed only the Type label's association from `for="typeId"` to `for="type1"`. In a matched rerun, Lighthouse Accessibility improved from 86 to 100, Best Practices and SEO stayed at 100, and axe's critical label finding went from one affected node to zero. The PetClinic finding remains open. C05 and C06 are verified for the assessed states and owned fix. [Phase 5 measured results and findings](PHASE_5_RESULTS.md).

Figures A3-F08 through A3-F10 were captured manually from the preserved Lighthouse HTML reports and a read-only PowerShell extraction of the original Edit Pet axe-core JSON. Figure A3-F10 shows the Type label correction in the owned HTML demonstration, not an upstream PetClinic application fix.

**Figure A3-F08.** Lighthouse records the filtered Owners screen and its three category scores.

**Figure A3-F09.** The full axe-core result identifies the unlabeled read-only Pet Type on Edit Pet.

**Figure A3-F10.** Matched Lighthouse reports show the Type label correction in the owned HTML demonstration.

## 6 Security assessment

The earlier environment smoke verified anonymous Owner GET 401, admin Owner GET 200, vet directory GET 200 and vet Owner GET 403 directly and through the same-origin proxy. Chromium verified vet Owner Search returned 403 with zero matching Owner links.

The secured local assessment used synthetic data and separate Owner administrator and vet-only Chromium contexts. The final Playwright run passed five role decisions in 10.872 s. Independent reads corroborated the W1/W2 stored records and unchanged state around the denied operations.

| Role and action | Expected | Observed |
| --- | --- | --- |
| Owner administrator reads Owners and Owner 1 | Allow, 200/200 | 200/200, George Franklin and Leo visible |
| Owner administrator adds Pet | Allow, 201 | 201, Pet 16 visible under Owner 1 and independently read |
| Owner administrator books Visit for Pet 16 | Allow, 201 | 201, Visit 7 visible and independently read |
| Vet-only opens Owners Search | Deny, 403 | 403, no protected results or internal exception text |
| Vet-only opens saved New Visit for Pet 16 | Deny, 403 | 403, generic rejection and no protected data |

The Basic challenge and seeded authority separation were corroborated by the Spring security configuration. Server-enforced Owner permissions and sanitized denials were corroborated by controller guards and browser/backend results. The Owner administrator account also has Vet permissions. The denial wording was generic on New Visit and resembled an empty search on Owners.

ZAP 2.17.0 in Safe mode recorded both W1/W2 writes as 201 and processed its passive queue to zero before export. Its 26 alert records included Basic credentials in loopback HTTP, missing development response headers and a wildcard allow-origin on both writes. The scoped run supports transport and deployment hardening review. It verified local behavior and does not establish production HTTPS, headers or exploitability.

OWASP Dependency-Check 13.0.0 assessed 75 report entries with test scope skipped. The first NVD API attempt failed for missing/invalid credentials. The public bulk feed retry passed and reported three advisories in bundled DOMPurify 3.4.16 under Swagger UI 5.34.0, with application reachability unverified. The reported versions are corrected in DOMPurify 3.4.17. Sonatype OSS Index was unavailable. The pinned Angular lockfile audit with npm 11.19.1 returned zero advisories across 569 dependencies within the registry response. C07, C08 and C09 are supported within the recorded scope. [Phase 6 evidence, advisory dates and findings](PHASE_6_RESULTS.md).

Figures A3-F11 through A3-F13 were captured manually from the filtered SEC-ROLE steps of the original Playwright report, the sanitized ZAP evidence view, and the original Dependency-Check HTML report displaying the affected Swagger UI bundle, DOMPurify 3.4.16 and all three advisory identifiers.

**Figure A3-F11.** Playwright records the five observed decisions across the two seeded roles.

**Figure A3-F12.** Sanitized ZAP evidence links both HTTP 201 workflow messages to the drained passive queue.

**Figure A3-F13.** Dependency-Check identifies the embedded DOMPurify version and its three unique advisories.

## 7 Performance and load testing

Phase 7 measured Owner-scoped W2 Book Visit POST against the Pet created in W1. One simulated user represents interactive booking, with a p95 budget of 500 ms. Five concurrent simulated users have a 750 ms budget to allow for modest write contention. Unexpected failures must stay strictly below 1% in both workloads. The student approved these limits before measurement. The four runs used the same secured H2 build and a one-second think time per user. [Frozen protocol](../../tests/team/performance/PROTOCOL.md).

| Run | VUs | Seconds | Requests | Successes | Failures | Failure % | p95 ms | Req/s | Thresholds |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| R1 | 1 | 62.000 | 58 | 58 | 0 | 0.00% | 97.269 | 0.935 | Pass |
| R2 | 1 | 62.000 | 58 | 58 | 0 | 0.00% | 94.191 | 0.935 | Pass |
| R3 | 5 | 62.003 | 286 | 286 | 0 | 0.00% | 112.806 | 4.613 | Pass |
| R4 | 5 | 62.000 | 285 | 285 | 0 | 0.00% | 113.833 | 4.597 | Pass |

All four runs began with the same synthetic data, Owner 1, W1 Pet 14 and three warm-up Visits. Results reconcile 687 of 687 successful responses to unique stored Visits with the expected associations. Earlier and unrelated records were preserved. Throughput rose about 4.92 times at five VUs, with p95 remaining below both limits and zero unexpected failures. C10 and C11 pass for this paced local H2 workload. Production-scale capacity and the source of the latency change remain unmeasured. P10 and P6 remain on the risk register. [Phase 7 results and evidence](PHASE_7_RESULTS.md).

Figures A3-F14 and A3-F15 are read-only PowerShell displays of the original preserved CSV comparison and five-VU k6 execution output.

**Figure A3-F14.** Four-run performance comparison against the frozen p95 and failure limits.

**Figure A3-F15.** Original five-VU k6 output shows the completed workload, p95, threshold outcomes and zero interruptions.

## 8 Failure and recovery testing

Phase 8 exercised Add Pet through the secured HTTP operation on isolated H2. The test-only fault let the real repository insert Pet 14 inside the service transaction and then threw a temporary resource exception before commit. The API returned HTTP 500 and the transaction callback reported rollback. Independent autocommit JDBC snapshots established the committed state before replay.

| Checkpoint | Intended rows | Persisted observation |
| --- | ---: | --- |
| Initial | 0 | Owner 1 retained seeded Pet Leo. Ten Owners, 13 Pets and four Visits. |
| After fault | 0 | HTTP 500, one injected fault and rollback. The baseline matched. |
| Restored | 0 | The real repository read Leo again and the baseline matched. |
| After one retry | 1 | HTTP 201 and scoped GET 200 for Pet 15. Exactly one intended Pet under Owner 1. |

C12 passed. The retry stored the required name, birth date, type and Owner association. All existing rows were preserved, with zero duplicates and orphans. Member B observed that two accepted identical Pet POSTs produce two records. Controlled replay requires independent proof of no first commit. The database state persists within the isolated H2 lifetime. Phase 1.2 showed the marker returned 404 after JVM restart and the seed was restored. Instructor durability interpretation and team CI selection remain open. [Phase 8 results and evidence](PHASE_8_RESULTS.md).

Figures A3-F16 and A3-F17 are read-only PowerShell displays of the original Maven execution output and the verified recovery state comparison.

**Figure A3-F16.** Original Surefire output shows the one executed recovery test and its result.

**Figure A3-F17.** Four committed-state checkpoints show the rollback, restored baseline and exactly one intended Pet after replay.

## 9 Defects and findings

| Finding | Expected and observed outcome | Impact and verification |
| --- | --- | --- |
| Historical Owner rendering | GET 200 should populate Owner detail and the Add Pet owner field. The Phase 1.2 UI could stay blank. | Blocked the historic browser suite before W1 save (P6/P7). Common pin rendered without typing and later displayed both new records. |
| UC-2 E1 Back navigation | With description blank, Add Visit stays disabled. Back should return to Owner 1. The initial run timed out on New Visit. | The failure prevented state readback and skipped UC-2 E2. PR #15 adds rendered Owner readiness checks. The two fresh-seed executions are reported in §3. |
| Shared-record integrity | An invalid Owner–Pet association should be rejected with HTTP 404 and storage should stay unchanged. | Defects #9 and #10 remain open (High, P3/P4). The expected-failure annotation and backend source support #9. Independent E3 status and history are unavailable. EC3 remains unmet. |

## 10 Tools and versions

Windows x64, PowerShell 5.1, Git for Windows 2.51.2, Microsoft OpenJDK 21.0.12.1, Maven Wrapper 3.3.4/Maven 3.10.0, Spring Boot 4.2.0, Node 24.22.3/npm 11.19.1, Angular 22.3.0, TypeScript 6.0.3, Playwright 1.65.1 and Chromium 159.0.8154.6 build 1255. Pin validation and digests appear with the [Phase 1.3 results](PHASE_1_3_RESULTS.md#frontend-and-toolchain).

Phases 5 and 6 added isolated Lighthouse 13.6.0, axe-core 4.14.1 and Puppeteer Core 25.19.0, standalone ZAP 2.17.0 and Dependency-Check Maven 13.0.0. [Assessment runbook](../../e2e/assessment/README.md).

Phase 7 used Grafana k6 OSS 2.2.0 and Python 3.14.0 with psutil 7.2.2. Phase 8 used Maven Surefire 3.6.1, Spring Boot 4.2.0 and H2 2.5.252. [Performance runbook](../../tests/team/performance/README.md) · [Recovery runbook](../../tests/team/recovery/README.md).

## 11 AI use record

OpenAI Codex assisted with revision verification, private evidence backups, controlled regression execution, trace review and report updates. Member A authored the readiness and rejection changes. The student performed the merges and stash restores. On 29 November 2026, the student confirmed personal review of Phase 1.3 and captured the four original figures. The student reported independent ChatGPT source and evidence review, then a separate approval of the six-page Word layout and four embedded PNG hashes. The student published Phase 1. Codex reviewed sources and updated the Phase 2 design, mappings and reports. Phase 2 independent review passed. The student confirmed personal review and published Phase 2. Codex implemented and exercised the Phase 3 and Phase 4 scripts and updated the records. ChatGPT's independent review of the supplied artifacts passed, and the student confirmed personal review. [AI-use record](AI_USE_RECORD.md).

Antigravity resumed the historical Phase 3/4 closeout, installed the reviewed report and executed the seven authorized local contributions. The student published those commits. OpenAI Codex executed Phases 5 and 6, including tool setup, test scripts and run diagnosis, the owned demonstration, security and dependency interpretation, evidence preservation and cumulative documentation. ChatGPT passed the supplied-artifact independent review, the student confirmed personal review, and Antigravity performed the static closeout and ten authorized local commits before student publication. [AI-use record](AI_USE_RECORD.md).

For Phases 7 and 8, OpenAI Codex implemented and ran the paced workload, verified state and measurements, implemented the isolated fault and recovery test, and assembled the private evidence, management records and cumulative reports. ChatGPT passed the supplied-artifact independent review, the student confirmed personal review, and Antigravity performed the static closeout and eleven authorized local commits, which the student published at `e09c6ae5944f7bd03cae978eaaaf2f3549dd4528`. [AI-use record](AI_USE_RECORD.md).

In a subsequent manual capture session using the preserved Phase 3–8 artifacts, Muhammad Huzaima Malik personally captured all thirteen deferred screenshots (`A3-F05` through `A3-F17`) without rerunning the application or test suites. ChatGPT visually reviewed and approved each screenshot individually. Antigravity verified all seventeen original PNG files and hashes, embedded the thirteen original PNGs byte-for-byte into the cumulative Word report, rendered and inspected every page, reconciled Member C records and prepared the private review archive without modifying technical results or creating Git commits. [AI-use record](AI_USE_RECORD.md).

## Appendix A Member C use case specifications

UC-5 **Find and verify the Owner and Pet for Add Pet** uses Owners and Owner Information. An Owner administrator identifies the intended household before creating a Pet. UC-6 **Verify the correct Pet and its history before booking** uses New Visit in W2. The same role checks Pet identity and history before a booking can be committed. All ten assessed flows ran in the canonical browser package. [Full specifications](UC5_UC6_SPECIFICATIONS.md).

| Flow | Visible browser outcome | Independent postcondition |
| --- | --- | --- |
| UC-5 main | Franklin prefix returns George, Owner details show Leo, and the Add Pet Owner field shows George in read-only mode. | Owner and scoped Pet IDs and fields agree. |
| UC-5 A1 | Select Harold from two Davis results. Iggy is in Harold's details. | Distinct Owner and Pet associations are unchanged. |
| UC-5 A2 | Clear the filter, restore the list, verify Jean's two Pets. | Full Owner ID set and Jean's scoped Pet records agree. |
| UC-5 E1 | An unmatched prefix shows no matches and removes the prior list. | Direct search stays 404 and the original Owner and Pet are unchanged. |
| UC-5 E2 | A stale bookmark shows 404 feedback. Back restores the list. | Missing Owner stays absent and the control household is unchanged. |
| UC-6 main | The actual W1 Pet and its prior Visit display in a fresh context. | W1 ID and fields agree with stored Owner, Pet and Visit records. |
| UC-6 A1 | Two same-named Pets show distinct identity and history when selected. | Distinct Pet and Visit IDs and associations are unchanged. |
| UC-6 A2 | Back discards a valid draft. Reopening shows an empty form and history. | Same Pet and zero stored Visits. |
| UC-6 E1 | A stale Pet link shows 404 feedback with no Pet details or history. | Missing Pet stays absent and the control Pet history is unchanged. |
| UC-6 E2 | Clearing Date shows specific feedback and disables Add Visit. | Original Visit persists and the draft is absent. |

UC-5 applies FR-1/4 and BR-2 (P5/P6). UC-6 applies FR-1/2/4/6/7/8 and BR-2/3 (P5/P6/P7). All ten cases passed their scoped Phase 3 oracles. E-UC-03 records the original C results and E-UC-04 records team discovery and remaining limitations. [Phase 3 results](PHASE_3_RESULTS.md).

## Appendix B Test management effort and progress

Member A owns UC-1/UC-2, Member B owns UC-3/UC-4 and Member C owns UC-5/UC-6. Eiman's retrospective estimate is O 20, M 30 and P 45 person-hours, with PERT 30.83. Actual hours are unknown. Hamza supplied a manual effort estimate of O 10, M 15 and P 24 person-hours with PERT 15.67, compared with 5.0 reported actual hours for AI-assisted Area 2 work. The estimate date was unspecified. Member C's original Phase 1.3 proposal remains 5/9/16, with PERT 9.50 and actuals pending. The checkpoint completed the common build, runtime and report foundation, with full browser suite acceptance open. [Effort and weekly control actions](EFFORT_LOG.md).

Before PR #18, Member B reported 116 API passes, 3 skips and 7 expected failures with 93.33% API coverage (28/30 operation/status pairs). Ten Area 2 browser-runner cases passed, reported as 26.0 s in Word and 28.1 s in the repository. UC-3 E3 is source-based evidence for #10. Phase 2 reviewed the work and added ten planned C flow links without changing the existing results. C's Phase 2 estimate is 3/5/9 (PERT 5.33 h), pending confirmation and actual attended effort. [Canonical RTM](../test-management/traceability_matrix.md) · [Weekly snapshot](../test-management/WEEKLY_PROGRESS_TEMPLATE.md#phase-2-progress-snapshot).

## Appendix C Historical Phase 8 test completion position

Member A reports EC1 and EC2 met (P1/P2), EC3 unmet (P3/P4), EC4 met with deviation and EC5 met. **HOLD** under EC3 for #9 and #10. Member C verified the environment, normal W1/W2, selected PR #15/#16 cases and scoped Phases 3 through 8. Local performance limits and controlled recovery passed. Open findings, team browser and CI coverage and storage durability interpretation remain pending. [Canonical targets and actuals](../test-management/TEST_PLAN.md#canonical-exit-criteria).

## Manual screenshot integration review closeout

ChatGPT passed its independent review of the supplied integration archive, including the Word and PDF reports and all nine documentation files. Muhammad Huzaima Malik separately confirmed personal review on 29 November 2026. All seventeen figures and captions are present, with zero deferred placeholders. The approved report retains the assessment results and the EC3 **HOLD** recommendation. [Screenshot verification and review qualifications](SCREENSHOT_REGISTER.md#manual-screenshot-integration-a3-f05-through-a3-f17).

## Phase 9A integration and release reassessment

On 29 November 2026 I supplied the authorization to verify and integrate PR #18. Codex checked GitHub account and commit provenance, verified the six incoming changes, preserved the approved 15-page report and signed-off figure set, and created the authorized synchronization merge on the Member C feature branch. The integrated feature revision is `4e4bd3c20cf53f6a09b453f5db0d87323e1e0cdf` and the common Angular pin is `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`. The earlier release HOLD and original measures above refer to their historical source revisions.

- **Ownership and browser.** #9 and #10 both rejected mismatched associations with 404 and unchanged global independent state. Matching writes returned 201 and 204. UC-2 E3 passed ordinarily with browser and readback oracles. The default Chromium run passed 35/35, including 10/10 C use-case flows, 2/2 usability tasks and one role smoke. B's ten executable cases passed. The UC-3 E3 browser gap remains.
- **Security and API.** The independent role test passed all five decisions, including sanitized vet 403s and independent state equality. The focused B API selection reported 33 passes, five xfails and three stale #9 skips. #8's integrity response remained observable. #13's documented malformed-ID error and early-submit timing behavior remain supported as residual concerns after GitHub closure. Prior passive security, dependency and accessibility assessments retain their original scope and unresolved findings.
- **Performance.** Phase 9A p95 was 224.414 and 147.951 ms at one VU, and 333.289 and 1,721.080 ms at five VUs. The last run exceeded its 750 ms threshold. All runs had zero unexpected failures, and 591/591 newly stored Visits reconciled independently. The preceding 687/687 historical comparison remains preserved.
- **Recovery.** The isolated Add Pet regression passed. The state sequence was zero, zero, zero and one intended committed Pet. A real insert rolled back after the injected fault, then one allowed replay committed. Restart durability and general duplicate-request behavior remain separate.
- **Release and academic readiness.** EC3 clears the former ownership blocker. The Phase 9A recommendation was **HOLD** for the failed five-VU regression. The configured hosted gate is green on both PR #18 revisions and currently omits several required test levels. At the Phase 9A cutoff, those reviews and team submission controls were pending. See the final assessment below for closeout status.

[Regression results and exit criteria](PHASE_9_REGRESSION_RESULTS.md) · [Execution and evidence](PHASE_9_EXECUTION_JOURNAL.md) · [Draft completion report](../test-management/COMPLETION_REPORT.md).

## Phase 9 final individual assessment

Member C recommends **RELEASE for the assessed local W1/W2 scope**. EC1–EC3 remain met. EC4 is met for all 12 ordinary UC-1/2 flow passes. EC5 is met for the configured Java gate. PR #18 corrected #9 and #10. Both mismatched writes returned empty 404 and independent Owner, Pet and Visit snapshots stayed unchanged. Matching controls returned 201 and 204. The historical EC3 HOLD and later Phase 9A supplementary performance HOLD remain documented.

The final [technical assessment and nine-run comparison](PHASE_9_FINAL_ASSESSMENT.md) retain the four original Phase 7 and four integrated Phase 9A runs. One measured five-VU repeat at the integrated revision used the same frozen workload, equivalent seed and warm-up, and recorded 61.9996 seconds established, 62.000 seconds measured, 210.119 ms p95, 4.435 requests/s, zero unexpected failures and 275/275 independently reconciled Visits. The 1,721.080 ms p95 failure did not reproduce. The measured tail was predominantly waiting for the response. Additional owner-scoped JPA work is present, and the student reported laptop hanging in the failed run. The available telemetry cannot establish root cause. P10 remains a residual performance risk for this bounded local H2 workload.

Preserved integrated results include 35/35 ordinary browser and usability passes in 178.257 s, five role decisions, both ownership regressions, recovery counts 0, 0, 0, 1, scoped JaCoCo 100%, PIT 303/304 and five of five custom mutants caught. The nine measured runs reconciled all 1,553 successful Visit requests with zero unexpected failures.

The Phase 9A API timeout and subsequent 41-case result remain historical. Member B's updated Area 2 report records 121 passes, zero skips, seven expected failures, 28/30 pairs (93.33%), 404 with unchanged records for both ownership checks and 10/10 executable UC-3/4 Playwright cases. The source update and configured Java gate were verified. Standalone post-fix Area 2 runner evidence was unavailable. UC-3 E3 is API-verified. UC-3 E2 and UC-4 E2 browser-visible checks need confirmation. #8/#13 are closed on GitHub and remain Medium product risks. The local assessment has bounded CI, capacity, replay and restart-durability scope. All three members reported RELEASE recommendations. Formal team approval remains pending. [Member B evidence](PHASE_9_REGRESSION_RESULTS.md#member-b-post-fix-regression-and-hosted-verification).

ChatGPT completed independent evidence review, final editorial work and 20-page rendering. Muhammad Huzaima Malik confirmed personal review and authorized closeout. Codex installed and hash-verified the approved Word and PDF and verified the 17 original and Word-embedded PNG pairs. The historical renderer attempts and previous reports remain preserved privately. [AI-use record](AI_USE_RECORD.md#final-independent-review-and-closeout) · [Installed report hashes](EVIDENCE_REGISTER.md#installed-final-individual-report-and-closeout) · [Handover](HANDOVER.md#phase-9-final-handover).
