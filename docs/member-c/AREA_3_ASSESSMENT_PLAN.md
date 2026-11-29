# Area 3 assessment and implementation plan

Phases 3 and 4 assessments are recorded in the [browser results](PHASE_3_RESULTS.md) and [usability results](PHASE_4_RESULTS.md). Phase 6 outcomes are in [Phase 6 results](PHASE_6_RESULTS.md). This plan retains the approved design for reproducibility and future phases. Requirement IDs refer to the [assignment checklist](REQUIREMENTS_CHECKLIST.md). FR and BR IDs refer to [canonical requirements](../test-management/functional_requirements.md). E-IDs refer to the [evidence register](EVIDENCE_REGISTER.md). Risk scores and release targets remain in Member A's Appendix B and the [shared test plan](../test-management/TEST_PLAN.md#canonical-exit-criteria). Assessments use the secured local copy and synthetic records.

## Phase 3 browser implementation

**Scope and acceptance.** S03/S09/C01/C02/M05, FR-1/2/4/6/7/8, BR-2/3 and P5/P6/P7. Implement precisely the ten titles in [the specification](UC5_UC6_SPECIFICATIONS.md) in `e2e/tests/uc5-uc6.spec.ts`. Expect ten discovered Chromium cases (five per use case, one main, two alternatives and two exceptions each). Review discovery against the flow list. Execute every case and retain real results, failures and attached state checks (E-UC-03/04). Passing acceptance requires every required browser and independent readback assertion to meet the intended oracle. Document genuine deviations. Keep setup failure, expected defect, skipped and ordinary failure distinct. Team-wide acceptance separately needs A/B evidence and compliance review of existing API-only and hybrid cases.

**Phase 3 entry and UC-5 main refinement.** Confirm the Phase 2 publication status, obtain the separate Phase 3 authorization and verify the pinned environment and seed. In the existing UC-5 main, open Add Pet after successful Owner selection. Check the exact route and wait for the read-only Owner field to contain the selected Owner's full name before the independent no-write check. Preserve the ten-title inventory. Keep A/B browser evidence gaps assigned to their owners while implementing C's independent flows.

**Configuration.** [Playwright](../../e2e/playwright.config.ts) has one Chromium project, one worker, zero retries, trace, screenshots and video, and the localhost 4200 base URL. [Lockfile](../../e2e/package-lock.json) resolves Playwright 1.65.1. Reuse the project's normal browser fixtures and separate API request contexts. Existing helpers in A/B specs are local to those suites, their data and credentials are bound to their cases, and A's spec shares a serial Pet. Keep small local helpers in the new spec for typed readback, resource readiness and exact card selection. Extract a Member C fixture file only if a documented need emerges when Phase 4 starts. Use no extra project or lockfile and no serial dependency. B's snapshot normalization by persisted ID is the pattern.

**Setup and oracles.** Use the [verified Java 21 H2 process, seed check, common Angular proxy and portable Node setup](ENVIRONMENT.md#phase-13-common-frontend-and-browser-run). Fixture writes are restricted to unique synthetic records and checked before classification of the assessed action. Use separate fresh browser contexts for setup and assessment when called for. Use a separate authenticated API context with base `http://127.0.0.1:9966/petclinic/api/` and relative endpoint paths for readback. Resolve credentials from process-local values and dispose contexts in teardown. IDs come from validated response bodies. Use unique tokens, date values computed once on the local test clock and known seed IDs only after verifying them. Compare sorted IDs, fields and Visit histories across direct Owner and scoped Pet reads before and after. Verify no writes after fixture setup for read/draft/error flows by collecting relevant requests until terminal UI and independent read checks finish. Preserve both visible and stored-state diagnostics when an oracle fails. Capture mandatory state and browser observations separately before final verdict where safe, so a failed response check cannot skip the other observation.

**Selectors and timing.** Register relevant response listeners before clicking or navigating and match method, exact path/query and terminal status as appropriate. An initial Basic 401 challenge can precede authenticated success. Confirm a rendered landmark, exact Owner name and the actual Pet card/cells. Scope `Add Visit` to the intended `app-pet-list` card with identity checks and scope history to the actual `app-visit-list` below New Visit. For missing data, wait for the visible feedback before checking absence. Use rendered invariants in addition to GET waits. PR #15 proves the value of both Owner and Pet readiness and PR #16 demonstrates visible rejection plus an independent persisted-state oracle. Use no fixed sleeps or network-idle readiness. As specified, no fault route overrides are needed. Keep HARs, traces and HTML/JSON outputs private, review them for sensitive headers before releasing derived evidence, and preserve raw runs separately.

**Exact future runner.** Use the node.exe from the trusted portable Node tree on PATH and the verified Chromium cache from the runbook if it still matches the lock. In a separate PowerShell after both servers and the verified seed are ready, use the scoped file selection. These commands are for the approved implementation phase.

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path $env:TEMP 'sqe-area3-phase12-chromium'
$area3Credential = Get-Credential -UserName admin -Message 'Local synthetic Owner administrator'
$env:PETCLINIC_LOCAL_ADMIN_PASSWORD = $area3Credential.GetNetworkCredential().Password
$area3Run = (New-Item -ItemType Directory -Path ("target/member-c-phase3-" + (Get-Date -Format yyyyMMdd-HHmmss-fff))).FullName
$env:PLAYWRIGHT_HTML_OUTPUT_DIR = Join-Path $area3Run 'playwright-report'
$env:PLAYWRIGHT_JSON_OUTPUT_FILE = Join-Path $area3Run 'results.json'
Push-Location e2e
try {
    node.exe ./node_modules/@playwright/test/cli.js test tests/uc5-uc6.spec.ts --project=chromium --list --reporter=list
    if ($LASTEXITCODE -ne 0) { throw 'Playwright discovery failed' }
    # Confirm the ten titles match the reviewed specification before measuring.
    node.exe ./node_modules/@playwright/test/cli.js test tests/uc5-uc6.spec.ts --project=chromium --reporter=list,json,html --output (Join-Path $area3Run 'test-results')
    $area3Exit = $LASTEXITCODE
    "Playwright execution exit=$area3Exit"
} finally {
    Pop-Location
    Remove-Item Env:PETCLINIC_LOCAL_ADMIN_PASSWORD -ErrorAction SilentlyContinue
}
```

Record source commits, tool versions, commands, exit codes, per-test browser/report evidence and readback snapshots. Report unexpected passes explicitly if a separately approved defect-specific annotation is ever added. Restart the isolated backend before reruns to restore the checked seed. Stop both foreground runtimes when finished.

## Phase 4 usability tasks

| Assignment IDs and risk | Workflow, screen and Playwright technique | Evidence and proposed acceptance | Preconditions and dependency |
| --- | --- | --- | --- |
| C03, C04 · FR-2/3 · BR-1 · P2/P6 | W1 Add Pet on Owner 1. Use the date rejection whose message says `Birth date cannot be in the future`. Check the disabled submit, correct to a valid date, verify the feedback clears and save. | E-USAB-01. Browser returns to Owner Information and exact new Pet appears in its card, with 201 and independent same-Owner readback. Preserve error-before and success-after assertions. | Synthetic fresh Pet name, existing Owner and type, aligned calendar. Reuse ready checks. Confirm the form shows correction feedback. |
| C03, C04 · FR-6/7/8 · BR-3 · P6/P7 | W2 New Visit on a verified W1 Pet. Use Tab/Shift+Tab as needed and keyboard input. Assert date input, datepicker-toggle focus if encountered, description, Back and Add Visit in the actual DOM order. Submit with Enter or Space on Add Visit. | E-USAB-01. Assert keyboard reaches required fields and submit in observed order, keyboard submits, route returns to correct Owner showing exact new Visit and readback matches. | Focus baseline from the pinned authenticated screen. Maintain the exact tab-stop order including real ancillary controls. Two automated task tests total and zero participants. |

## Phase 5 accessibility

C05/C06/F02. Run authenticated Lighthouse Accessibility, Best Practices and SEO and a full `@axe-core/playwright` scan at each use case's key screen, with pinned browser, tool versions, data and viewport. Confirm the final route and loaded landmark to reject scans of an authentication challenge, fallback or initial blank render. Map shared audited states to all relevant use cases and keep separate coverage for distinct routes or meaningful screen states. Report each deduplicated issue by element, impact, risk, severity, cause and proposed correction.

| Use case | Workflow and audited key screen | Expected authenticated source state and risk |
| --- | --- | --- |
| UC-1 | W1 Add Pet, `/petclinic/owners/{id}/pets/add` | Correct Owner and loaded Type, P2/P6. |
| UC-2 | W2 New Visit, `/petclinic/pets/{id}/visits/add` | W1 Pet and Owner ready, empty history for first Visit, P6/P7. |
| UC-3 | W1 Edit Pet, `/petclinic/pets/{id}/edit` | Existing Pet fields and owner ready, P4/P6. |
| UC-4 | W2 Owner Information, `/petclinic/owners/{id}` | Selected Pet with multiple Visit rows and actions. Scan New Visit too if using it as the booking task state, P6/P7. |
| UC-5 | W1 Owners and Owner Information, `/petclinic/owners` and `/petclinic/owners/{id}` | Filtered results and chosen Owner. Compare with the UC-4 detail mapping when the state is equivalent, P5/P6. |
| UC-6 | W2 New Visit, `/petclinic/pets/{id}/visits/add` | Loaded previous history and form, P6/P7. Distinguish this from UC-2's empty-history state. |

E-A11Y-01/02 capture full original tool reports and state mapping. Choose one actual baseline finding after audits, agree the fix with the owner, apply it in the MIS or an original scoped HTML demonstration allowed by the brief, and rerun **both** tools under matched conditions for E-A11Y-03. Compare measured issue, change and any regressions. Approved tools, authentication mechanism and fix scope are Phase 5 prerequisites. The measured checkpoint used an owned HTML demonstration for the Edit Pet Type label. [Phase 5 results](PHASE_5_RESULTS.md).

## Phase 6 defensive security

C07–C09/S06/F02. P1/P3/P4/P5/P9. Map only local synthetic Owned Pet and Visit data and the supporting routes. Source corroboration uses Basic HTTP authentication, role guards and the scoped GET. Verify at least four decisions across both seeded roles, with observed status, visible result and independent readback where applicable. Credentials and monitoring outputs remain private.

| Role and normal UI action | Expected decision and observable evidence |
| --- | --- |
| OWNER_ADMIN opens Owners and selects the seeded Owner | Allow, Owner list/detail GET 200 and expected Owner/Pet shown. |
| OWNER_ADMIN uses Add Pet on that Owner | Allow, 201 and exact Pet on return, direct scoped readback. |
| OWNER_ADMIN books a Visit for the new Pet | Allow, 201 and exact Visit in the Pet history with independent readback. |
| VET_ADMIN opens Owners / Find Owner | Deny, 403 and no protected owner link, no internal class in response. |
| VET_ADMIN opens a saved New Visit link from a separate test context | Deny Pet retrieval, 403, protected names/history absent and visible sanitized rejection. |

E-SEC-01 records decisions and source conditions. E-SEC-02 covers both normal W1 and W2 through local passive-only ZAP and corroborates two controls such as Basic authentication challenge with separated local credentials and server-enforced OWNER_ADMIN authorization with sanitized denial. Document intended transport deployment conditions from configuration and capture observed traffic without releasing Basic headers. E-SEC-03 records an OSS dependency audit using OWASP Dependency-Check for Maven artifacts and an applicable lockfile audit for Angular/npm. Record versions, dependency scope, advisory data date, evidence, likely impact, severity, risk and corrective action or verified controls. Verify passive scope, role isolation and both real workflow writes before accepting results. [Defect references](../test-management/defect_management_rca.md) remain retained.

## Phase 7 performance

C10/C11/M04 · P10/P6 · E-PERF-01–05. Candidate W1 operation is Add Pet POST and candidate W2 operation is Book Visit POST. Propose **Book Visit POST** because it directly uses the shared W1 Pet and measures persistence on the representative W2 write. Freeze the decision and thresholds with the team before any measured run. Proposed p95 ceilings are 500 ms for 1 VU and 750 ms for 5 VUs, with unexpected failure rate below 1% for each. The provisional budgets reflect an interactive confirmation target and modest local contention under concurrent writes. They are planning targets and require review.

Use one k6 OSS script, two 1-VU runs and two 5-VU runs, each with at least 60 measured seconds after reaching the target. Use same machine, builds, fixture size, startup/warm-up procedure, data shape and pacing. Restore identical starting seed and create the same confirmed W1 Pet fixture before each run. Use unique bounded Visit descriptions with run/iteration IDs and authorized credentials. Verify expected 201 and classify auth, timeout, unexpected status or invalid response as unexpected failures. Report p95 ms, completed requests/s and unexpected failures ÷ measured requests × 100, with request counts, raw output and after-run state check. Preserve deviations and preserve machine availability for the four comparable runs.

## Phase 8 controlled write failure and recovery

C12/M10 · FR-2/4/10 and BR-3/4 · P6/P8 · E-REC-01. Propose one real Add Pet operation in an isolated Spring integration test using the approved datasource. Select a deterministic test-only dependency failure before commit after agreeing the fault mechanism with A. Take a baseline direct Owner snapshot and verify the unique intended Pet is absent. Execute once with the fault active, record the defined failure and verify a fresh read outside the failed transaction shows zero partial records and no unrelated state change. Restore the dependency and independently check the baseline again before retry. Retry the same intended request once, require 201 and a persisted ID, then require exactly one intended Pet under the original Owner, with correct fields and no duplicate or orphan. Preserve all four snapshots and raw results. Test execution and CI selection are later approvals.

B observed that two successful identical Pet POSTs create two IDs. The controlled failure must prove the first write did not commit before any replay. If outcome is ambiguous, verify persisted state before any retry and record the duplicate hazard and any gap in general exactly-once behavior. A genuine duplicate after retry fails the final-state oracle. H2 suffices for the planned isolated failure/reset exercise subject to team agreement. The brief requires persistent storage but does not explicitly require survival across a restarted JVM. Instructor clarification determines whether a separate isolated PostgreSQL durability demonstration is needed. No PostgreSQL setup or run belongs to Phase 2.
