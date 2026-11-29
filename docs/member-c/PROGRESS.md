# Member C progress

| Date (Asia/Karachi) | Checkpoint | Status | Evidence and next decision |
| --- | --- | --- | --- |
| 2026-11-28 | 0.1 · project contract and checklist | COMMITTED AND PUSHED | Git verifies `8cefbb958b491b29a46ba9ecddaa3b021b0a3c75`. The student supplied push evidence and the passing independent AI-assisted review. See the [commit log](COMMIT_LOG.md) and [AI-use record](AI_USE_RECORD.md). |
| 2026-11-28 | 0.2 · source/environment audit | COMMITTED AND PUSHED | Git verifies `48450e0619d6915664e7a5e405f4de1ff7eea272`. The student supplied push evidence, reported a passing independent ChatGPT review and reported manually reviewing the eight committed files. [Audit](REPOSITORY_AUDIT.md) · [Runbook](ENVIRONMENT.md) · [AI-use record](AI_USE_RECORD.md). |
| 2026-11-28 | 0.3 · roadmap and test management foundation | COMMITTED AND PUSHED | Git verifies `e182f1333f3d1e9cd55d677839816905a17f4db2`. The student supplied successful push/fetch and review outcomes. A read-only live lookup confirmed both refs in Phase 1.1. [Commit log](COMMIT_LOG.md). |
| 2026-11-28 | 1.1 · Angular evaluation | COMMITTED AND PUSHED | Angular `f497b8fd61ec9cb896aa09447263b8872fb233be` installed and built using portable Node 24.22.3/npm 11.19.1. The student supplied successful publication output, and the tracking ref verifies both commits. [Commit log](COMMIT_LOG.md). |
| 2026-11-28 | 1.2 · Student synchronization | PUBLISHED | `668a371cf4a180b2b6f9c868e14935df477177b2` preserved published feature history and reviewed master `73ccbf1`. |
| 2026-11-28 | 1.2 · Secured runtime | PUBLISHED | Four original contributions published at `c300c4c`. Secured backend, H2 reset, browser writes and independent readback verified. Historical suite 1 passed, 1 failed and 3 skipped. [Results](PHASE_1_2_RESULTS.md) · [Commit log](COMMIT_LOG.md). |
| 2026-11-28 | 1.3 · Common environment | AT REVIEW · SUITE ACCEPTANCE OPEN | Student merge `58b2c7c` integrates reviewed `d9d5a20`. Exact build, secured proxy, normal W1/W2, neutral readiness and 60-file backup verified. Browser selection had 10 ordinary passes, one unexpected failure and one serial skip. #9 was excluded. [Results](PHASE_1_3_RESULTS.md) · [Handover](HANDOVER.md). |
| 2026-11-29 | Phase 1 finalization | PUBLISHED | Hosted and tracking tips match `9840ba6c`. The independently reviewed six-page Word report and four original figures were preserved. [Commit log](COMMIT_LOG.md) · [AI review provenance](AI_USE_RECORD.md). |
| 2026-11-29 | Phase 2 | PUBLISHED | Approved PR #17 integrated. Team basis reconciled. Ten C browser flows specified and unexecuted. Independent review passed and the student confirmed personal review. [Handover](HANDOVER.md). |

Phase 1.3 final verification followed the student's PR #15 integration and stash restore. Run 1 had 12 ordinary passes, 0 unexpected failures, 0 expected failures, 0 unexpected passes and 0 skips in 33.012 s, exit 0. Run 2 had 12 ordinary passes, 0 unexpected failures, 0 expected failures, 0 unexpected passes and 0 skips in 30.824 s, exit 0. Both runs selected 12 of 13 cases. UC-2 E3 was excluded, and defect #9 remains open. The prior failure remains available and EC3 keeps release on HOLD. The initial run and both PR #15 results are retained. [Final review](HANDOVER.md).

## Test management in progress

- The Phase 2 plan cites the canonical exit criteria. Updated GQM and the weekly snapshot are included in the reviewed management records. A owns risks and exit criteria. B owns traceability and defects. [Shared plan](../test-management/TEST_PLAN.md) · [GQM](../test-management/GQM_METRICS.md) · [Weekly snapshot](../test-management/WEEKLY_PROGRESS_TEMPLATE.md#phase-2-progress-snapshot).
- Collect genuine prospective owner estimates before the respective work starts and personal effort as it happens. Keep historical unknowns explicit. Area 3 future estimates await student confirmation. [Effort log](EFFORT_LOG.md).
- Reconciled ten requirements, four rules and six owned cases. Recovery requires one intended final record despite the observed two-record result for two accepted Pet POSTs. [Team test basis](PHASE_2_TEST_BASIS.md).
- Maintain weekly progress and control actions now and throughout implementation. Use actual results, estimate comparisons, residual risks and release criteria in the Phase 9 completion report. [Weekly template](../test-management/WEEKLY_PROGRESS_TEMPLATE.md).

The PR #16 targeted regression passed 12 selected cases in 33.712 s. UC-1 E3 and UC-2 E2 have verified browser and API outcomes. UC-2 E3 was excluded and EC3 stays HOLD. The student confirmed personal review and captured all four originals on 29 November 2026. The reported independent ChatGPT review passed within its supplied-artifact scope and approved all four screenshots. Codex verified the resulting layout and original media hashes. The student reported separate ChatGPT approval of the final report and published the feature branch. [PR #16 targeted regression](PHASE_1_3_RESULTS.md#pr-16-targeted-regression).

The student supplied both teammate reports. GitHub confirmed [PR #17](https://github.com/EimanW/sqe-petclinic-project/pull/17) and successful quality-gate and SonarCloud checks. Phase 1 is published at `9840ba6c29f04a01b18457ebc3f34b76db17d9ff`. Phase 2 integrated the approved revision at `6b99e9dd17dc4ba4376a7e2b25e46004835c60f8` and completed the canonical basis, A/B flow inventory, two C specifications, RTM and future assessment design. Ten C cases are planned and zero executed. EC3 remains HOLD. The independent review passed and the student confirmed personal review and authorized three local contributions. The student later published the three contributions. Remaining items include student effort and registration evidence, teammate timing and trace corroboration, and the storage interpretation. The UC-5 main Add Pet readiness check is approved for Phase 3. [Handover](HANDOVER.md) · [Weekly snapshot](../test-management/WEEKLY_PROGRESS_TEMPLATE.md#phase-2-progress-snapshot).

## Phase 3 and Phase 4 checkpoint

| Date | Phase | Status | Evidence |
| --- | --- | --- | --- |
| 2026-11-29 | 3 | Scoped execution passed | 10/10 C flows in 46.481 s. Discovery listed 33, with team compliance still open. First measured run retained with four test-locator failures. [Results](PHASE_3_RESULTS.md) |
| 2026-11-29 | 4 | Scoped execution passed | 2/2 usability tasks in 11.546 s. Correction feedback and keyboard submission verified. [Results](PHASE_4_RESULTS.md) |

The independent supplied-artifact review passed and the student confirmed personal review. The seven Phase 3/4 closeout contributions were manually published at `aea2c1f990318285bf4fbf2cabd940a8580868b4`. A3-F05 through A3-F07 and student attended effort remain pending. [Published chain](COMMIT_LOG.md#local-phase-3-and-phase-4-commit-chain).

## Phase 5 and Phase 6 checkpoint

| Date | Phase | Verified execution | Open action |
| --- | --- | --- | --- |
| 2026-11-29 | 5 | Six authenticated states covering all six use cases. The owned label demonstration improved Lighthouse Accessibility 86 to 100 and cleared the critical axe label violation. | MIS findings and three manual review checks remain open. [Phase 5 results](PHASE_5_RESULTS.md) |
| 2026-11-29 | 6 | Five role decisions passed. ZAP captured both writes and finished its queue. Maven and npm scans completed. | Review passive alerts and the three embedded DOMPurify advisories. [Phase 6 results](PHASE_6_RESULTS.md) |

ChatGPT passed the independent supplied-artifact review, the student confirmed personal review, and Antigravity completed static closeout and the ten authorized local commits. The student manually published the ten Phase 5/6 contributions at `9e71585bf6163919b5fb89a6e5ffd59e3ae62828`. Local, tracking and hosted feature refs matched at Phase 7/8 entry. Figures A3-F05 through A3-F13 remain pending. Release stays **HOLD** under EC3. [Handover](HANDOVER.md) · [Commit log](COMMIT_LOG.md).

## Phase 7 and Phase 8 checkpoint

| Date | Phase | Verified execution | Open action |
| --- | --- | --- | --- |
| 2026-11-29 | 7 | All four local performance runs met the prior limits. 687/687 persisted Visits reconciled. | Formal team adoption of scoped thresholds remains pending. [Phase 7 results](PHASE_7_RESULTS.md) |
| 2026-11-29 | 8 | One isolated JUnit case passed. Real insert rollback, restored baseline and one successful retry verified. | Instructor durability interpretation and team CI insertion remain pending. [Phase 8 results](PHASE_8_RESULTS.md) |

ChatGPT passed the independent supplied-artifact review (`phase78-independent-review.zip`, 176 manifest-matched entries), the student confirmed personal review, and Antigravity completed static closeout and the eleven authorized local contribution commits, which the student published at `e09c6ae5944f7bd03cae978eaaaf2f3549dd4528` (44 original published Member C contributions). Subsequently, the student personally captured all 13 deferred screenshots (`A3-F05` through `A3-F17`), ChatGPT visually approved each screenshot individually, and Antigravity embedded them byte-for-byte into the 15-page cumulative Word report (`c05426c9...`, 0 deferred placeholders remaining). The integrated checkpoint passed ChatGPT's independent supplied-artifact review and the student confirmed personal review. Codex performed static validation and the two authorized local documentation commits. Manual publication, BSE-5A registration evidence and student attended effort remain pending. Release stays **HOLD** under EC3 for defects #9 and #10. Phase 9 remains unstarted and requires new authorization. [Handover](HANDOVER.md) · [Commit log](COMMIT_LOG.md) · [Screenshot register](SCREENSHOT_REGISTER.md#manual-screenshot-integration-a3-f05-through-a3-f17).
