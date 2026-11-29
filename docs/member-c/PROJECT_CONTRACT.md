# Member C project contract

## Scope and test basis

This is the three-person SE3002 Software Quality Engineering final project at FAST-NUCES. The team repository is [EimanW/sqe-petclinic-project](https://github.com/EimanW/sqe-petclinic-project). The MIS combines Spring PetClinic REST with the upstream Angular UI. The selected module is Owners/Pets.

| Workflow | Starting condition | User action and intended outcome |
| --- | --- | --- |
| W1 | An existing synthetic owner and an authorized account | Add a pet to the owner. The UI should confirm creation and the resulting Pet should be available under that owner. |
| W2 | The Pet from W1 exists under that owner | Book a visit for the Pet. The UI should confirm the visit and the persisted Visit should reference that Pet. |

The official assignment, the versioned source/configuration and OpenAPI definition, and observed local behavior are the sources of truth. Document expected behavior using a specific source or a team-approved, justified assumption. Treat reported behavior and defects as pending until corroborated. The acceptance status of each requirement lives in [REQUIREMENTS_CHECKLIST.md](REQUIREMENTS_CHECKLIST.md).

Capture the upstream baseline, integrated team revision, frontend pin and Member C revisions independently. Confirm permission and validation expectations, duplicate behavior and persisted postconditions before writing assertions. Use the actual documented data model to justify the mandatory state-transition rule with the team. The application source reviewed at 0.1 supplies no visit status lifecycle.

## Ownership

| Owner | Responsibilities |
| --- | --- |
| Member A | Area 1, including static analysis, white-box tests, mutation and CI quality gates. Leads the risk register and exit criteria. Owns UC-1 and UC-2. |
| Member B | Area 2, including OpenAPI test basis, generated data, API and integration testing. Leads traceability, defect records, root cause and Pareto analysis. Owns UC-3 and UC-4. |
| Member C | Area 3, including UC-5 and UC-6, shared Playwright conventions, usability, accessibility, defensive security, performance and recovery. Leads the shared test plan, weekly reporting and completion report. |
| All members | Coordinate shared scope, risks, release criteria and documentation. Supply individual estimates, actual effort, commits and AI-use verification. Each member must be able to explain the evidence in the viva. |

Keep original tests apart from upstream tests. Current team Java tests are under `src/test/java/org/springframework/samples/petclinic/team/`. Both teammates confirmed the integrated `e2e/` package as the canonical browser entry point. Use B's [canonical requirements](../test-management/functional_requirements.md), [RTM](../test-management/traceability_matrix.md) and [defect/RCA](../test-management/defect_management_rca.md) and C's shared management records. Member A's combined Area 1 report Appendix B is the canonical risk register and exit criteria. [Team test basis](PHASE_2_TEST_BASIS.md).

## Authority and Git checkpoints

- Documentation approval, committing, pushing, opening a pull request and starting a new checkpoint each require separate explicit decisions. Resolve the preceding checkpoint's commit and push as instructed before starting the next one. Follow the [implementation plan](IMPLEMENTATION_PLAN.md) and current handover for checkpoint scope and prerequisites.
- A development commit may proceed with pending student-verification details when the student explicitly authorizes it and the pre-commit checks pass. Record automated verification, Codex self-review, independent AI-assisted review and personal student verification separately. The student must personally verify AI outputs and record the checks before final submission.
- Use `feat/area3-24i-3014`. Check status, Git identity, remotes, branches, log, tags, baseline, HEAD and local `origin/master` before editing. Stop on a wrong branch or unrelated edits. Treat `master` as protected under team instructions. Hosting-side protection is still unverified.
- Preserve shared and upstream code, existing team tests, CI and all quality thresholds. For any legitimate shared change, obtain approval on the exact proposed diff before making it. Preserve genuine test failures and approved production rules.
- From Phase 2 onward, complete the full authorized numbered phase in one session and use one consolidated review and commit proposal. Resolve routine inconsistencies inline and continue independent work if one task is blocked. Pause affected work for an incorrect repository, branch or identity, unrelated changes, destructive risk, substantive teammate conflict, unresolved material oracle or missing scope authority. Review the diff and record exact paths, validations, limits and evidence.
- Require explicit authorization before committing or pushing. Stage reviewed paths individually. Push only to the Member C feature branch after authorization, then verify the commit and remote branch. Direct pushes to `master` and force pushes are prohibited. Require separate authorization for pull requests, merges, GitHub Issues and protection changes. Preserve published history, teammate branches and full submission history.
- A separate frontend must be acquired outside the backend tree only after approval. Pin an exact revision, retain its lockfile, verify the pairing, and record a reproducible way to apply any team-owned frontend change from the final team repo. No nested checkout or submodule is authorized.

Start each subsequent checkpoint or phase in a fresh Codex chat unless the student explicitly decides otherwise. Antigravity may continue in the same workspace. Reconstruct the state from Git, the persistent documents and the most recent authorized prompt without relying on prior chat context. The handover is authoritative for recorded progress and must be checked against Git and the worktree. Preserve and review any uncommitted checkpoint. New actions require current authorization. Follow [README.md](README.md) to recover exact prompts privately.

## Phase boundaries

| Phase | Outcome |
| --- | --- |
| 0 | Audit, assignment mapping and documentation. Review checkpoints 0.1–0.3 individually. |
| 1 | Reproducible local backend, approved pinned frontend, verified auth and seed/reset, and a team-owned Playwright foundation. |
| 2 | Reconciled requirements and A/B inventory, two distinct C use cases, planned RTM and updated cumulative reports. |
| 3 | Member C's browser flows with visible outcomes, persistence assertions and genuine execution reports. |
| 4 | One usability task per workflow, including an error-correction scenario and keyboard-only form navigation and submission. |
| 5 | Key-screen Lighthouse and axe-core results, one improvement and comparable before/after evidence. |
| 6 | Passive security assessment, validated role controls and reproducible dependency auditing on isolated local synthetic data. |
| 7 | One workflow operation, predeclared limits and four comparable k6 runs. |
| 8 | Automated controlled recovery of one actual write, including before/after persistence and exactly-once verification. |
| 9 | CI integration, final test management updates and completion report, evidence review, release or hold decision, and viva and submission preparation. |

Keep security enabled for the local assessment. Isolate role credentials and corroborate authorization at the server. Keep any separately approved UI-only configuration identifiable. Security checks use normal local application actions, source review and passive ZAP. Preserve original artifacts and separately identify observations that still require verification.

Establish the initial shared test plan during checkpoint 0.3 or before technical implementation. Obtain three-point estimates before the corresponding work starts. Record actual effort as work happens and maintain weekly reports throughout development.

## Evidence and academic integrity

Use synthetic records and local test accounts. Keep real credentials, tokens, personal information, dependencies and caches out of commits. Preserve original evidence and record the generating command, tool version, environment, commit and date. Never fabricate or edit evidence, including screenshots, tool reports, pipeline runs and test results. Count each executable case once within its level.

Follow the assignment's prohibitions on plagiarism, unauthorized sharing and outside help. Never copy another group's work or pass off upstream tests, online material or previously reported team results as your own. Preserve individual authorship and commit history. For permitted AI assistance, keep the exact prompts, disclose the tool, purpose and output, and record the student's personal verification and changes after they occur in the [AI-use record](AI_USE_RECORD.md).

## Phase 1 closeout ownership

The student authorized the four explicit local commits on `feat/area3-24i-3014` on 29 November 2026. Each commit uses the configured and effective author and committer Muhammad Huzaima Malik (`i243014@isb.nu.edu.pk`), with teammate authorship and history preserved. The student verifies the GitHub account used by HTTPS credentials and controls publication. Phase 1 was published at `9840ba6c29f04a01b18457ebc3f34b76db17d9ff`. The Phase 2 session merged only `0adb83254f73649d5359216683ef5ab38e4531e8` into the feature at `6b99e9dd17dc4ba4376a7e2b25e46004835c60f8`. [Handover](HANDOVER.md).

## Git identity and figure protection

Before a synchronization or approved original commit, confirm the configured and effective author and committer are Muhammad Huzaima Malik (`i243014@isb.nu.edu.pk`) with `git config --get user.name`, `git config --get user.email`, `git var GIT_AUTHOR_IDENT` and `git var GIT_COMMITTER_IDENT`. Preserve teammate authorship, verify post-merge metadata and use the existing identity configuration. AI attribution belongs in the academic record. Future authorized pushes use the separately verified GitHub account `huzaimamalik`. Confirm the authenticated account before publication independently of commit attribution.

The student personally captures necessary report screenshots. Preserve original PNG bytes, dimensions, provenance and full aspect ratio in reports and backups. Only full-image display scaling is permitted. Keep originals out of Git and verify embedded PNG SHA-256 against originals. Phase 2 requires zero new report screenshots. [Figure register](SCREENSHOT_REGISTER.md).

## Phase 2 closeout and publication boundary

The student confirmed Phase 2 personal review on 29 November 2026 (Asia/Karachi), alongside a passing independent supplied-artifact review, and authorized exactly three local contribution commits. Record those as original work and keep the prior synchronization distinct. The Git Credential Manager HTTPS account was independently checked as `huzaimamalik` without exposing credentials. The student repeats that check immediately before manual publication. Begin Phase 3 in a fresh authorized session and preserve the original screenshot policy. [Closeout and prerequisites](HANDOVER.md).

## Phase 3 and Phase 4 authorization and closeout

On 29 November 2026 the student confirmed Phase 2 publication and authorized Phase 3 browser automation and Phase 4 automated usability in one session. The supported baseline is the published Phase 2 tip `c895f22e69b25a8a0bfd209fd1f7dcaae0481028`. All twelve C cases met their scoped claims. The student reported a passing independent supplied-artifact review, separately confirmed personal review and authorized exactly seven local contribution commits. Git authorship uses Muhammad Huzaima Malik (i243014@isb.nu.edu.pk). The student controls publication and repeats the authenticated GitHub HTTPS account check before pushing. Phase 5 awaits separate authorization. [Current handover](HANDOVER.md) · [Execution journal](PHASE_3_4_EXECUTION_JOURNAL.md).

## Phase 5 and Phase 6 authorization and closeout

The student confirmed manual publication of all seven Phase 3/4 contributions. The authorized baseline was `aea2c1f990318285bf4fbf2cabd940a8580868b4`. OpenAI Codex completed the six-use-case accessibility assessment, owned HTML demonstration, local role actions, passive ZAP observation, dependency audits, private evidence preservation and cumulative reporting. ChatGPT passed the independent supplied-artifact review, the student confirmed personal review, and Antigravity performed static closeout and the ten authorized local contribution commits using Muhammad Huzaima Malik (`i243014@isb.nu.edu.pk`) without modifying the reviewed technical implementation or rerunning tests. The student manually published the ten Phase 5/6 contributions at `9e71585bf6163919b5fb89a6e5ffd59e3ae62828`. Local, tracking and hosted feature refs matched at Phase 7/8 entry. Nine previously deferred figures remain with the student. [Phase 5/6 execution journal](PHASE_5_6_EXECUTION_JOURNAL.md) · [Current handover](HANDOVER.md).

## Phase 7 and Phase 8 assessment authority and closeout

The student authorized both scoped assessments at the published Phase 5/6 revision `9e71585bf6163919b5fb89a6e5ffd59e3ae62828`. OpenAI Codex completed the paced Book Visit performance workload, independent state reconciliation, isolated Add Pet rollback/recovery integration test, private evidence preservation and cumulative reporting. The approved performance ceilings apply to the local assessment; team adoption into release criteria remains pending. Recovery is an isolated Member C integration exercise with real persistence, four committed-state readbacks and conditional replay. ChatGPT passed the independent supplied-artifact review (`phase78-independent-review.zip`), Muhammad Huzaima Malik confirmed personal review, and Antigravity performed static closeout and the eleven authorized local contribution commits using `Muhammad Huzaima Malik <i243014@isb.nu.edu.pk>` (`huzaimamalik` verified via GitHub API) without modifying reviewed technical sources or rerunning tests. Manual publication and 13 deferred figures (`A3-F05` through `A3-F17`) remain with the student. Phase 9 remains unstarted and requires new authority. [Execution journal](PHASE_7_8_EXECUTION_JOURNAL.md) · [Handover](HANDOVER.md).
