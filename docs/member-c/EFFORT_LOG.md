# Three-point estimates and actual effort

Planning draft dated 2026-11-28 (Asia/Karachi). All effort is in **person-hours**. Use PERT unless the team has adopted another suitable documented three-point method.

> Expected effort = (Optimistic + 4 × Most likely + Pessimistic) / 6

Choose optimistic, most likely and pessimistic values for the same named scope before starting the work. Record the owner, assumptions, date and method. Use actual minus expected as variance, where a positive value means extra person-hours. Compare equivalent scope only. Keep the original baseline and separately date and explain any re-estimate or scope change. Totals below use unrounded calculations and display two decimals.

## Team area estimates

| Area | Owner | Work scope | Optimistic | Most likely | Pessimistic | Expected | Estimate date | Basis | Actual effort | Variance | Variance explanation | Status |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- |
| 1 | Eiman | Area 1 and own browser work | 20 | 30 | 45 | 30.83 | Supplied 2026-11-28 | Retrospective owner estimate | Unknown | Pending | Comparison needs actuals | Prospective estimate and actuals unavailable |
| 2 | Hamza | OpenAPI, generated data, API/integration, own browser work and defect management | 10 | 15 | 24 | 15.6667 | Unspecified | Owner-supplied manual-work baseline | 5.0 h owner-reported | 10.67 h below baseline | Area 2 completion note and report | Comparison of estimated manual work and reported actual AI-assisted effort. |
| 3 | Huzaima | Remaining Phases 1–9, including C-led shared foundation and reporting | 44 | 79 | 144 | 84.00 | 2026-11-28 | Proposed future task breakdown below | Pending owner input | Pending | Pending | Draft planning values awaiting student baseline approval |

Checkpoint 0.1–0.3 personal effort and any original estimates remain unknown in this log. For Area 3, the draft row covers future work only. Retain any genuine earlier owner estimates if found. If an owner later reconstructs an estimate, label it retrospective, date it when made and report its limits separately from the prospective baseline. Use the same treatment for A/B’s completed work. Record any separately approved durability run as a scope addition before execution if required.

## Proposed Member C breakdown for future work

These ranges are planning inputs prepared with Codex and await the student's confirmation. They assume an existing team backend, a single local dev machine, partial fixture reuse and timely A/B review. Human debugging and reviewed rework sit within the ranges. External waiting and unattended execution stay outside the totals.

Phase 1.1 entry on 2026-11-28 preserved the prospective Area 3 estimate (44 / 79 / 144, expected 84.00) and Phase 1.1 estimate (2 / 4 / 8, expected 4.33). Both remain proposed. The student authorized technical work for 1.1 and supplied no estimate approval or actual person-hours. Baseline approval remains a management dependency independent of the source and tooling checks.

| Phase | Task | Optimistic | Most likely | Pessimistic | Expected | Assumption or uncertainty |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 1.1 | Angular pin, Node selection and reproducible acquisition | 2 | 4 | 8 | 4.33 | Existing runbook and candidate. Allow time for download or engine problems. |
| 1.2 | Secured browser/API pairing, seed/reset and storage plan | 4 | 8 | 16 | 8.67 | Includes observed CORS/auth diagnosis. Shared source changes and approved durability execution may need re-estimation. |
| 1.3 | Adopt existing Playwright package, fixtures, smoke and handoff | 5 | 9 | 16 | 9.50 | Original proposed estimate retained. Re-estimate prospectively after the team confirms shared scope. |
| 2 | Team coordination and Member C use case specifications | 3 | 5 | 9 | 5.33 | Two C cases and shared flow conventions. Excludes writing A/B's cases. |
| 3 | Implement, run and diagnose C browser flows | 6 | 11 | 20 | 11.67 | At least ten flows with readback. Estimate assumes a working shared framework. |
| 4 | Two automated usability tasks | 2 | 4 | 7 | 4.17 | Reuse suitable flow fixtures and assertions. |
| 5 | Key-screen scans, finding analysis and one approved fix | 5 | 9 | 16 | 9.50 | Six mapped cases and comparable before/after. Authenticated tooling may need diagnosis. |
| 6 | Access, passive ZAP and dependency audit | 5 | 8 | 14 | 8.50 | Two seeded roles and a locally available advisory feed. Includes source corroboration. |
| 7 | k6 protocol, four runs and comparison | 3 | 5 | 9 | 5.33 | Includes attended setup and interpretation, excluding unattended execution. |
| 8 | Controlled recovery and independent state checks | 4 | 7 | 13 | 7.50 | One isolated write and an agreed failure point/datasource. |
| 9 | C reporting, CI coordination, viva and package checks | 5 | 9 | 16 | 9.50 | Includes ongoing C weekly updates and consolidation. Excludes A/B implementation. |
| Total | Remaining work | 44 | 79 | 144 | 84.00 | Sum of task estimates |

## Owner input and session log

Member A/B response template

```text
Owner / area / work scope:
Estimate date / prospective or retrospective / O–M–P person-hours:
Method, assumptions and original source if supplied:
Actual person-hours and period (or unknown):
Variance and explanation if comparable:
```

Add a row per work session, with one entry per contributor when multiple people work together. Count attended setup, review, debugging and interpretation as human effort. Record unattended build, test, load or training/run duration in elapsed hours separately. Use the student's own records for actuals and report unknown values as unknown.

| Date (Asia/Karachi) | Owner | Checkpoint and task | Attended person-hours | Unattended elapsed hours | Evidence or work note | Change from estimate |
| --- | --- | --- | ---: | ---: | --- | --- |
| 2026-11-28 | C | Phase 1.1 local Angular setup | Unknown · student input pending | `npm ci` 217.09 s, `npm ls --depth=0` 4.05 s, `npm run build` 15.17 s | Automated command durations only. See [E-ENV-02](EVIDENCE_REGISTER.md#existing-documentation-evidence). | Pending approved baseline and attended effort |
| 2026-11-28 | C | Phase 1.2 secured runtime, reset and browser compatibility | Unknown · student input pending | Backend startup 8.596 s initially and 7.605 s after the fully captured reset. Angular bundles 19.997 s direct and 16.978 s proxied. Team runner 9.012 s. | Automated tool times only. The student performed the synchronization merge. Their attended hours and approval of the proposed Phase 1.2 estimate of 8.67 person-hours remain pending. [Runtime results](PHASE_1_2_RESULTS.md). | Pending approved baseline and attended effort |
| 2026-11-28 | C | Phase 1.3 common build, secured pairing, browser comparison and reporting | Unknown · student input pending | Locked install about 4 min, bundle generation 13.245 s, selected runner 40.175 s | Automatic elapsed times only. The proposed 9.50 person-hours remain unchanged. [Results](PHASE_1_3_RESULTS.md). | Pending approved baseline and attended effort |

The PR #15 runner wall times were 34.262 s and 32.337 s. The PR #16 runner wall time was 35.256 s. These are automatic elapsed times. C’s actual attended person-hours remain unreported. [Execution results](PHASE_1_3_RESULTS.md#final-integration-and-reruns).

PR #16 reported 33.712 s within the runner. [PR #16 targeted regression](PHASE_1_3_RESULTS.md#pr-16-targeted-regression).

### Weekly progress update for the 28 November checkpoint

| Planned | Actual and variance | Control action and owner |
| --- | --- | --- |
| Verify common setup, locked tools and secured H2/proxy | Common setup, seed, role checks and W1/W2 passed. Historical readiness comparison retained. | C preserves revision and runtime fingerprints and confirms clean-seed setup on later runs. |
| Execute integrated teammate workflows | 13 listed, 12 selected, 10 ordinary passes, one unexpected failure, one serial skip. One expected-defect case excluded. | A reviews UC-2 E1 readiness and exception flow coverage. B to supply versioned traceability and retry rationale. |
| Establish the rolling report and capture policy | Phase 1 reports and four original figures finalized. Student confirmed Phase 1.3 review and capture. Final layout review is pending. | C records personal checks and actual effort before submission and maintains private evidence. |

GQM defect density, requirements coverage and reopen rate remain unmeasured for this reporting period. The defect/LOC baseline, approved requirements mapping and complete triage event history needed for the denominators are pending. The 12-case selection is an execution count.

Aggregate these rows weekly and compare approved estimates with actual effort at completion. [Weekly template](../test-management/WEEKLY_PROGRESS_TEMPLATE.md) · [Manual action MA-08](MANUAL_ACTIONS.md).

Hamza supplied the manual-versus-AI-assisted comparison. PERT = (10 + 4 × 15 + 24) / 6 = 15.6667 person-hours, approximately 15.7. The reported 5.0 h is his own actual effort. The date and timing of estimate preparation were unspecified.

## Phase 2 checkpoint

On 29 November 2026, the authorized scope integrated the approved revision, reconciled team artifacts and produced the C specifications, planned traceability, reports and assessment design. The original 3/5/9 proposal, PERT 5.33 person-hours, remains a planning input. The student's attended hours, estimate approval and variance are pending. Codex time and Git timestamps supply no student effort. A's retrospective PERT is 30.83 h with unknown actual. B's date remains unspecified and the 15.67 h manual baseline compares with 5.0 h reported AI-assisted actual effort. [Weekly progress and controls](../test-management/WEEKLY_PROGRESS_TEMPLATE.md#phase-2-progress-snapshot).

## Phase 3 and Phase 4 checkpoint

The scoped implementation, test execution and record updates took place on 29 November 2026. Playwright reported 46.481 s for the final Phase 3 run and 11.546 s for Phase 4. These are machine-run timings. Actual attended student effort and variance against the existing estimates remain pending for both phases. [Execution journal](PHASE_3_4_EXECUTION_JOURNAL.md).

The student confirmed personal review during the consolidated closeout on 29 November 2026. The approval contains no attended-hour figures. Git timestamps and static validation duration are not student effort.

## Phase 5 and Phase 6 checkpoint

Assessments ran on 29 November 2026. The final Playwright role run took 10.872 s and the successful Maven bulk-feed audit took 4 min 24 s. These are tool-reported machine durations. The student confirmed personal review and authorized the ten-commit local closeout on 29 November 2026; the approval supplied no attended-hour figures. Student attended hours, approved estimates and actual-versus-estimate variance remain pending. Static closeout and Git commit execution are not student attended effort. [Execution journal](PHASE_5_6_EXECUTION_JOURNAL.md).

## Phase 7 and Phase 8 recorded work

Codex ran the four measured local performance executions and the isolated recovery assessment. The elapsed machine timings are preserved with each execution. The student confirmed personal review and authorized the eleven-commit local closeout on 29 November 2026; the confirmation supplied no attended-hour figures. Static closeout and Git commit execution are not student attended effort. Attended student effort and any estimate variance remain unverified. Record attended capture and Phase 9 work when the student supplies actuals. [Execution journal](PHASE_7_8_EXECUTION_JOURNAL.md).
