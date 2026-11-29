# Area 3 manual screenshot register

All seventeen registered PNGs (`A3-F01` through `A3-F17`) were captured personally by the student and embedded byte-for-byte once each in the approved screenshot-integration Word report at `D:\SQE-Project\reports\i243014_HuzaimaMalik_sqe-project.docx` (15 pages, SHA-256 `c05426c9bac90eb6a68d4635181e8a2a0004cec8f1b3862054422538ef526b37`). The historical sections below retain the Phase 1–8 capture instructions and verification history; the [completed 17-figure integration record](#manual-screenshot-integration-a3-f05-through-a3-f17) documents the subsequent manual capture session and full 17-figure hash/placement verification. The manual capture sessions and the earlier automated executions are distinct evidence.

## Start the manual reproduction

Use three PowerShell windows named **Backend**, **Frontend**, and **Verification**. Begin with both ports free, the restored Phase 1.3 helpers present, and the verified local Node, Angular and Maven caches retained. Finish any automated run first.

1. In **Backend**, run the following. The port check must show no listeners before you start. Leave the backend running and wait for `Started PetClinicApplication`.

   ```powershell
   Set-Location 'D:\SQE-Project\sqe-petclinic-project'
   git rev-parse HEAD
   git -C '../spring-petclinic-angular-22.3.0' rev-parse HEAD
   netstat.exe -ano -p TCP | Select-String '^\s*TCP\s+\S+:(9966|4200)\s+\S+\s+LISTENING'
   $env:MAVEN_USER_HOME = Join-Path $env:TEMP 'sqe-area3-phase12-maven'
   $repo = (Resolve-Path 'target/member-c-phase13/maven-repository').Path
   .\mvnw.cmd -B -ntp --offline "-Dmaven.repo.local=$repo" spring-boot:run '-Dspring-boot.run.profiles=h2,spring-data-jpa' '-Dspring-boot.run.arguments=--server.address=127.0.0.1'
   ```

   Expected revisions are `36ad46317225db739b085d6af8e7e4d98140327a` for the backend and `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe` for Angular. Record both SHAs and the local date and time for the manual session.

2. In **Verification**, create the photo directory and confirm the synthetic seed before entering any browser data. Use the two local seeded accounts described in the [team browser README](../../e2e/README.md). Enter passwords only into the credential prompt.

   ```powershell
   Set-Location 'D:\SQE-Project\sqe-petclinic-project'
   New-Item -ItemType Directory -Force 'D:\SQE-Project\Area3-Manual-Screenshots\' | Out-Null
   $admin = Get-Credential -UserName admin -Message 'Synthetic local Owner administrator'
   $vet = Get-Credential -UserName vet -Message 'Synthetic local veterinarian'
   .\scripts\team\verify-secured-h2.ps1 -Stage Seed -AdminCredential $admin -VetCredential $vet
   Get-Date -Format 'yyyy/MM/dd'
   ```

   The four core responses should be 401, 200, 200 and 403. George Franklin (Owner 1) must have only Leo (Pet 1), with an empty Visit list. Write down the date printed by the last command for A3-F03. If the seed differs, stop the backend and start a fresh one before proceeding.

3. In **Frontend**, run both commands after activating Node. Keep this window open when the second command starts the server. Wait until it prints `http://127.0.0.1:4200/`.

   ```powershell
   Set-Location 'D:\SQE-Project\sqe-petclinic-project'
   $node = (Resolve-Path 'target/member-c-phase13/node24-verified/node-v24.22.3-win-x64').Path
   $env:Path = "$node;$env:Path"
   $angularTemp = (New-Item -ItemType Directory -Path "target/member-c-phase13-manual-overlay-$([guid]::NewGuid().ToString('N'))").FullName
   $env:TEMP = $angularTemp
   $env:TMP = $angularTemp
   powershell.exe -NoProfile -File scripts/team/setup-angular.ps1 -Profile Common -VerifyOnly
   powershell.exe -NoProfile -File scripts/team/start-angular-runtime.ps1 -Mode Proxy -Profile Common
   ```

4. Use an InPrivate or Incognito browser window. Open `http://localhost:4200/petclinic/owners`. In the browser’s Basic authentication prompt, sign in as the synthetic local Owner administrator. Close any open credential prompt, password manager popup, DevTools and terminals before capture. Use **Win+Shift+S**, choose rectangular snip, select only the visible application or report overview, open the Snipping Tool notification and save with **Ctrl+S** into the specified directory. If a saved PNG contains credentials, exclude it and capture the screen again after closing the sensitive UI.

## A3-F01 Owner detail and seeded Pet

1. On `http://localhost:4200/petclinic/owners`, leave Last name blank and click **Find Owner**. Click **George Franklin**.
2. At `http://localhost:4200/petclinic/owners/1`, wait until **Owner Information** shows **George Franklin** and **Pets and Visits** lists **Leo**. Capture now, before opening Add Pet. Include both the Owner name and seeded Pet in the crop.
3. Save `A3-F01-owner-detail.png`. Use the caption “Owner Information displays George Franklin and the seeded Pet Leo through the secured Angular proxy.” Place it in report §2 after the setup paragraph. Associate it with E-UC-01 and the manual fresh-seed reproduction.

## A3-F02 Ready Add Pet form

1. On George’s detail page, click **Add New Pet**. Confirm the **Add Pet** form appears under `http://localhost:4200/petclinic/owners/1/pets/add` and wait for the **Owner** field to show **George Franklin**.
2. Capture before editing Pet name, birth date or type. Keep the heading and populated Owner field visible. Save `A3-F02-add-pet-owner-ready.png`.
3. Use the caption “The Add Pet form displays the selected Owner before any Pet fields are edited.” Place it at the A3-F02 position in report §3. Associate it with E-UC-01 and the manual reproduction, with the prior neutral readiness probe as supporting technical evidence.

## A3-F03 Synthetic Pet and Visit

1. Continue in the same **Add Pet** form. Enter name `Area3-Manual-01`, birth date `2024/06/15` and type **dog**. Press **Tab** after the date, choose the type, and click **Save Pet**. Wait for the return to `http://localhost:4200/petclinic/owners/1` and for `Area3-Manual-01` to appear.
2. Click **Add Visit** beside that Pet. The address is `http://localhost:4200/petclinic/pets/<assigned-pet-id>/visits/add`. Wait for **New Visit** to show both `Area3-Manual-01` and **George Franklin**. Type the date printed in **Verification** in `YYYY/MM/DD` format, press **Tab**, and enter `Area 3 manual checkup` as the description. Click **Add Visit**.
3. Wait for Owner Information at `http://localhost:4200/petclinic/owners/1` to show the Pet and its Visit row. Scroll so `Area3-Manual-01` and `Area 3 manual checkup` are visible together, then capture. Save `A3-F03-pet-visit-detail.png`.
4. Use the caption “Owner Information displays the synthetic Pet and its newly booked Visit after W1 and W2.” Place it at the A3-F03 position in report §3. Associate it with E-UC-01 and the separate manual run. Record the manual date and time, role and revision pair for A3-F01–F03.
5. Close the private browser window. Press **Ctrl+C** in **Frontend**, then in **Backend**. If the terminal asks `Terminate batch job (Y/N)?`, enter `Y`. Close **Frontend** to discard its temporary environment settings. In **Verification**, use the following. The listener check should be empty.

   ```powershell
   Remove-Variable -Name admin,vet -ErrorAction SilentlyContinue
   netstat.exe -ano -p TCP | Select-String '^\s*TCP\s+\S+:(9966|4200)\s+\S+\s+LISTENING'
   ```

## A3-F04 Latest independent Playwright report

The backend and frontend can stay stopped. Use one PowerShell window named **Report**. The HTML report contains restricted attachments. Capture the overview with the execution totals and Chromium project visible. Keep individual test details, screenshots, videos and traces closed.

```powershell
Set-Location 'D:\SQE-Project\sqe-petclinic-project'
$node = (Resolve-Path 'target/member-c-phase13/node24-verified/node-v24.22.3-win-x64').Path
$env:Path = "$node;$env:Path"
$report = (Resolve-Path 'target/member-c-phase13-pr16-20261128-223732/suite-report').Path
netstat.exe -ano -p TCP | Select-String '^\s*TCP\s+\S+:9323\s+\S+\s+LISTENING'
Set-Location e2e
node.exe ./node_modules/@playwright/test/cli.js show-report "$report" --host 127.0.0.1 --port 9323
```

1. Start `show-report` only when the 9323 check is empty. Open `http://127.0.0.1:9323/` and wait for the overview to load. Keep the **All** filter active. Capture after the totals and test list are visible.
2. Save `A3-F04-playwright-overview.png`. Use the caption “Chromium execution results for the 12 selected cases following PR #16 integration.” Place it at the A3-F04 position in report §3. Associate it with E-UC-01 and the independent PR #16 regression. The overview covers 12 selected cases. The inventory was 13, including the excluded UC-2 E3 case for defect #9.
3. Close the browser tab, press **Ctrl+C** in **Report**, and confirm the same port check is empty. Keep the original PNG with the other student captures. Keep the initial failed-run report separately in the existing private evidence tree.

## Verified original PNGs

The student captured A3-F01 to A3-F03 during one separate manual session on 29 November 2026 (Asia/Karachi). The paired revisions are backend `36ad46317225db739b085d6af8e7e4d98140327a` and frontend `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`. A3-F01 shows George Franklin and seeded Pet Leo (cat, born 2010-09-07), with no visits. A3-F02 shows the selected Owner, empty Pet fields and disabled Save Pet at the captured moment. A3-F03 shows Pet `Area3-Manual-01` (dog, born 2024-06-15) and its Visit of 2026-11-29, “Area 3 manual checkup.” Leo remains visible. Precise capture times, manual API responses and new record IDs were unspecified.

A3-F04 was captured by the student on 29 November from the existing independent Chromium report executed on 28 November. The display shows 12 passed and zero failed, flaky or skipped, with about 33.7 seconds reported. UC-2 E3 was excluded from the 13-case inventory.

| Original filename | Bytes | Pixels | SHA-256 |
| --- | ---: | --- | --- |
| `A3-F01-owner-detail.png` | 125,609 | 1917 × 1140 | `3682f7de96b434d26d95b06fb9c873c6364c31367a79f3ddb79f53d60eb80df9` |
| `A3-F02-add-pet-owner-ready.png` | 96,178 | 1917 × 1140 | `26c91948f242cc21311787727f2530ca3dac2848958222cf272a78e17017327c` |
| `A3-F03-pet-visit-detail.png` | 152,658 | 1917 × 1140 | `1ea5ed6fd634cea370543996d6cb6fd6b033dcec2b766b153a039139d747006b` |
| `A3-F04-playwright-overview.png` | 225,596 | 1917 × 1137 | `bbb3d0c48f5f8f9772c5c65a8d467ac651896b29e4c6c5962ff73ca29ab9d074` |

Codex decoded every original, verified the unchanged source directory inventory and hashes after generation, and checked a byte-identical private copy under `D:\SQE-Project\Private-Evidence-Backup\phase-1.3-closeout-20261129\Area3-Manual-Screenshots`. The four embedded Word media hashes match. All 6 rendered pages were visually inspected, including figure order, full-image fit and captions. Figure A3-F01 is in §2. Figures A3-F02 through A3-F04 are in §3.

## Phase 2 cumulative Word verification

Phase 2 required zero new screenshots. The cumulative report at `D:\SQE-Project\reports\i243014_HuzaimaMalik_sqe-project.docx` renders to six pages, with SHA-256 `0bfbc455b78df4d8dbffe5163bd26361910925af091f0b208ee0da9bd1b195bc`. The Phase 1 original with SHA-256 `7cc172b9efb1910495d33a61524b701d2b0088dc5f028c584c6c9c69fa7eebdf` has a private byte-identical backup. All four source PNGs retain the hashes above before and after the update. Each corresponding Word media entry matches its entire original byte-for-byte, with full aspect ratio, no crop, unchanged captions and original order. All six pages were inspected in the LibreOffice render. A3-F01 is on page 2, A3-F02 on page 3, and A3-F03 and A3-F04 on page 4. Page 6 contains the two use cases and ten flow summaries. The Word and Markdown headings, captions and flow rows agree. The new portable links use the feature branch and depend on later publication of the linked Phase 2 records. [Markdown report](AREA_3_REPORT.md) · [Private backup record](EVIDENCE_REGISTER.md#phase-2-private-preservation).

The independent ChatGPT review covered the six-page Word version at `0bfbc455b78df4d8dbffe5163bd26361910925af091f0b208ee0da9bd1b195bc`. Before closeout editing, that exact file was preserved at `D:\SQE-Project\Private-Evidence-Backup\phase-2-20261129\phase-2-reviewed.docx`. The Phase 2 closeout report differed only in the Phase 2 review-status sentence in §11. Its SHA-256 was `e3f22578f42210013533920cc671a60c567e79914e27f997a466ffcca6ebb030`. Subsequent Phase 2 validation rendered and inspected all six pages, verified the original page and figure order, and confirmed all four embedded PNGs were byte-identical to the student originals and the reviewed Word media.

## Phase 3 and Phase 4 deferred figures

All three are **PENDING STUDENT MANUAL CAPTURE AND INSERTION**. The source is the original automated report and its recorded trace. The student captures the report or trace view later. No application startup, browser test rerun, synthetic credentials or H2 reset is needed. Source runs used backend `c895f22e69b25a8a0bfd209fd1f7dcaae0481028` and Angular `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`.

Run in PowerShell from the team worktree. Open one report at a time. Use the corresponding `html` directory under the external private backup if the original directory is unavailable.

```powershell
$node = (Resolve-Path 'target/member-c-phase13/node24-verified/node-v24.22.3-win-x64/node.exe').Path
$run = (Resolve-Path 'target/member-c-phase34-20261129-033131-148').Path
# F05
& $node 'e2e/node_modules/@playwright/test/cli.js' show-report "$run/phase-3-final/html" --host 127.0.0.1 --port 9323
# After closing the F05 viewer with Ctrl+C, reopen for F06 and F07
& $node 'e2e/node_modules/@playwright/test/cli.js' show-report "$run/phase-4-measured/html" --host 127.0.0.1 --port 9323
```

| Figure, obligation and placement | Navigation and exact capture timing | Original filename and caption |
| --- | --- | --- |
| A3-F05 · Phase 3 · E-UC-03 · report §3, after Phase 3 Browser Results | Open `http://127.0.0.1:9323/` for `phase-3-final` at 03:43:30 Asia/Karachi on 29 November 2026. Clear search and select Passed. Expand the `uc5-uc6.spec.ts` group. Capture when the ten Chromium results and passed count are visible. No fixture display is needed. | `A3-F05-uc5-uc6-results.png` · Chromium results for the ten UC-5 and UC-6 cases in the final Phase 3 selection. |
| A3-F06 · Phase 4 · E-USAB-01 · report §4, first placeholder | Open the USAB-W1 case in `phase-4-measured` at 03:47:09 Asia/Karachi on 29 November 2026. Open its Trace, expand **Reject a future birth date and verify no Pet was created** and select the successful feedback assertion after the Enter keypress. In the **After** snapshot, confirm the Add Pet route `/petclinic/owners/1/pets/add`, Owner George Franklin, Pet `C4W1-b29edfdc`, visible **Birth date cannot be in the future** and disabled Save Pet. Capture while the invalid form is visible, before the correction step. | `A3-F06-future-birth-date-feedback.png` · Add Pet displays corrective feedback for a future birth date and keeps Save Pet disabled. |
| A3-F07 · Phase 4 · E-USAB-01 · report §4, second placeholder | In the same report, open USAB-W2 and its Trace. Expand **Submit with Enter and confirm the Visit in the selected Pet card**. Select the final successful Visit-row visibility assertion and the **After** snapshot at `/petclinic/owners/1`. Scroll the snapshot to the Pet card if needed. Capture the card for `C4W2-31620ba8` showing the 29 November 2026 Visit and description `C4 keyboard 31620ba8`. The keyboard-focus attachment remains the authoritative focus-order evidence. | `A3-F07-keyboard-visit-confirmation.png` · Owner Information shows the Visit booked by keyboard in the intended Pet card. |

Save the new PNGs in `D:\SQE-Project\Area3-Manual-Screenshots\`. Close other tabs and notifications and keep the trace Network panel, auth headers, local paths and unrelated tabs outside the frame. Verify the specified visible content before saving. If the trace viewer cannot display a saved state, retain the original technical evidence and leave that placeholder pending. Close trace tabs and stop the report with Ctrl+C after capture. [Phase 3](PHASE_3_RESULTS.md) · [Phase 4](PHASE_4_RESULTS.md).

## Phase 3 and Phase 4 cumulative Word verification

The updated report at `D:\SQE-Project\reports\i243014_HuzaimaMalik_sqe-project.docx` has SHA-256 `9b3a07a598bbac5e8531e05fa0ac87d83251bfcd2a720215f7672b9214a2760b`. All seven rendered pages were inspected for layout, table headers, figure order and captions. A3-F01 is on page 2, A3-F02 on page 3, and A3-F03/A3-F04 on page 4. The three placeholders appear on page 5. The original PNG files and embedded media match byte-for-byte before and after the update. The four Word drawing elements retain their source sizes and placement settings. The preserved Phase 2 Word report is in the [external entry backup](EVIDENCE_REGISTER.md#phase-3-and-phase-4-private-preservation).

## Phase 3 and Phase 4 review closeout

The independent review covered the seven-page Word report at SHA-256 `9b3a07a598bbac5e8531e05fa0ac87d83251bfcd2a720215f7672b9214a2760b`. A byte-identical copy is in the external private `phase34-20261129-033131-148\closeout` backup. The current local Word report has SHA-256 `efca562f277b7d25c71c40b08e4494b752641aa4c66487797498a8e10ae97aa0`. Codex edited only the review-status text in §11, in step with the cumulative Markdown, and separately verified the seven-page render. Six page rasters match the previous inspected report exactly. The revised text on page 6 was visually checked. All four original PNGs and embedded PNG bytes retain their historical hashes. A3-F05 through A3-F07 are still deferred, with the same placeholders and reopening commands. [Review provenance](AI_USE_RECORD.md#consolidated-independent-review-and-personal-confirmation).

## Phase 5 and Phase 6 deferred figures

All six figures below are **PENDING STUDENT MANUAL CAPTURE AND INSERTION**. A3-F05 through A3-F07 retain their existing instructions. Reopen the preserved reports without a new application run. The common source revisions are backend `aea2c1f990318285bf4fbf2cabd940a8580868b4` and Angular `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`. The demo sources are under `e2e/assessment/demo/`.

```powershell
$run = (Resolve-Path 'target/member-c-phase56-20261129').Path
# If the local originals are unavailable, set $run to D:\SQE-Project\Private-Evidence-Backup\phase56-20261129.
$node = (Resolve-Path 'target/member-c-phase13/node24-verified/node-v24.22.3-win-x64/node.exe').Path
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
# F08
Start-Process "$run/phase-5/baseline-01/owners-filtered.lighthouse-navigation.html"
# F09
& $edge ([uri]::new("$run/phase-5/baseline-01/edit-pet.axe.json").AbsoluteUri)
# F10, open these in separate windows and place them side by side
Start-Process "$run/phase-5/demo-01/demo-before.lighthouse-navigation.html"
Start-Process "$run/phase-5/demo-01/demo-after.lighthouse-navigation.html"
# F11, open http://127.0.0.1:9323/ after this starts
& $node 'e2e/node_modules/@playwright/test/cli.js' show-report "$run/phase-6/roles-03-html" --host 127.0.0.1 --port 9323
# F12 and F13, in separate tabs after the Playwright viewer is stopped
Start-Process "$run/phase-6/zap-review-02/zap-workflow-review.html"
Start-Process "$run/phase-6/maven-feed-reports/dependency-check-report.html"
```

| Figure, placement and obligation | Tool, execution, fixture and visible content | Filename and caption |
| --- | --- | --- |
| A3-F08 · §5, first new placeholder · E-A11Y-01 | Lighthouse 13.6.0, `baseline-01/owners-filtered`. Open the navigation summary. Capture all three scores (96/100/91) and the final Owners route. Expand the color-contrast audit if it can show the single George Franklin result without hiding the scores. The validated `Frank` filter returned Owner 1. | `A3-F08-filtered-owners-lighthouse.png` · Lighthouse records the filtered Owners screen and its three category scores. |
| A3-F09 · §5, second new placeholder · E-A11Y-02 | axe-core 4.14.1, `baseline-01/edit-pet.axe.json`, Pet 14, cat, Owner 1. Find the `label` violation, expand its result if the browser folds JSON, and capture the `critical` impact, `#type1` target and name failure. | `A3-F09-edit-pet-axe-label.png` · The full axe-core result identifies the unlabeled read-only Pet Type on Edit Pet. |
| A3-F10 · §5, third new placeholder · E-A11Y-03 | Lighthouse 13.6.0, `demo-01`, owned before/after pages with the same read-only cat field. Show the paired Accessibility scores 86 and 100 and the corresponding label audit states where both fit legibly. The source and original axe results supply the exact node comparison. | `A3-F10-label-before-after.png` · Matched Lighthouse reports show the Type label correction in the owned HTML demonstration. |
| A3-F11 · §6, first new placeholder · E-SEC-01 | Playwright 1.65.1, Chromium 159.0.8154.6, `roles-03`. Open the single SEC-W1-W2 case and its Steps. Capture SEC-ROLE-01 through 05 and their successful completion. Pet 16 and Visit 7 are the matching synthetic records. | `A3-F11-role-decisions.png` · Playwright records the five observed decisions across the two seeded roles. |
| A3-F12 · §6, second new placeholder · E-SEC-02 | ZAP 2.17.0, `zap-review-02` derived view of the `roles-03` proxy history. Show messages 70 and 76 with 201, the zero passive queue and alert header. The table contains sanitized metadata for Owner 1 and Pet 16. | `A3-F12-passive-zap-workflows.png` · Sanitized ZAP evidence links both HTTP 201 workflow messages to the drained passive queue. |
| A3-F13 · §6, third new placeholder · E-SEC-03 | Dependency-Check Maven 13.0.0, `maven-feed-reports`. Search the original HTML for `DOMPurify` or `CVE-2026-116804`, expand one Swagger UI bundle and show 3.4.16 with the three advisory IDs. The duplicate bundle reports the same advisories. No application fixture is needed. | `A3-F13-maven-dompurify-advisories.png` · Dependency-Check identifies the embedded DOMPurify version and its three unique advisories. |

Save new PNGs to `D:\SQE-Project\Area3-Manual-Screenshots\`. Check the selected content before saving. Keep tabs, address bar, usernames in private paths, raw proxy traffic, URLs with tokens and credentials outside the capture. Use the sanitized HTML for ZAP. Close all report tabs and stop the Playwright viewer with Ctrl+C. If required evidence is unavailable, leave its exact placeholder pending. [Phase 5 results](PHASE_5_RESULTS.md) · [Phase 6 results](PHASE_6_RESULTS.md)

## Phase 5 and Phase 6 cumulative Word verification

The prior seven-page file was backed up byte-for-byte at SHA-256 `efca562f277b7d25c71c40b08e4494b752641aa4c66487797498a8e10ae97aa0`. The independently reviewed nine-page Word report had SHA-256 `fce2bbb1f7d045fed80071f9e0600efdcf20cfebd26f7ca0311d9d602dd56a20` and is preserved privately at `D:\SQE-Project\Private-Evidence-Backup\phase56-20261129\report\phase56-reviewed.docx`.

## Phase 5 and Phase 6 review closeout

Following the passing independent supplied-artifact review and student personal review confirmation, static closeout updated only the §11 review-status and AI-use provenance sentence in `D:\SQE-Project\reports\i243014_HuzaimaMalik_sqe-project.docx`, preserving all results, tables, formatting, four embedded PNGs and nine deferred placeholders (`A3-F05` through `A3-F13`). The resulting nine-page Word report has SHA-256 `b3abc4a157cc4bc52e45a08384a778abf12000784cbc6d5af082c1acf9491a88` and is also backed up privately as `phase56-closeout.docx`. LibreOffice PDF export and Windows page rasterization confirmed 9 pages total: pages 1–7 and 9 matched the reviewed renders byte-for-byte, page 8 reflects only the updated §11 provenance text, A3-F01–F04 remain on pages 2–4 with unchanged embedded media SHA-256 hashes, A3-F05–F07 remain pending on page 5, A3-F08–F10 remain pending on page 6 and A3-F11–F13 remain pending on page 7. No manual figures were captured in this closeout.

## Phase 7 and Phase 8 deferred figures

A3-F05 through A3-F13 remain pending. A3-F14 through A3-F17 are **PENDING STUDENT MANUAL CAPTURE AND INSERTION.** Use the preserved evidence below. All four new figures use backend revision `9e71585bf6163919b5fb89a6e5ffd59e3ae62828`. Capture from PowerShell or a plain-text viewer. No browser navigation or live services are needed. Close the viewer on completion. Keep filesystem usernames, unrelated windows and any authentication material outside the capture. Save new figures under `D:/SQE-Project/Area3-Manual-Screenshots/`.

| Figure and placement | Exact source and visible content | Filename and caption |
| --- | --- | --- |
| A3-F14 · §7 · E-PERF-01–05 | `phase-7/performance-comparison.csv`, a derived comparison from the four original `p7-91db27e8f5ad-01` through `-04` k6 OSS 2.2.0 runs. Show the 1/1/5/5 VUs, measured seconds, p95 ms, req/s, failure percentage and thresholds. | `A3-F14-performance-comparison.png` · Four-run performance comparison against the frozen p95 and failure limits. |
| A3-F15 · §7 · E-PERF-04 | `phase-7/p7-91db27e8f5ad-03/k6.stdout.log`, original k6 OSS 2.2.0 output. Show the threshold block, p95 112.81 ms, failure 0.00%, five VUs, 286 completions and zero interruptions. | `A3-F15-k6-five-vu-output.png` · Original five-VU k6 output shows the completed workload, p95, threshold outcomes and zero interruptions. |
| A3-F16 · §8 · E-REC-01 | `phase-8/r8-20261129-03/maven.stdout.log`, original Maven 3.10.0 / Surefire 3.6.1 output. Show one test, zero failures/errors/skips, 31.80 s and BUILD SUCCESS. | `A3-F16-recovery-runner.png` · Original Surefire output shows the one executed recovery test and its result. |
| A3-F17 · §8 · E-REC-01 | `phase-8/recovery-checkpoints.json`, verified view of four original H2 2.5.252 JDBC snapshots from `r8-20261129-03` and their transaction observations. Show 0/0/0/1 intended rows, rollback for ID 14 and commit for ID 15, with zero orphan counts. | `A3-F17-recovery-state-checkpoints.png` · Four committed-state checkpoints show the rollback, restored baseline and exactly one intended Pet after replay. |

```powershell
$root = 'D:/SQE-Project/Private-Evidence-Backup/phase78-20261129-120824'

# A3-F14. Widen the terminal until all columns are visible.
Import-Csv (Join-Path $root 'phase-7/performance-comparison.csv') | Select-Object @{n='Run';e={$_.run.Substring($_.run.Length-2)}}, @{n='VUs';e={$_.targetVus}}, @{n='Seconds';e={'{0:F3}' -f [double]$_.measuredSeconds}}, @{n='Requests';e={$_.completedRequests}}, @{n='p95 ms';e={'{0:F3}' -f [double]$_.p95Ms}}, @{n='Req/s';e={'{0:F3}' -f [double]$_.completedPerSecond}}, @{n='Fail %';e={$_.unexpectedPercent}}, @{n='Limits passed';e={$_.latencyThresholdPassed -eq 'True' -and $_.failureThresholdPassed -eq 'True'}} | Format-Table -AutoSize

# A3-F15. Original threshold verdicts and final workload lines.
$k6 = Join-Path $root 'phase-7/p7-91db27e8f5ad-03/k6.stdout.log'
Get-Content -Encoding UTF8 $k6 | Select-String 'THRESHOLDS' -Context 0,7
Get-Content -Encoding UTF8 $k6 -Tail 5

# A3-F16. Filter the original Maven output without editing the log.
Get-Content (Join-Path $root 'phase-8/r8-20261129-03/maven.stdout.log') | Select-String 'Tests run:|BUILD SUCCESS|Total time:' | ForEach-Object Line

# A3-F17. Select the fields from the recorded state comparison.
$rec = Get-Content -Encoding UTF8 (Join-Path $root 'phase-8/recovery-checkpoints.json') -Raw | ConvertFrom-Json
$rec.checkpoints | Format-Table snapshot,intended,owners,pets,visits,orphanPets,orphanVisits -AutoSize
$rec.transactions | Format-Table insertedId,rowsVisibleBeforeCompletion,faultEnabled,completion -AutoSize
```

For a separate reproduction, use the [performance runbook](../../tests/team/performance/README.md) or [recovery runbook](../../tests/team/recovery/README.md) with a new private run directory. Label any image from that session as a reproduction. Its runner manages its own checkpoint service cleanup.

## Phase 7 and Phase 8 cumulative Word verification

The same Word path holds the ten-page report (SHA-256 `b1a3f730cc9ae831824c872d6c8e26eb02b94f92a541903f37cc3a145548d13a`). The prior nine-page bytes are preserved as `phase56-reviewed.docx` in the new private checkpoint. All ten pages were exported with LibreOffice and visually reviewed after Windows page rasterization. Earlier original A3-F01–F04 files and their embedded PNGs matched byte-for-byte before and after the edit. Only the document body and footer XML changed. A3-F05–F13 remain on pages 5–7 and A3-F14–F17 remain deferred on page 8. [Cumulative Markdown](AREA_3_REPORT.md).

## Phase 7 and Phase 8 review closeout

Following the passing independent supplied-artifact review (`phase78-independent-review.zip`, 176 manifest-matched entries) and student personal review confirmation, static closeout updated only the §11 review-status and AI-use provenance sentence in `D:\SQE-Project\reports\i243014_HuzaimaMalik_sqe-project.docx`, preserving all results, tables, formatting, four embedded PNGs, 17 figure captions and 13 deferred placeholders (`A3-F05` through `A3-F17`). The reviewed ten-page report (`b1a3f730cc9ae831824c872d6c8e26eb02b94f92a541903f37cc3a145548d13a`) is preserved privately at `D:\SQE-Project\Private-Evidence-Backup\phase78-20261129-120824\report\phase78-reviewed.docx`. The updated ten-page closeout Word report has SHA-256 `36f579cd6f7a0cf2590d640d7dbf19b449c2fac73a12e3164daf0c1a851e9398` and is backed up privately as `phase78-closeout.docx`. All four original PNGs and embedded Word media SHA-256 hashes remain unchanged. No manual figures were captured in this closeout.

## Manual screenshot integration (A3-F05 through A3-F17)

Following publication of the Phase 7 and Phase 8 closeout commits at `e09c6ae5944f7bd03cae978eaaaf2f3549dd4528` (44 original published Member C contributions), Muhammad Huzaima Malik personally captured all thirteen deferred screenshots (`A3-F05` through `A3-F17`) from the preserved Phase 3–8 artifacts in a separate manual capture session without rerunning the application, Playwright, Lighthouse, axe-core, ZAP, dependency scans, k6 or the recovery test. Precise wall-clock capture timestamps and student attended effort remain unspecified. ChatGPT visually reviewed and approved each newly captured screenshot individually.

Antigravity verified all seventeen PNG files in `D:\SQE-Project\Area3-Manual-Screenshots` without altering pixels, filenames, metadata or hashes; backed up the starting ten-page Word report (`36f579cd6f7a0cf2590d640d7dbf19b449c2fac73a12e3164daf0c1a851e9398`) and all seventeen PNGs under `D:\SQE-Project\Private-Evidence-Backup\manual-screenshots-20261129\`; embedded all thirteen new PNGs byte-for-byte into `D:\SQE-Project\reports\i243014_HuzaimaMalik_sqe-project.docx` with automatic image compression disabled (`w:doNotAutoCompressPictures`) and proportional aspect-locked scaling (`wp:extent` + `a:graphicFrameLocks noChangeAspect="1"`); exported and rasterized the complete 15-page PDF (`i243014_HuzaimaMalik_sqe-project.pdf`, SHA-256 `e12fc3e4a276f335232431d72aabc7ab531b2f0157cddca08474aa8c64429068`, 1,919,085 bytes) via LibreOffice; and visually inspected every rendered page. All seventeen original PNG hashes match their embedded Word media entries byte-for-byte, zero deferred placeholders remain, and the updated cumulative Word report has 15 pages and SHA-256 `c05426c9bac90eb6a68d4635181e8a2a0004cec8f1b3862054422538ef526b37` (2,246,969 bytes).

| Figure | Filename | Bytes | Pixels | Original & embedded SHA-256 | Word media & page | Obligation & section | Original provenance & actual capture method |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| `A3-F01` | `A3-F01-owner-detail.png` | 125,609 | 1917 × 1140 | `3682f7de96b434d26d95b06fb9c873c6364c31367a79f3ddb79f53d60eb80df9` | `word/media/image1.png` · p2 | E-UC-01 · §2 | Separate 29 Nov manual run (BE `36ad4631`, FE `9b5c39c0`); browser snip of Owner 1 & Leo. |
| `A3-F02` | `A3-F02-add-pet-owner-ready.png` | 96,178 | 1917 × 1140 | `26c91948f242cc21311787727f2530ca3dac2848958222cf272a78e17017327c` | `word/media/image2.png` · p3 | E-UC-01 · §3 | Separate 29 Nov manual run (BE `36ad4631`, FE `9b5c39c0`); browser snip of ready Add Pet form. |
| `A3-F03` | `A3-F03-pet-visit-detail.png` | 152,658 | 1917 × 1140 | `1ea5ed6fd634cea370543996d6cb6fd6b033dcec2b766b153a039139d747006b` | `word/media/image3.png` · p4 | E-UC-01 · §3 | Separate 29 Nov manual run (BE `36ad4631`, FE `9b5c39c0`); browser snip of `Area3-Manual-01` & Visit. |
| `A3-F04` | `A3-F04-playwright-overview.png` | 225,596 | 1917 × 1137 | `bbb3d0c48f5f8f9772c5c65a8d467ac651896b29e4c6c5962ff73ca29ab9d074` | `word/media/image4.png` · p4 | E-UC-01 · §3 | 28 Nov PR #16 run (BE `36ad4631`, FE `9b5c39c0`); browser snip of Playwright HTML report overview. |
| `A3-F05` | `A3-F05-uc5-uc6-results.png` | 187,864 | 1917 × 1140 | `26eff5ccccd728b4715c4eff0047b09f1bed1dc55d35f6440163f7d671fcfc9b` | `word/media/image5.png` · p5 | E-UC-03 · §3 | Phase 3 `phase-3-final` (BE `c895f22e`, FE `9b5c39c0`); browser snip of Playwright report (`uc5-uc6.spec.ts` expanded, 10 passed). |
| `A3-F06` | `A3-F06-future-birth-date-feedback.png` | 225,165 | 1917 × 1140 | `3bb14164ac678a801f2cf716edea9bd26483c1e145de087ebbdaaffb6dc799ff` | `word/media/image6.png` · p6 | E-USAB-01 · §4 | Phase 4 `phase-4-measured` (BE `c895f22e`, FE `9b5c39c0`); browser snip of USAB-W1 Playwright Trace Viewer (`toBeDisabled`). |
| `A3-F07` | `A3-F07-keyboard-visit-confirmation.png` | 264,979 | 1917 × 1140 | `73f24afa5eae736f293effe49b87e8406778e71b804d0fb42075bd7a525a2776` | `word/media/image7.png` · p6 | E-USAB-01 · §4 | Phase 4 `phase-4-measured` (BE `c895f22e`, FE `9b5c39c0`); browser snip of USAB-W2 Playwright Trace Viewer (`toBeVisible`). |
| `A3-F08` | `A3-F08-filtered-owners-lighthouse.png` | 134,273 | 1917 × 1141 | `528a135d176a259ad3ea5c0ee703262fec3e297d779b81faccc24083822047c6` | `word/media/image8.png` · p7 | E-A11Y-01 · §5 | Phase 5 `baseline-01` (BE `aea2c1f9`, FE `9b5c39c0`); browser snip of `owners-filtered.lighthouse-navigation.html` (96/100/91). |
| `A3-F09` | `A3-F09-edit-pet-axe-label.png` | 88,999 | 1632 × 831 | `155b0f3f7270a5edc7d9392044262d9d146b7641241536237f6363fb9a842213` | `word/media/image9.png` · p8 | E-A11Y-02 · §5 | Phase 5 `baseline-01/edit-pet.axe.json` (BE `aea2c1f9`, FE `9b5c39c0`); read-only PowerShell JSON extraction showing `label`/`critical`/`#type1`. |
| `A3-F10` | `A3-F10-label-before-after.png` | 196,384 | 1917 × 1137 | `a4aed6907c45b40c999f4972d07e7a825e963a8e7f9abd7fe2e7c06f4876c51f` | `word/media/image10.png` · p8 | E-A11Y-03 · §5 | Phase 5 `demo-01` owned HTML demo (86 vs 100 Accessibility); side-by-side browser snip of `demo-before` and `demo-after` Lighthouse HTML reports (not an upstream PetClinic fix). |
| `A3-F11` | `A3-F11-role-decisions.png` | 144,849 | 1917 × 1142 | `9919b844bc6edeff603dbc4812603d7e65d4a65aee57afc7693d7973b6c69000` | `word/media/image11.png` · p10 | E-SEC-01 · §6 | Phase 6 `roles-03` (BE `aea2c1f9`, FE `9b5c39c0`); browser snip of Playwright report filtered to `SEC-ROLE` steps 01–05. |
| `A3-F12` | `A3-F12-passive-zap-workflows.png` | 190,220 | 1917 × 1136 | `a25ef7d9cf96e7bda31f6d059a52be4379b8af46512fbf74afae235796e1a058` | `word/media/image12.png` · p10 | E-SEC-02 · §6 | Phase 6 `zap-review-02` (BE `aea2c1f9`, FE `9b5c39c0`); browser snip of sanitized `zap-workflow-review.html`. |
| `A3-F13` | `A3-F13-maven-dompurify-advisories.png` | 175,038 | 1917 × 1136 | `25015d809a0654d47f61333a90cbc30ae79c3c60f0d3f4d40765a5adad90a5b9` | `word/media/image13.png` · p11 | E-SEC-03 · §6 | Phase 6 `maven-feed-reports` (BE `aea2c1f9`); browser snip of `dependency-check-report.html` showing `swagger-ui-5.34.0.jar`, `DOMPurify@3.4.16` and `CVE-2026-116804`/`803`/`802`. |
| `A3-F14` | `A3-F14-performance-comparison.png` | 71,730 | 1630 × 431 | `bad97687cc6c6f97e0f28d41f84f723b8a25cf127172b1f64a25ef8bcfeb580f` | `word/media/image14.png` · p12 | E-PERF-01–05 · §7 | Phase 7 `performance-comparison.csv` (BE `9e71585b`); read-only PowerShell `Import-Csv` table of runs `01`–`04`. |
| `A3-F15` | `A3-F15-k6-five-vu-output.png` | 50,983 | 1630 × 432 | `05ab1796034d63a00f9972b9dd7d0dd2e3f479a5a8c40bd2b30d984bf26ab60e` | `word/media/image15.png` · p12 | E-PERF-04 · §7 | Phase 7 `p7-91db27e8f5ad-03/k6.stdout.log` (BE `9e71585b`); read-only PowerShell display of threshold verdicts and tail lines. |
| `A3-F16` | `A3-F16-recovery-runner.png` | 41,468 | 1632 × 221 | `f8dbb43bd2a6ca82058e4208ff7583059a3c9ab8046a61e810006f497c5202a8` | `word/media/image16.png` · p13 | E-REC-01 · §8 | Phase 8 `r8-20261129-03/maven.stdout.log` (BE `9e71585b`); read-only PowerShell extraction of Surefire summary and `BUILD SUCCESS`. |
| `A3-F17` | `A3-F17-recovery-state-checkpoints.png` | 53,199 | 1632 × 442 | `f5201be1ca179acdc1a08aa05a821d2f346e1c07f6da035acf7c1a551a5a56c6` | `word/media/image17.png` · p13 | E-REC-01 · §8 | Phase 8 `recovery-checkpoints.json` (BE `9e71585b`); read-only PowerShell table of 4 checkpoints and 2 transactions. |

ChatGPT independently reviewed the supplied integration archive and confirmed all seventeen figure placements and captions across the fifteen PDF pages. Twelve of the thirteen new originals matched the decoded pixels of their chat uploads. The archived A3-F17 original is one pixel different in width from its chat upload for an unknown reason. Its visible evidence matched the approved image, and the Word embedding matched the archived PNG byte-for-byte. The review accepted the unused space on page 11 and the need to zoom some terminal figures. Muhammad Huzaima Malik separately confirmed personal review on 29 November 2026.

## Phase 9A cumulative report

The cumulative update adds three Phase 9A pages after the approved historical report. The 18-page render was visually inspected. All fifteen historical pages matched the previous PDF pixel-for-pixel at the same 132 dpi. The updated DOCX SHA-256 is `7acc09fc77227b54b1919c8138e9784b7d9468fe04566017e8601ca0711f7173`. Its PDF render SHA-256 is `32372e8200337a29bee156add569d4a69fee967cd225ed2740fd887d3fec5efd`. The new pages inherit the historical “Through Phase 8” footer. Their section headings identify Phase 9A.

All 17 original screenshot SHA-256 values match the approved baseline and the corresponding Word media entries in the updated file. The document edit appended body content and retained all other package parts, drawing elements, captions, and namespace declarations. The review archive contains the complete 17-row hash verification. No supplemental manual figure is required for this checkpoint. The approved historical Word/PDF bytes are preserved in the private entry backup.

## Phase 9 final cumulative candidate

The one final namespace-preserving update kept the historical text and drawing XML, aside from attaching the first section boundary to the last historical paragraph. The original historical footer was retained and the Phase 9 pages reference a dedicated footer. The final candidate `i243014_HuzaimaMalik_sqe-project.docx` has SHA-256 `dea7b9f8a4dcf454cc14f1845a51e42a188f4daa316c91b04882715447cc2695`. All 17 original file and embedded Word media SHA-256 pairs and caption texts match the Phase 9A values. All filenames and original screenshot bytes remain intact. The pack includes the full 17-pair verification. Isolated PDF profile setup returned WinError 5 before the converter launched. There is no final rendered page count or visual comparison. The untouched Phase 9A Word and its 18-page PDF remain preserved. The candidate is retained in the final checkpoint and review archive.

## Installed final report figure verification

Both approved individual reports were rendered to 20 pages in ChatGPT's final review. The student confirmed personal review and authorized byte-for-byte installation. No deferred figure placeholders remain. All 17 student-captured PNGs in `D:/SQE-Project/Area3-Manual-Screenshots/` retain their registered filenames and hashes. Their bytes match the 17 corresponding `word/media/image*.png` entries in the installed DOCX. The original images and earlier report candidates remain preserved. The page references in the historical table above identify the earlier render.

- Installed Word SHA-256 `ecdf01a6d9b729c545bf5170d9ea537165fd4a839ea410904c5293909b0f3533`.
- Installed PDF SHA-256 `c8dd6d407aba68489ea6fb68b201b7e8aedbe5bb9975c714ae009d4ae40e9d3f`.

[Report locations and review evidence](EVIDENCE_REGISTER.md#installed-final-individual-report-and-closeout).
