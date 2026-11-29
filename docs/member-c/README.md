# Member C project documentation

SE3002 Software Quality Engineering, Fall 2026. Member C owns Area 3 and leads the shared test plan, weekly reports and completion report.

Every continuation session reads these files before making changes:

1. This README and the [handover](HANDOVER.md) for the current Git state, exact checkpoint scope and next authorization.
2. [Project contract](PROJECT_CONTRACT.md), [assignment checklist](REQUIREMENTS_CHECKLIST.md) and [progress](PROGRESS.md) for the test basis, ownership and documented status.
3. [Repository audit](REPOSITORY_AUDIT.md) and [environment runbook](ENVIRONMENT.md) for source and CI facts and the proposed setup.
4. [Implementation plan](IMPLEMENTATION_PLAN.md), [decisions](DECISIONS.md) and [manual actions](MANUAL_ACTIONS.md) for checkpoint boundaries, approvals and coordination.
5. [Evidence register](EVIDENCE_REGISTER.md), [effort log](EFFORT_LOG.md) and [viva preparation](VIVA_PREPARATION.md) for proof, person-hours and demonstrations.
6. [Shared test plan](../test-management/TEST_PLAN.md), [GQM definitions](../test-management/GQM_METRICS.md) and [weekly reporting](../test-management/WEEKLY_PROGRESS_TEMPLATE.md) for the current management baseline.
7. [Commit log](COMMIT_LOG.md) and [AI-use record](AI_USE_RECORD.md) for actual commits, assistance disclosures and student verification.

Phase 1 was published at `9840ba6c29f04a01b18457ebc3f34b76db17d9ff`. Phase 2 was published at `c895f22e69b25a8a0bfd209fd1f7dcaae0481028`, including the PR #17 integration and ten C flow designs. All ten Phase 3 cases and both Phase 4 usability tasks passed. The student published the seven reviewed closeout contributions at `aea2c1f990318285bf4fbf2cabd940a8580868b4`. Phases 5 and 6 passed independent supplied-artifact review and student personal review, and the student manually published the ten Phase 5/6 contributions at `9e71585bf6163919b5fb89a6e5ffd59e3ae62828`. Phases 7 and 8 completed technical implementation and execution under OpenAI Codex, passed ChatGPT's independent supplied-artifact review and student personal review, and Antigravity completed static closeout and the eleven authorized local commits, published by the student at `e09c6ae5944f7bd03cae978eaaaf2f3549dd4528` (44 original published Member C contributions). The student personally captured all 13 previously deferred screenshots (`A3-F05` through `A3-F17`). ChatGPT approved them individually, and Antigravity integrated them into the 15-page cumulative Word report (`c05426c9...`). The integrated checkpoint passed independent supplied-artifact review and student personal review. Codex completed static validation and the two local documentation contributions. Manual publication remains pending. Phase 9 remains unstarted. EC3 remains **HOLD**. [Handover](HANDOVER.md) · [Phase 7 results](PHASE_7_RESULTS.md) · [Phase 8 results](PHASE_8_RESULTS.md) · [Cumulative report](AREA_3_REPORT.md) · [Screenshot register](SCREENSHOT_REGISTER.md#manual-screenshot-integration-a3-f05-through-a3-f17).

## Fresh-chat continuation

Start every subsequent numbered phase in a fresh Codex chat unless the student explicitly decides otherwise. Complete each authorized numbered phase from Phase 2 onward in one implementation session with one consolidated review. Antigravity may take over in the same workspace and follows the same continuation rules. Every agent must reconstruct the state from Git, the persistent documents and the most recent authorized prompt. Prior chat context and historical authorizations cannot serve as authority for new work.

Use the handover as the authoritative record of documented progress and check it against the actual worktree and Git state. Preserve and review any uncommitted checkpoint before continuing. Confirm the preceding checkpoint's commit and push have been resolved as instructed and obtain the separate authorization for the next checkpoint.

The saved Phase 0 and Phase 1 prompts are retained locally under `prompts/generated/`. The [AI-use record](AI_USE_RECORD.md#prompt-index-and-recovery) indexes these copies and identifies prompts still to recover. Git ignores `generated/`. For a fresh clone or missing copy, recover the prompt from the student's private backup or the original chat attachment and supply it privately to the next session.

## Current design references

[Team basis and A/B inventory](PHASE_2_TEST_BASIS.md) · [UC-5 and UC-6 specifications](UC5_UC6_SPECIFICATIONS.md) · [Phase 3–8 assessment design](AREA_3_ASSESSMENT_PLAN.md) · [Canonical FR/BR](../test-management/functional_requirements.md) · [Canonical RTM](../test-management/traceability_matrix.md) · [Canonical defect/RCA](../test-management/defect_management_rca.md) · [Risk and exit criteria](../test-management/TEST_PLAN.md#canonical-exit-criteria).

## Phase 7 and Phase 8 results

C10/C11 are verified by four comparable local k6 measurements and 687 reconciled Visits. C12 is verified by rollback and one replay in an isolated H2 lifetime. ChatGPT passed the independent supplied-artifact review (`phase78-independent-review.zip`), the student confirmed personal review, and Antigravity executed the eleven authorized local closeout commits without modifying reviewed technical sources or rerunning tests. Phase 9 remains unstarted. [Performance](PHASE_7_RESULTS.md) · [Recovery](PHASE_8_RESULTS.md) · [Execution journal](PHASE_7_8_EXECUTION_JOURNAL.md) · [Handover](HANDOVER.md).
