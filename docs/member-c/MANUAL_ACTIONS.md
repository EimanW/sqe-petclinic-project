# Member C manual actions

Phases 0 through 8 are complete, reviewed and published (`e09c6ae5944f7bd03cae978eaaaf2f3549dd4528`, 44 original published Member C contributions). All thirteen deferred screenshots (`A3-F05` through `A3-F17`) have now been personally captured by Muhammad Huzaima Malik, individually visually reviewed by ChatGPT, and integrated into the 15-page cumulative Word report (`c05426c9...`). ChatGPT passed the independent review of the supplied integration archive and the student confirmed personal review. Remaining student/team actions include manual publication of the two documentation closeout commits, attended effort (`MA-08`), instructor durability interpretation and BSE-5A registration proof (`MA-09`), remaining verbatim prompt recovery and final layout review (`MA-10`), and Phase 9 team consolidation/viva/packaging (`MA-11`).

| ID and checkpoint | Purpose and prerequisite | Instructions and expected result | Evidence to return | Impact and status |
| --- | --- | --- | --- | --- |
| MA-01 · 1.1 | Record the student's reported review of the Angular setup checkpoint. | The reported scope is the 15 Member C Markdown files and the setup script covered by ChatGPT's review. Codex separately verified the seven raw and summary evidence files. | The review statement and two-commit authorization are recorded in the [AI-use record](AI_USE_RECORD.md). | Reported review and commit authorization complete. Individual student checks and changes remain unspecified. |
| MA-02 · 0.3 onward | Commit and push on the feature branch. Requires reviewed staging scope and separate authorizations. | Review `git status --short --branch` and `git diff --cached --name-status` before an authorized commit. Compare `git ls-remote origin refs/heads/master refs/heads/feat/area3-24i-3014` with the local snapshots before a separately authorized push. Verify the hosted feature tip after the push. | Commit SHA/parent and path list, read-only lookup output, push result and final HEAD/tracking/hosted refs. | Phase 1 publication verified at `9840ba6c29f04a01b18457ebc3f34b76db17d9ff`. Phase 2's three local commits are recorded in the handover. Codex verified the configured HTTPS credential as `huzaimamalik` via GitHub's authenticated user endpoint. Repeat that check and verify the origin and hosted tip immediately before the student's manual push. |
| MA-03 · 1.1–1.3 | Supply Git or download access if Codex cannot reach an approved service. Requires phase authorization and approved evaluation SHA for acquisition. | Run the [runbook's exact sibling acquisition](ENVIRONMENT.md#angular-acquisition-and-compatibility) in the student's PowerShell if needed. Use `git ls-remote https://github.com/spring-petclinic/spring-petclinic-angular.git HEAD refs/heads/master 'refs/tags/*'` when reference evidence is needed. Acquire Maven, npm and browser downloads only in the authorized checkpoint. | Command status, full checkout SHA, lock checksum and any first meaningful error. | Phase 1.1 GitHub, Node distribution and npm registry access succeeded in the approved session. Conditional for later authorized steps. |
| MA-04 · 1.1, 1.3, 5, 6 | Enable approved tool installations/version changes. Requires exact locked requirements. | Follow the [runbook](ENVIRONMENT.md#toolchain-on-2026-11-28). If the pinned engines require it, select an official exact Node release and record `node --version` and `npm.cmd --version`. Use the locked Playwright CLI for matched Chromium when missing; install the approved Lighthouse/axe and passive ZAP/dependency tooling only in their phases. | Exact versions, install/verification outcome and platform. | Phase 1.1 portable Node 24.22.3/npm 11.19.1 verified. Conditional for later authorized steps. |
| MA-05 · 1.2 durability plan / 8 if needed | Provide an approved isolated Docker engine/profile. Requires MA-09 storage decision or agreed recovery design. | Start Docker Desktop manually if required and verify `docker info --format '{{.ServerVersion}}'`. Follow the reviewed local profile/volume instructions with A. Confirm expected container/profile/volume before the durability or recovery run. | Engine version and relevant profile/volume identifier or startup error. | Conditional blocker for the Docker-based work. Pending. |
| MA-06 · 1.2, 5, 6 | Resolve a UI-only step when the runner cannot perform it. Requires the secured app, correct role and matching build. | Use logged-in Chrome DevTools Lighthouse or required passive GUI setup only when the automated route is unavailable. Return the original output. | Route, screen landmark, role and statuses or original report. | Phase 1.2 completed its browser probe without manual execution. Later GUI work is conditional. |
| MA-07 · 0.3–2 and 9 | Coordinate team ownership, requirements and current evidence. | Follow up with A and B using the message below. Record genuine replies before adopting shared changes or assessed cases. | Versioned paths, owner replies and genuine report links. | Ownership and test basis reconciled. A's UC-2 E3 assertion reachability and B's authoritative 26.0/28.1 s artifact remain open. |
| MA-08 · Each phase, especially 7 | Track effort as incurred and reserve a comparable k6 run window when needed. Requires owner availability and approved protocol for performance. | Give genuine prospective estimates before upcoming work and log actual person-hours as work happens. Separate attended effort and unattended elapsed time. In Phase 7 use the same machine and starting state and an agreed quiet run window. | Owner/dates/estimates, actual effort log and run-condition notes. | Prospective timing is time-sensitive. The quiet window gates comparable measured runs. Pending owner inputs. |
| MA-09 · 1.2, 2 and registration as soon as feasible | Resolve disputed assignment interpretations and registration evidence. | Ask the instructor what durable-storage proof they expect and whether the proposed state transition or compound rule qualifies if disputed. Confirm the BSE-5A Sheet row, repository/uniqueness and dates against the announcement and five-day rule. | Instructor guidance and restricted evidence of the row/date and announcement. | Interpretation gates affected storage/flows and registration evidence gates final scope claim. Authorized setup can proceed. Pending. |
| MA-10 · 0.3 onward, finish in 9 | Maintain original AI evidence and personal verification. | Follow the [prompt recovery index](AI_USE_RECORD.md#prompt-index-and-recovery), save exact prompts and full reviews privately, confirm backup and record what was personally checked or changed with dates. Before submission agree on restricted instructor access to originals. | Updated AI-use record and private backup/access confirmation without the prompt content in Git. | MA-01 tracks Phase 1.1 personal review. Earlier review statements and outstanding details are in the AI-use record. Remaining verification and disclosure gate final submission. |
| MA-11 · 9 | Verify own contribution, viva and final group archive. Requires approved criteria and actual results. | Rehearse a rerun and explain assertions and rule/spec change impact. Use the [viva notes](VIVA_PREPARATION.md). Confirm the PDF and ZIP filenames, public repo link, full `.git`, clean extraction and exclusions. Student/team handles the external submission. | Rerun note, personal review and archive manifest/extraction checks. | Blocks final delivery. Planned. |

Phase 1.1 confirmed both hosted refs through a read-only lookup. MA-02 describes the renewed check before any separately authorized push. A changed master ref warrants inspection and agreement before an integration decision.

## Optional screenshot catalogue

Use the [Phase 1.3 screenshot register](SCREENSHOT_REGISTER.md) for the current exact manual capture steps. Every image below is supplementary. The brief calls for genuine reports and execution evidence. Capture only after the named run or operation exists and use the [register’s storage rules](EVIDENCE_REGISTER.md#run-record-and-storage).

| Evidence ID and requirement | Screen or terminal | What must be visible | Prerequisite | Suggested filename |
| --- | --- | --- | --- | --- |
| E-SUB-01 · S02 | BSE-5A registration tab | Only the relevant row, its section and available registration date | Genuine registered row and privacy-safe view | `section-registration.png` |
| E-USAB-01 · C03, C04 | Local task form or actual Playwright report | Correction-specific feedback or keyboard/focus assertion context | Actual invalid-input or keyboard test executed | `usability-task-feedback.png` |
| E-A11Y-03 · C06 | Before and after instances of the selected key screen | Same screen state with the changed accessible element | Both tools run before and after under comparable conditions | `accessibility-screen-before.png`, `accessibility-screen-after.png` |
| E-SEC-01 · C07 | Sanitized local Playwright report | Role label, action and observed outcome | Real authorized/denied role checks completed | `security-role-result.png` |
| E-CI-02 · M10, F01 | GitHub PR checks view | Actual blocked state and failed required check, without secrets | Hosted blocked PR outcome exists and is accessible | `blocked-pr-check.png` |

## Copy-ready team message

Use the [handover](HANDOVER.md) and [commit log](COMMIT_LOG.md) to verify the authorized local contributions. Inspect the final Word layout and confirm the authenticated account independently of the Git author and committer.

**Eiman**

Hi Eiman, the separate vet browser checks and the existing API/state checks for UC-1 E3 and UC-2 E2 passed in our PR #16 selection. Could you share the private UC-2 E3 trace or assertion details from your 15.4 s run, including the status, before/after Visit count, and whether either browser assertion ran?

**Hamza**

Hi Hamza, your Word report records ten browser-runner passes in 26.0 s and the integrated records show ten in 28.1 s. Please identify the original report or run for each timing and which result should anchor final consolidation. Let's confirm the exactly-one recovered record oracle and retain your observed duplicate POST result.

Phase 2 requires zero new manual screenshots. The completed review covered the reports and ten planned flows. Outstanding inputs are actual attended effort, registration proof, teammate timing and trace corroboration, and instructor clarification of durability or rule eligibility if disputed. The student captures any necessary later report figures personally.

## Phase 3 and Phase 4 deferred work

Keep the completed independent and personal review records. Capture any later personal changes and actual attended effort when supplied. Capture and insert A3-F05–F07 from the saved report and trace views following the exact register steps. Any later Git operations are separate authorizations. [Handover](HANDOVER.md) · [Screenshot register](SCREENSHOT_REGISTER.md#phase-3-and-phase-4-deferred-figures).

## Manual publication preflight for Phases 3 and 4

Run this in PowerShell immediately before the student-controlled push. The Git helper response stays in memory and only the authenticated login is printed. Stop if any prerequisite fails.

```powershell
Set-Location -LiteralPath 'D:\SQE-Project\sqe-petclinic-project'
$feature = 'feat/area3-24i-3014'
$url = 'https://github.com/EimanW/sqe-petclinic-project.git'
$published = 'c895f22e69b25a8a0bfd209fd1f7dcaae0481028'
$identity = 'Muhammad Huzaima Malik <i243014@isb.nu.edu.pk>'
if ((git branch --show-current) -cne $feature -or
    (git remote get-url origin) -cne $url -or
    (git remote get-url --push origin) -cne $url -or
    (git config --get user.name) -cne 'Muhammad Huzaima Malik' -or
    (git config --get user.email) -cne 'i243014@isb.nu.edu.pk' -or
    (git var GIT_AUTHOR_IDENT) -cnotlike "$identity *" -or
    (git var GIT_COMMITTER_IDENT) -cnotlike "$identity *" -or
    @(git status --porcelain=v1 --untracked-files=all).Count -ne 0) {
    throw 'Unexpected branch, origin, identity or worktree state.'
}
if ((git rev-parse "refs/remotes/origin/$feature") -cne $published -or
    (git rev-list --left-right --count "HEAD...origin/$feature") -cne "7`t0") {
    throw 'The local branch or tracking baseline differs from the reviewed checkpoint.'
}
$head = git rev-parse HEAD
git log --reverse --format='%H %an <%ae> %cn <%ce> %s' "$published..$head"
# Compare the seven commits with the verified closeout chain before continuing.

& {
    $stored = @{}
    $previousPrompt = $env:GIT_TERMINAL_PROMPT
    $previousInteractive = $env:GCM_INTERACTIVE
    try {
        $env:GIT_TERMINAL_PROMPT = '0'
        $env:GCM_INTERACTIVE = 'never'
        $reply = "url=$url`n`n" | git credential fill 2>$null
        if ($LASTEXITCODE -ne 0) { throw 'Git could not select a stored credential.' }
        foreach ($line in $reply) {
            if ($line -match '^([^=]+)=(.*)$') { $stored[$Matches[1]] = $Matches[2] }
        }
        if (!$stored['password']) { throw 'No stored HTTPS credential selected.' }
        try {
            $user = Invoke-RestMethod -Uri 'https://api.github.com/user' -TimeoutSec 20 -ErrorAction Stop -Headers @{
                Authorization = 'Bearer ' + $stored['password']
                Accept = 'application/vnd.github+json'
                'User-Agent' = 'SQE-Publication-Preflight'
            }
        } catch { throw 'GitHub account verification failed.' }
        if ($user.login -cne 'huzaimamalik') { throw 'Unexpected GitHub account.' }
        $user.login
    } finally {
        $stored.Clear()
        Remove-Variable reply,line,Matches -ErrorAction SilentlyContinue
        $env:GIT_TERMINAL_PROMPT = $previousPrompt
        $env:GCM_INTERACTIVE = $previousInteractive
    }
}
$hosted = git ls-remote --exit-code origin "refs/heads/$feature"
if ($LASTEXITCODE -ne 0 -or ($hosted -split '\s+')[0] -cne $published) {
    throw 'The hosted feature tip changed or could not be verified.'
}
if ((git rev-parse HEAD) -cne $head) { throw 'Local HEAD moved during preflight.' }
```

After the preflight succeeds and the student chooses to publish, push the feature ref without force.

```powershell
git push origin refs/heads/feat/area3-24i-3014:refs/heads/feat/area3-24i-3014
if ($LASTEXITCODE -ne 0) { throw 'The manual push failed.' }
```

After the push, verify all three refs.

```powershell
git fetch --no-tags origin "refs/heads/${feature}:refs/remotes/origin/${feature}"
if ($LASTEXITCODE -ne 0) { throw 'Feature fetch failed.' }
$local = git rev-parse HEAD
$tracking = git rev-parse "refs/remotes/origin/$feature"
$hosted = git ls-remote --exit-code origin "refs/heads/$feature"
if ($LASTEXITCODE -ne 0 -or ($hosted -split '\s+')[0] -cne $local -or
    $tracking -cne $local -or $local -cne $head) { throw 'Local, tracking and hosted refs differ.' }
git status --short --branch
git rev-list --left-right --count "HEAD...origin/$feature"
"Verified feature SHA $local"
```

## Phase 5 and Phase 6 review, figures and manual publication preflight

ChatGPT passed the independent supplied-artifact review of [the consolidated review archive](EVIDENCE_REGISTER.md#phase-5-and-phase-6-private-preservation) and Muhammad Huzaima Malik confirmed personal review and authorized the [ten local contribution commits](COMMIT_LOG.md#authorized-phase-5-and-phase-6-contributions). The [figure register](SCREENSHOT_REGISTER.md#phase-5-and-phase-6-deferred-figures) reopens the retained reports for A3-F08 through A3-F13, and A3-F05 through A3-F07 keep their original instructions. All nine placeholders remain pending student capture and insertion.

Run this in PowerShell immediately before the student-controlled manual push of the ten Phase 5/6 local commits. The Git helper response stays in memory and only the authenticated login is printed. Stop if any prerequisite fails.

```powershell
Set-Location -LiteralPath 'D:\SQE-Project\sqe-petclinic-project'
$feature = 'feat/area3-24i-3014'
$url = 'https://github.com/EimanW/sqe-petclinic-project.git'
$published = 'aea2c1f990318285bf4fbf2cabd940a8580868b4'
$identity = 'Muhammad Huzaima Malik <i243014@isb.nu.edu.pk>'
if ((git branch --show-current) -cne $feature -or
    (git remote get-url origin) -cne $url -or
    (git remote get-url --push origin) -cne $url -or
    (git config --get user.name) -cne 'Muhammad Huzaima Malik' -or
    (git config --get user.email) -cne 'i243014@isb.nu.edu.pk' -or
    (git var GIT_AUTHOR_IDENT) -cnotlike "$identity *" -or
    (git var GIT_COMMITTER_IDENT) -cnotlike "$identity *" -or
    @(git status --porcelain=v1 --untracked-files=all).Count -ne 0) {
    throw 'Unexpected branch, origin, identity or worktree state.'
}
if ((git rev-parse "refs/remotes/origin/$feature") -cne $published -or
    (git rev-list --left-right --count "HEAD...origin/$feature") -cne "10`t0") {
    throw 'The local branch or tracking baseline differs from the closed-out checkpoint.'
}
$head = git rev-parse HEAD
git log --reverse --format='%H %an <%ae> %cn <%ce> %s' "$published..$head"
# Verify all ten commits match the closeout chain in COMMIT_LOG.md before pushing.

& {
    $stored = @{}
    $previousPrompt = $env:GIT_TERMINAL_PROMPT
    $previousInteractive = $env:GCM_INTERACTIVE
    try {
        $env:GIT_TERMINAL_PROMPT = '0'
        $env:GCM_INTERACTIVE = 'never'
        $reply = "url=$url`n`n" | git credential fill 2>$null
        if ($LASTEXITCODE -ne 0) { throw 'Git could not select a stored credential.' }
        foreach ($line in $reply) {
            if ($line -match '^([^=]+)=(.*)$') { $stored[$Matches[1]] = $Matches[2] }
        }
        if (!$stored['password']) { throw 'No stored HTTPS credential selected.' }
        try {
            $user = Invoke-RestMethod -Uri 'https://api.github.com/user' -TimeoutSec 20 -ErrorAction Stop -Headers @{
                Authorization = 'Bearer ' + $stored['password']
                Accept = 'application/vnd.github+json'
                'User-Agent' = 'SQE-Publication-Preflight'
            }
        } catch { throw 'GitHub account verification failed.' }
        if ($user.login -cne 'huzaimamalik') { throw 'Unexpected GitHub account.' }
        $user.login
    } finally {
        $stored.Clear()
        Remove-Variable reply,line,Matches -ErrorAction SilentlyContinue
        $env:GIT_TERMINAL_PROMPT = $previousPrompt
        $env:GCM_INTERACTIVE = $previousInteractive
    }
}
$hosted = git ls-remote --exit-code origin "refs/heads/$feature"
if ($LASTEXITCODE -ne 0 -or ($hosted -split '\s+')[0] -cne $published) {
    throw 'The hosted feature tip changed or could not be verified.'
}
if ((git rev-parse HEAD) -cne $head) { throw 'Local HEAD moved during preflight.' }
```

After the preflight succeeds and the student chooses to publish, push the feature ref without force:

```powershell
git push origin refs/heads/feat/area3-24i-3014:refs/heads/feat/area3-24i-3014
if ($LASTEXITCODE -ne 0) { throw 'The manual push failed.' }
```

After the push, verify all three refs:

```powershell
git fetch --no-tags origin "refs/heads/${feature}:refs/remotes/origin/${feature}"
if ($LASTEXITCODE -ne 0) { throw 'Feature fetch failed.' }
$local = git rev-parse HEAD
$tracking = git rev-parse "refs/remotes/origin/$feature"
$hosted = git ls-remote --exit-code origin "refs/heads/$feature"
if ($LASTEXITCODE -ne 0 -or ($hosted -split '\s+')[0] -cne $local -or
    $tracking -cne $local -or $local -cne $head) { throw 'Local, tracking and hosted refs differ.' }
git status --short --branch
git rev-list --left-right --count "HEAD...origin/$feature"
"Verified feature SHA $local"
```

## Phase 7 and Phase 8 review, deferred figures and manual publication preflight

MA-02 Phase 5/6 publication was verified at `9e71585bf6163919b5fb89a6e5ffd59e3ae62828`, and Phase 7/8 publication was subsequently verified at `e09c6ae5944f7bd03cae978eaaaf2f3549dd4528`. ChatGPT passed the independent supplied-artifact review (`phase78-independent-review.zip`, 176 manifest-matched entries), Muhammad Huzaima Malik confirmed personal review, and Antigravity completed static closeout and the eleven local contribution commits (`COMMIT_LOG.md#authorized-phase-7-and-phase-8-contributions`). Subsequently, Muhammad Huzaima Malik personally captured all 13 deferred screenshots (`A3-F05` through `A3-F17`), ChatGPT visually approved each screenshot individually, and Antigravity integrated them into the 15-page cumulative Word report (`SCREENSHOT_REGISTER.md#manual-screenshot-integration-a3-f05-through-a3-f17`). MA-08 still needs actual attended effort. MA-09 still needs instructor storage interpretation and BSE-5A registration/date evidence. MA-10 still needs remaining verbatim prompt recovery, personal final-layout verification (Phase 9) and restricted instructor evidence arrangements. Phase 9 remains unstarted.

## Manual screenshot closeout publication

Run this in PowerShell immediately before publishing the two local documentation commits. Compare the printed commit metadata and paths with the verified closeout archive and the [contribution references](HANDOVER.md#manual-screenshot-closeout-contributions). The credential helper response stays in memory, and only the authenticated login is printed. Stop if a check fails.

```powershell
Set-Location -LiteralPath 'D:\SQE-Project\sqe-petclinic-project'
$feature = 'feat/area3-24i-3014'
$url = 'https://github.com/EimanW/sqe-petclinic-project.git'
$published = 'e09c6ae5944f7bd03cae978eaaaf2f3549dd4528'
$identity = 'Muhammad Huzaima Malik <i243014@isb.nu.edu.pk>'
if ((git branch --show-current) -cne $feature -or
    (git remote get-url origin) -cne $url -or
    (git remote get-url --push origin) -cne $url -or
    (git config --get user.name) -cne 'Muhammad Huzaima Malik' -or
    (git config --get user.email) -cne 'i243014@isb.nu.edu.pk' -or
    (git var GIT_AUTHOR_IDENT) -cnotlike "$identity *" -or
    (git var GIT_COMMITTER_IDENT) -cnotlike "$identity *" -or
    @(git status --porcelain=v1 --untracked-files=all).Count -ne 0) {
    throw 'Unexpected branch, origin, identity or worktree state.'
}
if ((git rev-parse "refs/remotes/origin/$feature") -cne $published -or
    (git rev-list --left-right --count "HEAD...origin/$feature") -cne "2`t0") {
    throw 'The local branch or tracking baseline differs from the closed-out checkpoint.'
}
$head = git rev-parse HEAD
git log --reverse --format='%H %P %an <%ae> %cn <%ce> %s' --name-only "$published..$head"
# Verify both commits against the closeout archive before pushing.

& {
    $stored = @{}
    $previousPrompt = $env:GIT_TERMINAL_PROMPT
    $previousInteractive = $env:GCM_INTERACTIVE
    try {
        $env:GIT_TERMINAL_PROMPT = '0'
        $env:GCM_INTERACTIVE = 'never'
        $reply = "url=$url`n`n" | git credential fill 2>$null
        if ($LASTEXITCODE -ne 0) { throw 'Git could not select a stored credential.' }
        foreach ($line in $reply) {
            if ($line -match '^([^=]+)=(.*)$') { $stored[$Matches[1]] = $Matches[2] }
        }
        if (!$stored['password']) { throw 'No stored HTTPS credential selected.' }
        try {
            $user = Invoke-RestMethod -Uri 'https://api.github.com/user' -TimeoutSec 20 -ErrorAction Stop -Headers @{
                Authorization = 'Bearer ' + $stored['password']
                Accept = 'application/vnd.github+json'
                'User-Agent' = 'SQE-Publication-Preflight'
            }
        } catch { throw 'GitHub account verification failed.' }
        if ($user.login -cne 'huzaimamalik') { throw 'Unexpected GitHub account.' }
        $user.login
    } finally {
        $stored.Clear()
        Remove-Variable reply,line,Matches -ErrorAction SilentlyContinue
        $env:GIT_TERMINAL_PROMPT = $previousPrompt
        $env:GCM_INTERACTIVE = $previousInteractive
    }
}
$hosted = git ls-remote --exit-code origin "refs/heads/$feature"
if ($LASTEXITCODE -ne 0 -or ($hosted -split '\s+')[0] -cne $published) {
    throw 'The hosted feature tip changed or could not be verified.'
}
if ((git rev-parse HEAD) -cne $head) { throw 'Local HEAD moved during preflight.' }
```

After the preflight succeeds and the student chooses to publish, push the feature ref without force:

```powershell
git push origin refs/heads/feat/area3-24i-3014:refs/heads/feat/area3-24i-3014
if ($LASTEXITCODE -ne 0) { throw 'The manual push failed.' }
```

After the push, verify all three refs:

```powershell
git fetch --no-tags origin "refs/heads/${feature}:refs/remotes/origin/${feature}"
if ($LASTEXITCODE -ne 0) { throw 'Feature fetch failed.' }
$local = git rev-parse HEAD
$tracking = git rev-parse "refs/remotes/origin/$feature"
$hosted = git ls-remote --exit-code origin "refs/heads/$feature"
if ($LASTEXITCODE -ne 0 -or ($hosted -split '\s+')[0] -cne $local -or
    $tracking -cne $local -or $local -cne $head) { throw 'Local, tracking and hosted refs differ.' }
git status --short --branch
git rev-list --left-right --count "HEAD...origin/$feature"
"Verified feature SHA $local"
```

## Phase 9A human and team actions

| Owner | Required input or action | Actual status |
| --- | --- | --- |
| Student | Supply the BSE-5A registration row, repository uniqueness evidence, announcement date and registration date for the five-day check. | Pending. |
| Student and A/B | Confirm estimates and record attended person-hours for comparable scope. | C and A actuals pending. A has a 30.83 h retrospective estimate. B has 5.0 h owner-reported AI-assisted actual against a 15.67 h manual estimate, with estimate date and comparable effort scope to confirm. |
| Student and instructor | Confirm whether assignment storage must survive process restarts, and authorize the durable profile if required. | Pending. The H2 rollback test checks committed rows within a running database. The prior restart demonstration showed loss of H2 data. |
| Student | Recover the remaining exact original AI prompts and reviews, arrange restricted instructor access and personally verify the Phase 9A report and results. | The Phase 9A prompt was backed up. Prior screenshot review is complete. Current final verification is pending. |
| A and B | Complete the missing automated gate selections, full browser rejections and UC-3 E3. Supply original artifacts for the 26.0 s and 28.1 s reports and reconcile #8/#13 and stale #9 API skips. | Owner-controlled evidence and changes pending. |
| A and C | Review the five-VU latency failure under the same frozen protocol and an agreed quiet run window. | Three runs met latency. Run 4 exceeded 750 ms. The threshold and raw failure remain in the review. |
| Team | Coordinate final report scope and release wording, then rehearse each owned test and live rule/spec change for viva. Verify the eventual final PDF and ZIP with .git against the assignment. | Pending after Phase 9A independent and student review. |

The student published the prior screenshot closeout at 8921fd2. The Phase 9A checkpoint stopped at independent and student review. The final closeout status appears below. [Results and CI proposal](PHASE_9_REGRESSION_RESULTS.md).

## Final student and team actions

| Owner | Exact remaining input or action | Acceptance evidence |
| --- | --- | --- |
| Muhammad and team | Obtain the actual BSE-5A Sheet row, repository identifier, section uniqueness confirmation and dated announcement and registration evidence. | Actual BSE-5A row and timestamps, verified within the brief's window. |
| Muhammad | Record dated activity and attended person-hours for each phase, including screenshot capture and report/review time if attended. Confirm the prospective estimate baseline or flag it as unapproved. | Comparable planned and actual effort with student-confirmed dates. |
| Eiman and Hamza | Provide comparable estimates and actual attended effort with matched scope, baseline date and deviations. | A's actuals and B's date/scope evidence. Keep B's existing 5.0 h retrospective statement attributed. |
| Muhammad and instructor | Ask whether the brief requires a restart-surviving database and supply the actual answer. If required, obtain team authorization for a durable demonstration. | Dated interpretation and, when required, independent restart-survival evidence. |
| Muhammad and each author | Supply remaining exact AI prompts, their provenance and dated account of actual personal checks or changes. | Original messages and human verification, with private instructor access where appropriate. |
| Eiman | Review the CI proposal and coordinate authorized integration. After feature publication, coordinate the protected-master PR and check required status. For all-level CI supply PR/master runs with the required nonempty suites and blocking failure propagation. | Genuine runner evidence and accepted required status. |
| Hamza | Supply the attributable post-fix runner files, reconcile browser-visible E2 assertions and timing claims, and disposition #8/#13. | [Member B action request](PHASE_9_FINAL_ASSESSMENT.md#issues-requiring-member-b-disposition). |
| Muhammad | Independent review, personal review and installation of the verified 20-page pair are complete. Run the manual publication preflight and feature push. | Final local, tracking and hosted feature refs agree. |
| A/B/C | Record formal acceptance of the scoped RELEASE and disposition residual risks. All three members have reported RELEASE. | Dated team decision and assigned risk ownership. |
| A/B/C | Combine the group report and repository ZIP including `.git`. Verify public URL/access, required filename, evidence access, history and clean extraction with setup. | One official group PDF and one ZIP, plus clean-extraction results. |
| Muhammad | Rehearse a selected test and prediction for a changed rule or OpenAPI constraint before the viva. | Student-led command, assertions, gate prediction and explanation. |

## Final feature publication preflight

Run from the repository root in PowerShell. Check `HEAD` and the four contribution records against the private closeout archive. If refs moved, inspect the new changes before proceeding.

```powershell
& {
    $ErrorActionPreference = 'Stop'
    $feature = 'feat/area3-24i-3014'
    $featureRef = "refs/heads/$feature"
    $published = '8921fd2a59147f28a85b5388fc3a5f4a95fec122'
    $reviewedMaster = '7f289284ee71d81f9d1fb966f078f54b526c6e18'
    $url = 'https://github.com/EimanW/sqe-petclinic-project.git'
    $identity = 'Muhammad Huzaima Malik <i243014@isb.nu.edu.pk>'
    if ((git branch --show-current) -cne $feature -or
        (git remote get-url origin) -cne $url -or
        (git remote get-url --push origin) -cne $url -or
        (git config --get user.name) -cne 'Muhammad Huzaima Malik' -or
        (git config --get user.email) -cne 'i243014@isb.nu.edu.pk' -or
        (git var GIT_AUTHOR_IDENT) -cnotlike "$identity *" -or
        (git var GIT_COMMITTER_IDENT) -cnotlike "$identity *" -or
        @(git status --porcelain=v1 --untracked-files=all).Count -ne 0) {
        throw 'Unexpected branch, URL, identity or worktree state.'
    }
    $head = git rev-parse HEAD
    $previousPrompt = $env:GIT_TERMINAL_PROMPT
    $previousInteractive = $env:GCM_INTERACTIVE
    $selected = @{}
    try {
        $env:GIT_TERMINAL_PROMPT = '0'
        $env:GCM_INTERACTIVE = 'never'
        $reply = ("url=$url" + [char]10 + [char]10) | git credential fill 2>$null
        if ($LASTEXITCODE -ne 0) { throw 'No stored Git HTTPS credential selected.' }
        foreach ($line in $reply) {
            if ($line -match '^([^=]+)=(.*)$') { $selected[$Matches[1]] = $Matches[2] }
        }
        if (!$selected['password']) { throw 'The selected HTTPS credential has no password.' }
        try {
            $account = Invoke-RestMethod -Uri 'https://api.github.com/user' -TimeoutSec 20 -ErrorAction Stop -Headers @{
                Authorization = 'Bearer ' + $selected['password']
                Accept = 'application/vnd.github+json'
                'User-Agent' = 'SQE-Publication-Preflight'
            }
        } catch { throw 'GitHub account verification failed.' }
        if ($account.login -cne 'huzaimamalik') { throw 'Unexpected GitHub account.' }
        $hosted = @(git ls-remote --exit-code origin $featureRef refs/heads/master)
        if ($LASTEXITCODE -ne 0 -or
            $hosted -cnotcontains ($published + [char]9 + $featureRef) -or
            $hosted -cnotcontains ($reviewedMaster + [char]9 + 'refs/heads/master')) {
            throw 'Hosted refs differ from the reviewed refs.'
        }
        "Git-selected account verified as $($account.login)"
    } finally {
        $selected.Clear()
        Remove-Variable reply,line,Matches,account -ErrorAction SilentlyContinue
        $env:GIT_TERMINAL_PROMPT = $previousPrompt
        $env:GCM_INTERACTIVE = $previousInteractive
    }
    git merge-base --is-ancestor $published HEAD
    if ($LASTEXITCODE -ne 0 -or
        (git rev-parse "refs/remotes/origin/$feature") -cne $published -or
        (git rev-parse HEAD) -cne $head) { throw 'Unexpected publication ancestry or refs.' }
    git log --reverse --first-parent --no-merges --format='%H %P %an <%ae> %cn <%ce> %s' "$published..$head"
    "Verified local HEAD $head. Compare this SHA and the four contributions with the closeout archive."
}
```

After the preflight and SHA comparison succeed, use the non-force feature push.

```powershell
git push origin refs/heads/feat/area3-24i-3014:refs/heads/feat/area3-24i-3014
if ($LASTEXITCODE -ne 0) { throw 'Feature push failed.' }
git fetch --no-tags origin refs/heads/feat/area3-24i-3014:refs/remotes/origin/feat/area3-24i-3014
if ($LASTEXITCODE -ne 0) { throw 'Feature fetch failed.' }
$local = git rev-parse HEAD
$tracking = git rev-parse refs/remotes/origin/feat/area3-24i-3014
$hosted = git ls-remote --exit-code origin refs/heads/feat/area3-24i-3014
if ($LASTEXITCODE -ne 0 -or $tracking -cne $local -or
    ($hosted -split '\s+')[0] -cne $local) { throw 'Local, tracking and hosted feature refs differ.' }
git status --short --branch
git rev-list --left-right --count HEAD...origin/feat/area3-24i-3014
"Verified published feature $local"
```

Expect zero ahead and zero behind after the push. Member A coordinates the feature-to-master PR and protected-master integration.
