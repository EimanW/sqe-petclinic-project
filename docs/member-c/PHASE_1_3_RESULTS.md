# Phase 1.3 common environment results

This record captures evidence and status at the Phase 1.3 checkpoint. The final Phase 1 series was later published at `9840ba6c29f04a01b18457ebc3f34b76db17d9ff`. Phase 2 integrated the approved PR #17 revision and reconciled the Area 2 evidence. [Commit log](COMMIT_LOG.md) · [Current team test basis](PHASE_2_TEST_BASIS.md).

**Final review on 2026-11-28 (Asia/Karachi).** PR #16 passed all 12 selected cases in 33.712 s, exit 0. UC-2 E3 was excluded from the 13-case inventory. The new vet browser and stored-state assertions passed in UC-1 E3 and UC-2 E2. Defect #9 stays open and EC3 keeps release on **HOLD**.

## Git and retained evidence

- Entry was clean with an empty index on `feat/area3-24i-3014`, tracking `origin/feat/area3-24i-3014` at `c300c4cb2f1a0f85d7619c8ec55576eea6019eb5`. Both the tracking ref and a direct read-only GitHub lookup matched that published tip. The origin is `https://github.com/EimanW/sqe-petclinic-project.git`. Git author and committer resolved to Muhammad Huzaima Malik <i243014@isb.nu.edu.pk>.
- The student merge `58b2c7c49a94fff2eb61b0cc96096f1dd59c1980` has first parent `c300c4cb2f1a0f85d7619c8ec55576eea6019eb5` and second parent `d9d5a20b3c5116267a8f2d0ef02ff88fd6382045`. The parents diverged by five master-only and ten feature-only commits. Baseline `220f4ba8e92cec9ad1faa03324723a3e9da63d95`, initial team base `9e318fa`, synchronization `668a371` with `73ccbf1`, and all nine published Member C contributions are ancestors. [Commit log](COMMIT_LOG.md).
- Phase 1.2 originals in `target/member-c-phase12` and backup `D:\SQE-Project\Private-Evidence-Backup\phase-1.2-20261128-171942` each held 60 files. All 60 relative paths and corresponding SHA-256 digests matched. No originals or backup files were rewritten.
- The reviewed integration delta from `73ccbf1` to `d9d5a20` adds `e2e/e2e-summary.txt` and `e2e/tests/uc1-uc2.spec.ts` and removes `e2e/tests/w1-w2-pet-visit.spec.ts`. PR #12 expanded UC-1/UC-2 and PR #14 added the form readiness wait and execution summary.

## Frontend and toolchain

| Input | Verified result |
| --- | --- |
| Historical pin | Official Angular `f497b8fd61ec9cb896aa09447263b8872fb233be`, core/CLI 22.1.0. Sibling checkout remains clean and detached. Manifest and lock match the Phase 1.2 recorded SHA-256 values. |
| Common pin | Fetched exact `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe` from the official origin and checked out detached in isolation. Commit time 2026-11-26 06:29:46 UTC. Subject is “Bump the angular group across 1 directory with 14 updates (#270)”. Installed core/CLI 22.3.0 and TypeScript 6.0.3. |
| Reported runtime | The downloaded Windows x64 Node 26.13.1 ZIP matched the official SHA-256 entry `E2EDDA75BFB089654705CF65A13B58933BFD5F57148E8EBDA916F58A2474F1F7`. It ran with npm 11.20.0. The Angular packages accept Node 26, while the root application engine and lock root require `24.x`. One of 570 lock entries rejected 26.13.1. This verifies the official runtime and its compatibility limits. Member A's local edits and actual executable selection are teammate-supplied. |
| Adopted runtime | Official x64 Node 24.22.3 ZIP reverified at SHA-256 `E612AF99F626AB415EA225AF6BCE5C971FEB448CB5CAE250BB1C3FA50C5F7D9F`. Bundled npm 11.19.1. All 570 lock entries with a declared Node engine accepted it. The first attempt resolved system npm and failed with EBADENGINE. Re-extracting the complete portable pair and invoking its executables explicitly corrected the mismatch. |
| Install and build | `npm.cmd ci --engine-strict --no-audit --no-fund` (engine strict supplied as session environment) exited 0, 423 packages. `npm.cmd ls --depth=0 @angular/core @angular/cli typescript` returned the pins above. `npm.cmd run build` exited 0, 13.245 s bundle generation, 3.72 MB, upstream default configuration. |
| Package bytes | Candidate manifest SHA-256 `40A5EC2194000ED04134E807D21D6172084A2FE7F410A6A0BFF1E9B693EC6148`, lock SHA-256 `7054F086F5FC4CDA617EC9DB6392E9194815D7E358A91AE07BAD3E0CF43F9B17`. Both hashes matched before and after install and build. Common checkout verified clean at `D:\SQE-Project\spring-petclinic-angular-22.3.0`. |
| Browser and backend | Shared Playwright/Test/Core 1.65.1 matched the installed lock entries. The runner used Chromium 159.0.8154.6, build 1255. Maven Wrapper 3.3.4, Maven 3.10.0, Microsoft OpenJDK 21.0.12.1 and Spring Boot 4.2.0. |

The candidate replaces module bootstrap with standalone routes and explicit zoneless configuration, removes Zone.js from build/test polyfills, and uses resource-backed signals in Owner detail, Add Pet and Add Visit. The Add Pet type selector changes to `#typeId`. The source changes give a plausible explanation for the rendering difference. The exact contribution of Angular package changes and application changes was outside this comparison. [Official Angular source](https://github.com/spring-petclinic/spring-petclinic-angular/commit/9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe) · [Angular compatibility](https://angular.dev/reference/versions) · [Node 26.13.1 checksum manifest](https://nodejs.org/dist/v26.13.1/SHASUMS256.txt).

## Secured runtime and readiness

Backend uses `58b2c7c49a94fff2eb61b0cc96096f1dd59c1980`, `h2,spring-data-jpa`, `jdbc:h2:mem:petclinic` and `127.0.0.1:9966`. The initially selected offline Maven cache lacked its parent POM. The successful run used the wrapper with a Phase 1.3 Maven repository and resolved the existing pins. Angular served on `127.0.0.1:4200` using the team proxy with both environment URLs overlaid to `/petclinic/api/`. The first archives normalized line endings and triggered the integrity checks. The final helper copies and verifies both package files from the corresponding pinned checkout, preserving each revision's verified bytes.

The successful backend command ran from the team root with `MAVEN_USER_HOME` pointing to the existing portable wrapper cache. The comparator restart used the same resolved repository with `--offline`.

```powershell
$run = (Resolve-Path 'target/member-c-phase13').Path
$repo = Join-Path $run 'maven-repository'
.\mvnw.cmd -B -ntp "-Dmaven.repo.local=$repo" spring-boot:run "-Dspring-boot.run.profiles=h2,spring-data-jpa" "-Dspring-boot.run.arguments=--server.address=127.0.0.1"
powershell.exe -NoProfile -File scripts/team/start-angular-runtime.ps1 -Mode Proxy
node scripts/team/probe-secured-browser.cjs readiness
node scripts/team/probe-secured-browser.cjs proxy
```

Run the commands in their respective terminal windows with the session-scoped credentials described in the [runbook](ENVIRONMENT.md#phase-13-common-frontend-and-browser-run). Before the comparator probe, restart H2 to the same seed and add `-Profile Historical` to the startup command.

| Check | Expected | Observed |
| --- | --- | --- |
| Fresh H2 seed | George Franklin (Owner 1), Leo (Pet 1), six types and six vets | Matched. George's seed Pet had no Visits. |
| Direct and same-origin owner read, anonymous | 401, Basic challenge through proxy | 401 on both. Proxy challenge was Basic. |
| Direct and same-origin owner read, admin | 200 JSON | 200 on both. |
| Direct and same-origin vet directory and owner reads, vet | 200 and 403 | 200 and 403 on both. Browser Owner Search received 403 and showed zero George Franklin links. |
| Owner Search and detail | Find George, then render the Owner after the successful read | Common frontend rendered George Franklin at the first sample after GET 200. |
| Add Pet readiness before input | Display George Franklin after the successful read | Common frontend showed George Franklin in the initial and final samples. Read-only `readiness` probe exited 0. |
| Normal W1 | Save Pet returns 201. Owner 1 and nested Pet agree and the Pet renders | Pet 17, dog, birth date 2024-06-15, displayed on Owner detail. Independent direct GETs returned 200 and confirmed the ID, fields, owner and a single association entry. |
| Normal W2 | Use Add Visit on Pet 17, return 201 and display the Visit | Visit 8, linked to Pet 17, rendered on Owner detail. Direct GETs returned 200 and confirmed date, description and a single Visit entry. No direct UI-route fallback was needed. |

The same read-only probe, Node, browser, proxy and backend revision ran against freshly verified H2 seeds. On the historical frontend at 21:04 PKT, both GETs returned 200. Owner detail stayed blank and the Add Pet Owner input held one space for the entire five-second window. The probe exited 1. On the common frontend at 20:57 and 21:06 PKT, both fields displayed George Franklin at the first sample and the probe exited 0. This isolates a difference between the two frontend revisions independently of the teammate wait. The individual source or package change responsible remains undetermined. [Exact commands](ENVIRONMENT.md#phase-13-common-frontend-and-browser-run).

## Initial suite selection and earlier Member A runs

Full inventory is 13 Chromium tests in two unchanged files. `rbac-vet.spec.ts` contains one independent smoke. `uc1-uc2.spec.ts` contains two main, four alternative and six exception flows in a serial group. The local runner selected 12 of the 13 cases and started against the verified fresh synthetic seed. Command, from `e2e/`:

```powershell
node ./node_modules/@playwright/test/cli.js test tests/rbac-vet.spec.ts tests/uc1-uc2.spec.ts --grep-invert 'known defect #9' --reporter=list,json,html --output=../target/member-c-phase13/suite-test-results
```

| Execution | Ordinary passes | Unexpected failures | Expected failures | Unexpected passes | Skipped after selection | Excluded | Duration / exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Member C Phase 1.3 selection, 20:57:44 PKT | 10 | 1 | 0 | 0 | 1 | 1 | 40.175 s runner / 1 |
| Member A integrated summary | 12 | 0 reported | 1 | 0 reported | 0 reported | 0 | 16.0 s summary |
| Member A separate Word-report run | 12 | 0 reported | 1 | 0 reported | 0 reported | 0 | 17.7 s report |

- UC-2 E1 reached the disabled Add Visit assertion, then Back left the browser on the New Visit URL. The runner timed out waiting for Owner detail, and the independent unchanged-state assertion below that step was unreached. The private trace contains Angular `NG04008`. The frontend uses `currentOwner().id` for Back and starts the Owner load after the Pet load. The test waits for the Pet before proceeding. This supports an Owner-readiness race. Verify it with Member A before declaring a product root cause or a fix.
- The serial group skipped UC-2 E2 after E1. Separate the independent checks from fixture-dependent flows or explicitly provision each required Pet so a navigation failure does not suppress later evidence.
- UC-1 E3 and UC-2 E2/E3 call the API directly. They provide API-level information, but lack the browser-visible result required by the assignment for browser flow credit. UC-2 E3 also lacks an independent unchanged-state assertion.
- Defect #9 is an expected failure in Member A's 16.0 s and 17.7 s results. The reviewed oracle requires 404 and the checked-in expected-failure annotation documents 201. The local run excluded this case. The intended rejection and unchanged-state expectation remain open, as does Member A's High-severity finding. [Integrated summary](../../e2e/e2e-summary.txt).

## Final integration and reruns

The student integrated PR #15 at `5d8f3298aa408128b6959ab48cb1a1933dd38143`. Its first parent is `58b2c7c49a94fff2eb61b0cc96096f1dd59c1980` and second parent is `0e9bc42ef683a8c4c82bce7854ab0246e7fb6eb1`. The student applied retained stash `37aa721162eab784e45ad200a51805f8ed5de118`. Before final documentation edits, all 18 tracked paths matched the stash worktree tree and all three untracked paths matched the third-parent tree. The index was empty with no conflicts or unrelated changes. Git author, committer and config values matched Muhammad Huzaima Malik (`i243014@isb.nu.edu.pk`).

PR #15 changes only `e2e/e2e-summary.txt` and `e2e/tests/uc1-uc2.spec.ts`. Eiman's change `915f95b` replaces the generic navigation wait with a rendered Owner assertion and checks that both the selected Pet and George Franklin are visible on Add Visit before navigation. UC-2 E3 now captures a before count, checks HTTP 404 softly, reads the Visit history independently, checks the count and then checks the absence of the attempted description. A failed hard count assertion can stop the final description check. The checked-in summary covers one teammate execution in 13.4 s with 13 runner-reported passes, comprising 12 ordinary passes and one expected failure. Eiman reported consecutive success. The reviewed 13.4 s summary contains no second run or assertion/error details.

Before the reruns, a private backup at `D:\SQE-Project\Private-Evidence-Backup\phase-1.3-initial-20261128-220346` matched 147 files by relative path and SHA-256 (35,079,805 bytes) and retained `sha256-manifest.csv`. Scope was the original root files plus `suite-report/` (50 files), `suite-test-results/` (33), `word-render/` (5) and `word-render-final/` (4). This covers runner reports, logs, traces, attachments and execution metadata. Exclusions were reproducible `maven-repository/`, `node-official/`, `node24-verified/`, `npm-cache/`, `pdf-tools/`, `docx-renderer/`, `docx-render-temp/`, the Office lock file and the open duplicate Word working copy. An earlier partial backup attempt at `phase-1.3-initial-20261128-220325` stopped at that lock and has no verified manifest. Phase 1.2's 60-file backup also reverified. Both sets of originals remain private.

On Windows, both frontend pins passed `setup-angular.ps1 -VerifyOnly` and remained clean and detached. The run used the verified common Angular core/CLI 22.3.0, TypeScript 6.0.3, Node 24.22.3, npm 11.19.1, Playwright 1.65.1, Chromium 159.0.8154.6 build 1255, Microsoft OpenJDK 21.0.12.1, Maven Wrapper 3.3.4, Maven 3.10.0 and Spring Boot 4.2.0. Both frontend lockfiles and the team Playwright lockfile stayed unchanged. The backend ran offline from the existing Maven cache with `h2,spring-data-jpa`; the common frontend used the unchanged proxy and relative URL overlay. Ports 9966 and 4200 were bound only to loopback. Startup attempts before the suite were retained separately. A dedicated temporary directory resolved the Angular build lock.

| Independent run | Inventoried | Selected | Executed | Ordinary passes | Unexpected failures | Expected failures | Unexpected passes | Skips | Excluded | Duration | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| PR #15 run 1 | 13 | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 1 | 33.012 s | 0 |
| PR #15 run 2 | 13 | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 1 | 30.824 s | 0 |

Each run checked the same backend/frontend SHAs and anonymous Owner 401, administrator Owner 200, vet directory 200 and vet Owner 403 directly and through the proxy. George Franklin (Owner 1) had only Leo (Pet 1), with zero Visits before each run. The first verified JVM (PID 4944) was stopped and replaced with PID 18544. Run 1's Pet IDs 16, 15, 14 returned 404 before run 2.

- Run 1 private evidence `target/member-c-phase13-pr15-20261128-221039-run1/` contains `inventory.stdout.log`, `execution.json`, `conditions.json`, `seed.log`, `owner-post-run.json`, `suite-report.json`, `suite-report/index.html`, runner stdout/stderr and `suite-test-results/`.
- Run 2 private evidence `target/member-c-phase13-pr15-20261128-221039-run2/` contains `inventory.stdout.log`, `execution.json`, `conditions.json`, `seed.log`, `owner-post-run.json`, `suite-report.json`, `suite-report/index.html`, runner stdout/stderr and `suite-test-results/`.

The command, source hashes and outcome per flow are in the credential-safe derived summaries for [run 1](evidence/browser/E-UC-01/2026-11-28-pr15-01/execution-summary.md) and [run 2](evidence/browser/E-UC-01/2026-11-28-pr15-02/execution-summary.md). Neither run exercised UC-2 E3. Its 404 and unchanged Visit-history oracle remains unmet. Member A's earlier Word report records 201 in place of 404 and reports that a Visit was booked. The controller source saves the Visit using the Pet ID without validating the Owner association and returns 201 on the successful save path. The later 13.4 s summary provides no HTTP or before/after details for the updated test. This session has no independent UC-2 E3 response, before/after Visit data, or proof of which of its postcondition assertions ran. Keep the defect open and retain HOLD under EC3.

The API-only UC-1 E3 and UC-2 E2/E3 have stored-state assertions but still lack a user-visible assertion. Assignment §2 requires Playwright browser outcomes and postconditions per flow. The read-only GitHub lookup returned reviewed `master` and the published Member C branch, but no `feat/area2-24i-3160`. The planned Member B documents and `e2e/tests/uc3-uc4.spec.ts` are absent locally. [Teammate requests](MANUAL_ACTIONS.md#copy-ready-team-message).

## PR #16 targeted regression

The student merged the reviewed PR #16 at `36ad46317225db739b085d6af8e7e4d98140327a` with parents `5d8f3298aa408128b6959ab48cb1a1933dd38143` and `6767f19cb04bbe04dcc06942c9c7b9209d7d0f02` in that order. Before new documentation edits, all 18 tracked and all five untracked paths matched stash `657f7d81f422f5c64f87528996238cd5f15af8e7` and its separate untracked snapshot. The stash index matched its first parent. The index was empty and there were no conflicts or unrelated paths. The earlier recovery stash `37aa721162eab784e45ad200a51805f8ed5de118`, tagged baseline, nine published Member C contributions and all previous synchronization commits remain intact.

Eiman Wasim authored `1ddf6513da02cc5a2309a124eab2525aced68ef3`. The reviewed delta from `0e9bc42` to `6767f19` changes only `e2e/tests/uc1-uc2.spec.ts` and `e2e/e2e-summary.txt`. It adds a separate vet browser context, a visible banner and exception-string assertion, Owner/Pet field checks, and a history absence check in UC-2 E3. It retains the API rejection and stored-state assertions. Member C exercised the integrated tests and extracted trace evidence.

Before startup, the private `D:\SQE-Project\Private-Evidence-Backup\phase-1.3-pr15-runs-20261128-223720` backup verified 190 files by relative path and SHA-256. Run 1 contributed 96 files and run 2 contributed 94, totaling 61,283,989 bytes. The scope includes root logs and metadata, HTML files, traces and test attachments. The reproducible `angular-temp/` compile cache was excluded. `sha256-manifest.csv` identifies each copied file. The initial Phase 1.3 and Phase 1.2 backups remain preserved.

The one fresh-seed run used backend `36ad46317225db739b085d6af8e7e4d98140327a` and common Angular `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`. Both ports were free before startup. The locked Node 24.22.3/npm 11.19.1, Angular core/CLI 22.3.0, TypeScript 6.0.3, Playwright 1.65.1, Chromium 159.0.8154.6 build 1255 and existing offline Maven 3.10.0 cache were reused. Both frontend and team lockfiles stayed unchanged. The backend JVM (PID 16768) ran on loopback 9966 with `h2,spring-data-jpa`. The unchanged common proxy ran on loopback 4200. Direct and proxied reads verified 401/200/200/403 for anonymous Owner, admin Owner, vet directory and vet Owner respectively. George Franklin (Owner 1) had only Leo (Pet 1), with zero Visits before the suite. Both services were stopped after the run.

| Regression | Inventoried | Selected | Executed | Ordinary passes | Expected failures | Unexpected failures | Unexpected passes | Skips | Excluded | Runner time | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Member C PR #16 | 13 | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 1 | 33.712 s | 0 |

| Flow | Executed browser assertions | Executed API and stored-state assertions |
| --- | --- | --- |
| UC-1 E3 | Separate vet context, visible rejection banner, no `Exception` text and Owner field not populated with George Franklin. Browser load recorded one HTTP 403. | Vet Pet write response was 403. The body check for the raw exception class passed. An independent Owner read returned 200 and the attempted Pet was absent. |
| UC-2 E2 | Separate vet context, visible New Visit heading and rejection banner, no `Exception` text and zero cells matching the protected Pet. Browser load recorded one HTTP 403. | Vet Visit write response was 403. Two independent Owner reads returned 200 and the Visit count was unchanged. |

Both traces contain the Basic authentication challenge (401) before the denied write response, and their final response assertions passed. Assertion completion was checked against trace source locations and after-events, and HTTP outcomes against the private network records.

UC-2 E3 remains excluded from the independent run. Its oracle is HTTP 404, unchanged Visit count and absence in API and browser history. The test has a soft status assertion and two hard stored-state assertions before the browser checks. A hard state failure can prevent `openGeorge` and the browser absence assertion from being reached. The checked-in Eiman summary reports 13 runner-reported passes in 15.4 s, comprising 12 ordinary passes and one expected failure. It includes no PR #16 E3 HTTP response, before/after state or assertion reachability details. Earlier teammate evidence reports 201 and a booked Visit. No independent E3 observations were generated here. The expected failure does not satisfy the underlying requirement. EC3 remains unmet.

Private originals are in `target/member-c-phase13-pr16-20261128-223732/`. `suite-report.json`, `suite-report/index.html`, `suite-test-results/`, `suite.stdout.log`, `suite.stderr.log`, `conditions.json`, `execution.json`, `seed.log`, `owner-post-run.json` and the inventory and service logs were retained. The [PR #16 execution summary](evidence/browser/E-UC-01/2026-11-28-pr16-01/execution-summary.md) gives the exact test command, verification results and hashes of the two inspected traces and other source artifacts.

The student supplied Hamza’s final Word report and completion note. GitHub confirmed [PR #17](https://github.com/EimanW/sqe-petclinic-project/pull/17) merged into `master` at `0adb83254f73649d5359216683ef5ab38e4531e8`, with successful quality-gate and SonarCloud checks. The feature branch does not yet include the merge. Phase 2 will reconcile the actual Area 2 sources and RTM. The assignment requires both browser-visible and persisted postconditions per assessed flow. Independent UC-2 E3 status and browser reachability remain unverified.

## Team test basis

Member A owns UC-1/UC-2 and `e2e/tests/uc1-uc2.spec.ts`. Member B owns UC-3 (Edit an Existing Pet) and UC-4 (Manage Multiple Visits and Verify History). Member C owns the proposed UC-5 and UC-6. Both teammates confirmed `e2e/` as canonical. The mappings below are the earlier supplied inputs for Phase 2 reconciliation.

### Member B supplied requirements

| ID | Supplied Phase 1.3 input |
| --- | --- |
| FR-1 | Owner administrator can read an existing Owner and associated Pets. |
| FR-2 | Owner administrator can add a valid Pet to an existing Owner. |
| FR-3 | Pet creation and update validate name, birth date and existing type. |
| FR-4 | Owner administrator can read a Pet through its owning record. |
| FR-5 | Owner administrator can edit a Pet while retaining Visit history. |
| FR-6 | Owner administrator can book a Visit for a Pet belonging to the selected Owner. |
| FR-7 | A Visit requires a valid date and nonblank description. |
| FR-8 | Owner/Pet records expose persisted Visit history, including multiple Visits. |
| FR-9 | Authentication is required. W1/W2 deny a vet-only actor with 403. |
| FR-10 | Repeated Pet creation follows documented duplicate policy. Each accepted operation is independently readable. |

| Member B ID | Supplied rule | Proposed cross-reference to Member A's Appendix A |
| --- | --- | --- |
| BR-1 | Birth date is inclusive from today minus 50 calendar years through today. Pet name length is 1–30 and Visit description length is 1–255. Whitespace-only values are rejected. | A BR-1/BR-2 cover date bounds, A BR-4 covers Pet name/type, A BR-5 covers Visit date/description. Confirm whitespace behavior and the exact Visit date oracle. |
| BR-2 | Nested access requires OWNER_ADMIN and Pet ownership matching the path. Missing associations return 404 to an authorized caller. | A BR-3 covers permitted actors. A BR-6 covers W2 ownership; applying it across nested W1 reads and writes extends the stated scope. |
| BR-3 | Existing Owner → Pet Created → Visit Booked. Missing or incorrect associations prevent writes. Multiple Visits per Pet are allowed. | A BR-6 and UC-2 main/second-Visit flow support the association and history. Phase 2 must validate the allowed/invalid state model. |
| BR-4 | Reported repeated identical Pet POSTs create separate records. Clients must account for retry duplicates. | No direct A rule mapping. FR-10 describes the reported current behavior. |

The assignment §2 p2 explicitly requires repeated requests without duplicates and independent readback after success and rejection. §5 p5 requires a controlled failed write followed by retry and a final state without duplicates. Report the FR-10/BR-4 behavior as a gap against that oracle. Decide the intended retry semantics and corresponding state transitions with B. Keep each member's rule IDs as authored. BR-3 proposes a record progression and the application has no documented Visit status lifecycle.

### Risks, triage and release

Member A's local combined report `i243081_EimanWasim_sqe-project.docx` was inspected. Appendix B contains ten product and four project risks and is the canonical source. Relevant scores are P1 role bypass 15, P2 birth-date boundary 15, P3 incorrect Owner–Pet association in Visit creation 16, P4 cross-owner Pet modification 20, P6 shared-record inconsistency 8, P7 submission before Pet loading 9 and P10 concurrent degradation 6. [Canonical criteria transcription and actuals](../test-management/TEST_PLAN.md#canonical-exit-criteria).

The team reports #7 High closed, #8 Medium open, #9 High open, #10 High open and #13 Medium open. Member B’s report records priority P1 for #9/#10, P2 for #13 and P3 for #8. Member A reports EC1 and EC2 met, EC3 unmet, EC4 met with deviation, EC5 met. Current release recommendation is **HOLD** on EC3. Member C independently verified the stated environment role checks and ordinary browser workflows only.

## Evidence and review boundary

Private originals in `target/member-c-phase13/` include the verbatim prompt, acquisition files, install/build logs, backend seed and runtime logs, proxy status, probe outputs, `suite-report.json`, `suite-report/index.html`, `suite-test-results/` and runner logs. Browser traces may contain credentials. Technical evidence maps to E-UC-01; assessed Member C use-case obligations remain pending. [Evidence register](EVIDENCE_REGISTER.md) · [Cumulative report](AREA_3_REPORT.md) · [Manual figures](SCREENSHOT_REGISTER.md).

The private JSON has SHA-256 `5D4CC711E860C64594081DA1AD0F5EE1F54F8D38F74603E64AF2E5D1DC5D1E4F`. The HTML entry point has SHA-256 `377E7FCA9BAB62C2C41FBE3B90900FC62547983E819149745EF4433337BF799B`. The Markdown summary is the credential-safe publication record.

Implementation review covers the pinned setup and runtime helpers and one read-only probe mode. Both setup profiles passed `-VerifyOnly`. The common helper rejected an occupied port 4200 with exit 1. The latest common and historical proxy starts used the final overlay implementation. The checkpoint stopped its owned process trees, cleaned their generated source overlays and verified ports 4200 and 9966 free. The existing scoped credentials, unique fixture names and direct readback already serve the demonstrated need. The shared lock, config and teammate tests retain their reviewed bytes. Phase 2 remains unstarted. [Handover](HANDOVER.md).

## Member B Area 2 completion

The student supplied Hamza’s final Word report and completion note. GitHub confirmed [PR #17](https://github.com/EimanW/sqe-petclinic-project/pull/17) merged into `master` at `0adb83254f73649d5359216683ef5ab38e4531e8`, with successful quality-gate and SonarCloud checks. The feature branch does not yet include the merge. Phase 2 will reconcile the actual Area 2 sources and RTM.

Member B reports 116 API passes, 3 skips and 7 expected failures. Five tested operations cover W1/W2, Pet editing and independent readback. API coverage was 93.33% (28 of 30 documented operation/status pairs). The OpenAPI regeneration demonstration changed the Pet name maximum from 30 to 20 and Visit description maximum from 255 to 100. Two identical Pet POSTs produced distinct records verified by independent readback.

FR-1 through FR-10 and BR-1 through BR-4 are in Member B’s test basis. BR-1 covers length and birth-date limits, BR-2 requires OWNER_ADMIN and a matching path association, BR-3 orders existing Owner, Pet creation and Visit booking, and BR-4 records observed duplicate POST behavior. The test basis must preserve the assignment’s no-duplicate oracle as a discrepancy to resolve.

Member B reports ten executable UC-3 and UC-4 flows passed against live Angular in Chromium in 26.0 s. UC-3 E3 is source evidence for #10 and is outside the ten executed flows. The defect log, Pareto and both Five Whys and Fishbone analyses for #9 and #10 are reported complete. Both defects remain open and EC3 remains HOLD. Member B’s supplied manual three-point baseline and AI-assisted actual are in the [effort log](EFFORT_LOG.md). Codex read his Word report and checked hosted metadata during closeout. Member C did not rerun Area 2 tests.

GitHub lists these paths in PR #17. Source inspection and reconciliation are pending in Phase 2.

- `docs/test-management/functional_requirements.md`
- `docs/test-management/use_cases_uc3_uc4.md`
- `docs/test-management/traceability_matrix.csv`
- `docs/test-management/traceability_matrix.md`
- `docs/test-management/defect_management_rca.md`
- `e2e/tests/uc3-uc4.spec.ts`
- `docs/ai-use-record-area2.md`

## Phase 1 closeout evidence

Codex backed up 100 PR #16 files (32,269,740 bytes) and verified source and backup by relative path and SHA-256. The scope is every root-level file in the run directory and all files under `suite-report/` and `suite-test-results/`. The 187 files under the reproducible `angular-temp/` cache were excluded. See `D:\SQE-Project\Private-Evidence-Backup\phase-1.3-closeout-20261129\pr16-sha256-manifest.csv`. The three publishable execution summaries remain versioned separately. No new application or regression was executed during closeout. [Figure verification](SCREENSHOT_REGISTER.md) · [Review record](AI_USE_RECORD.md).
