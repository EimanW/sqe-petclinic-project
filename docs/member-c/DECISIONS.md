# Member C decision register

On 28 November 2026, Phase 1.3 final review retained both the recovery stash and the initial failed execution originals. A separately verified runtime-evidence backup precedes the independent reruns. The same pinned Node 24 environment, security, timeouts and suite configuration apply to each run. A fresh JVM separates the runs. EC3 continues to drive HOLD. [Verification and scope](PHASE_1_3_RESULTS.md#final-integration-and-reruns).

Dated 2026-11-28 (Asia/Karachi). `ACCEPTED` records a student-authorized project boundary or an assignment requirement. Technical choices awaiting evidence or agreement are `PROPOSED` or `BLOCKED`. When a decision is replaced, mark it `SUPERSEDED` and link the replacement. Dates below reflect entry creation.

## D-01 — Reuse the team REST repository

**2026-11-28 · ACCEPTED**

- **Context and alternatives.** A versioned backend, local baseline and A’s work already exist. Reuse it or bring in a second upstream checkout.
- **Selected option and rationale.** Reuse the team repository and preserve the upstream baseline. Shared changes require review against current team history.
- **Evidence.** [Repository audit](REPOSITORY_AUDIT.md#repository-and-baseline).
- **Responsibility and approval.** C. project scope supplied by student.
- **Reconsideration trigger.** Revisit if the authorized team repository changes.

## D-02 — Acquire Angular externally

**2026-11-28 · ACCEPTED**

- **Context and alternatives.** The backend contains no Angular package or submodule. Sibling checkout, nested checkout, or vendoring.
- **Selected option and rationale.** Acquire in the sibling directory after 1.1 authorization. Reproduction depends on access to the pin or an agreed archive.
- **Evidence.** [Environment runbook](ENVIRONMENT.md#angular-acquisition-and-compatibility).
- **Responsibility and approval.** The student authorized Phase 1.1 acquisition. C verified the sibling checkout and origin.
- **Reconsideration trigger.** Revisit if clean extraction cannot reproduce the frontend.

## D-03 — Evaluate an exact Angular revision

**2026-11-28 · ACCEPTED FOR EVALUATION**

- **Context.** The student authorized evaluation of `f497b8fd61ec9cb896aa09447263b8872fb233be`. The exact commit was acquired, installed and compiled.
- **Selected option and rationale.** Keep this immutable checkout for the next separately authorized compatibility checks. The source review identifies payload, authentication and CORS questions.
- **Evidence.** [Candidate, build and limitations](ENVIRONMENT.md#angular-acquisition-and-compatibility).
- **Responsibility and approval.** C with A. Team adoption remains pending secured runtime evidence and team agreement.
- **Phase 1.3.** Adopt `9b5c39c` as the common exact environment after locked install, build, proxy and normal workflow verification. Preserve `f497b8f` as the historical control in a separate sibling. The runner failure remains open. [Comparison](PHASE_1_3_RESULTS.md#secured-runtime-and-readiness).
- **Reconsideration trigger.** Reopen on lock, licence, payload or secured browser incompatibility.

## D-04 — Select Node and npm from the pinned inputs

**2026-11-28 · VERIFIED FOR PHASE 1.1**

- **Context.** System Node 24.11.0 falls below the exact Angular 22.1.0 Node 24 minimum of 24.15.0.
- **Selected option and rationale.** Node 24.22.3 and bundled npm 11.19.1 from the official x64 ZIP satisfy the pinned engines and completed the locked install and build. Activation uses a session-local PATH and the portable runtime lives outside the team worktree.
- **Evidence.** [Pinned toolchain and build](ENVIRONMENT.md#phase-11-pinned-checkout).
- **Responsibility and approval.** C verified the portable pairing under the student's Phase 1.1 authorization. System-level changes require separate approval.
- **Phase 1.3.** Keep Node 24.22.3/npm 11.19.1 after checking the new lock. Official Node 26.13.1/npm 11.20.0 ran and was incompatible with the root `24.x` constraint. [Toolchain evidence](PHASE_1_3_RESULTS.md#frontend-and-toolchain).
- **Reconsideration trigger.** Revisit after an engine mismatch or changed frontend pin.

## D-05 — Keep security enabled for assessed workflows

**2026-11-28 · ACCEPTED**

- **Context and alternatives.** The brief requires access decisions and control evidence. Use the secured setting throughout or use a separately approved UI-only diagnostic setting.
- **Selected option and rationale.** Use the secured configuration for W1/W2 and all security evidence. The setup must handle real browser authentication even during test bootstrapping.
- **Evidence.** [Project contract](PROJECT_CONTRACT.md#phase-boundaries).
- **Responsibility and approval.** C and A. shared security changes need approval.
- **Reconsideration trigger.** Revisit the diagnostic setup if auth blocks reproducibility.

## D-06 — Determine browser authentication and CORS from runtime

**2026-11-28 · VERIFIED FOR LOCAL PHASE 1.2**

- The direct Angular origin hit HTTP 401 and lacked CORS permission on both the owner GET and JSON preflight.
- The Phase 1.2 pairing uses the merged loopback proxy with a development-only relative API URL in a disposable workspace. It preserves the backend Basic challenge and uses separate browser contexts for admin and vet.
- C owns the environment evidence. A must confirm the shared adoption and approve the exact diff for a shared change. [Authentication runbook](ENVIRONMENT.md#authentication-and-cors).
- **Reconsideration trigger.** Reopen on preflight failure, missing credentials or role bleed.

## D-07 — Use H2 for local workflow reset

**2026-11-28 · VERIFIED FOR LOCAL PHASE 1.2**

- The secured H2 profile restored the initial seed after replacing the JVM. The marker was readable before restart and returned 404 afterward.
- Start each compatible run from verified seed or use an isolated instance per worker. A and B must agree on the team fixture and reset convention. [Reset evidence](PHASE_1_2_RESULTS.md#secured-backend-and-h2-reset).
- **Reconsideration trigger.** Revisit for nondeterministic or concurrent state changes.

## D-08 — Demonstrate durability separately with PostgreSQL

**2026-11-28 · PROPOSED**

- The brief requires persistent storage. Phase 1.2 H2 demonstrates process-local relational readback and loss on JVM restart. The checked Compose service declares no named data volume. Instructor guidance on the required proof and approval for a separate demonstration remain pending.
- **Selected option and rationale.** Ask the instructor to confirm expectations. Propose the PostgreSQL profile and an approved named volume with restart readback. Adds Docker and profile setup. H2 remains useful for two-account tests.
- **Evidence.** [Durable storage plan](ENVIRONMENT.md#database-strategy).
- **Responsibility and approval.** C and A. instructor interpretation and shared configuration approval.
- **Reconsideration trigger.** Revisit after assessor guidance or unavailable Docker.

## D-09 — Share one Playwright package with isolated fixtures

**2026-11-28 · PROPOSED**

- Reviewed master already provides `e2e/` with locked runner, Chromium config and teammate specs.
- A and B confirmed `e2e/` as the shared entry point. C used the same lock, config, Chromium and teammate source. Use fresh H2 seeds and scoped role credentials.
- A owns UC-1/UC-2, B owns UC-3/UC-4 and C owns UC-5/UC-6. Phase 1.3 recorded both normal workflows and the actual suite navigation failure. [Phase 1.3](IMPLEMENTATION_PLAN.md#13--adopt-the-shared-browser-framework).
- **Reconsideration trigger.** Revisit if a canonical suite or different CI entry point is discovered.

## D-10 — Isolate the recovery test

**2026-11-28 · PROPOSED**

- **Context and alternatives.** Recovery needs a controlled fault, a known datasource and explicit CI selection. Separate C test package or approved separate integration runner.
- **Selected option and rationale.** Propose `teamrecovery/` with its own profile and fresh committed-state reads. A dedicated test selection needs CI coordination and makes the profile explicit.
- **Evidence.** [Database strategy](ENVIRONMENT.md#database-strategy).
- **Responsibility and approval.** C with A. approval of fault, profile and CI boundary.
- **Reconsideration trigger.** Revisit if the fault cannot be reproduced before commit or the profile is unsuitable.

## D-11 — Use passive local security assessment

**2026-11-28 · ACCEPTED**

- **Context and alternatives.** The brief specifies passive inspection and normal workflow actions. Passive capture and source review or restrict the exercise to source review alone.
- **Selected option and rationale.** Use local synthetic tests, passive ZAP and dependency audit with evidence of both workloads. Coverage is bounded by observed traffic and audited components.
- **Evidence.** [Phase 6](IMPLEMENTATION_PLAN.md#phase-6--defensive-security).
- **Responsibility and approval.** C. A corroborates controls, B triages findings.
- **Reconsideration trigger.** Recheck scope whenever proxy mode, host or credentials change.

## D-12 — Preserve CI gates and add explicit test levels

**2026-11-28 · PROPOSED**

- **Context and alternatives.** Local CI has gates and a possible empty test selection. Extend canonical CI with explicit jobs or reuse one job with explicit nonempty selections.
- **Selected option and rationale.** A owns integration with A/B/C maintaining their suites. Preserve existing thresholds and prove real enforcement. Adds runtime and artifact coordination while exposing actual execution.
- **Evidence.** [Quality gate audit](REPOSITORY_AUDIT.md#member-a-tests-and-quality-gate).
- **Responsibility and approval.** A with B/C. team approval before changes.
- **Reconsideration trigger.** Revisit when the hosted pipeline or coverage basis changes.

## D-13 — Preserve genuine evidence

**2026-11-28 · ACCEPTED**

- **Context and alternatives.** The brief grades reproducibility and prohibits fabricated or edited evidence. Keep original tool artifacts and separate interpretation, or rely solely on report summaries.
- **Selected option and rationale.** Keep generated originals privately if sensitive. Register provenance and publish safe summaries and safe originals. Large or sensitive artifacts may need access controls and stable links.
- **Evidence.** [Evidence register](EVIDENCE_REGISTER.md).
- **Responsibility and approval.** Each owner. C coordinates evidence publication.
- **Reconsideration trigger.** Reconsider storage if access, size or credential checks fail.

## D-14 — Use persistent fresh-chat handovers

**2026-11-28 · ACCEPTED**

- **Context and alternatives.** Historical prompts are private and earlier authorization is checkpoint-specific. Use a fresh chat reconstructed from files or continue a session if the student requests it.
- **Selected option and rationale.** Maintain Git-checked handover, progress, prompt index and exact private copies. Requires regular concise updates, but makes Codex or Antigravity continuation reproducible.
- **Evidence.** [Project contract](PROJECT_CONTRACT.md#authority-and-git-checkpoints).
- **Responsibility and approval.** C and student. explicit exception if continuing the session.
- **Reconsideration trigger.** Update when the next confirmed checkpoint supersedes this one.

## D-15 — Use logical incremental commits and separately authorized pushes

**2026-11-28 · ACCEPTED**

- **Context and alternatives.** The branch is dedicated and master is protected by team instruction. One coherent commit per reviewable checkpoint or group closely related changes when appropriate.
- **Selected option and rationale.** Review explicit paths, commit on feature branch only and request separate push authorization. Review adds approval steps and preserves contributor history.
- **Evidence.** [Commit log](COMMIT_LOG.md).
- **Responsibility and approval.** Student authorizes each stage. hosting protection verification pending.
- **Reconsideration trigger.** Revisit staging if unexpected paths or remote changes appear.

## D-16 — Use the shared test management directory

**2026-11-28 · PROPOSED**

- **Context and alternatives.** Local inventory found no canonical management location. Hosted branches were unavailable. Adopt `docs/test-management/` or integrate with a canonical team location if identified.
- **Selected option and rationale.** Use the three provisional drafts for review and defer to any existing canonical artifacts. Team review is needed to prevent duplicate plans.
- **Evidence.** [Shared test plan](../test-management/TEST_PLAN.md).
- **Responsibility and approval.** C with A/B. team agrees before publication as canonical.
- **Reconsideration trigger.** Reopen when A/B provide paths, versions or approval.

## D-17 — Approve test basis and case ownership

**2026-11-28 · BLOCKED**

- **Context and alternatives.** Four business rules and at least eight requirements must support six use cases. Use source-grounded rules with justified assumptions where needed. Evaluate different eligible transitions and compound decisions.
- **Selected option and rationale.** The two-case split is confirmed. Meet the assignment no-duplicate oracle while documenting the reported repeated-POST behavior. Reconcile A/B rule IDs and approve association and state-transition semantics before dependent flow approval. [Team inputs](PHASE_1_3_RESULTS.md#team-test-basis).
- **Evidence.** [Phase 2](IMPLEMENTATION_PLAN.md#phase-2--use-cases-and-coordination).
- **Responsibility and approval.** A/B/C. instructor confirms disputed eligibility if needed.
- **Reconsideration trigger.** Close once the versioned test basis and split are agreed.

The PR #16 regression and the final closeout preserved both recovery stashes, earlier backups and the separately scoped PR #16 evidence. The selected regression remains distinct from Member A’s expected failure. The canonical EC3 HOLD decision and assessed use-case boundaries remain in force. [PR #16 targeted regression](PHASE_1_3_RESULTS.md#pr-16-targeted-regression).

The student supplied Hamza’s final Word report and completion note. GitHub confirmed [PR #17](https://github.com/EimanW/sqe-petclinic-project/pull/17) merged into `master` at `0adb83254f73649d5359216683ef5ab38e4531e8`, with successful quality-gate and SonarCloud checks. Phase 2 incorporated the exact approved revision at `6b99e9dd17dc4ba4376a7e2b25e46004835c60f8` and reconciled sources and RTM. The checkpoint retains Member A’s canonical risks and exit criteria. Member B’s FR/BR, use cases, RTM and RCA are the inputs to Phase 2 source reconciliation.

## D-18 — Complete each authorized numbered phase in one session

The student authorized one implementation session per full numbered phase beginning with the exact reviewed PR #17 merge. Resolve routine choices within scope and bring all work to one consolidated review. Keep commit, push and next-phase approvals distinct. [Authority and identity](PROJECT_CONTRACT.md).

## D-19 — Select Owner lookup and pre-booking verification

UC-5 tests Owner selection behavior. UC-6 tests Pet identity and existing history before booking. Both address P5/P6/P7 and use independent stored-state checks. B's two-record identical request observation is a retry hazard. The assignment's exactly-once recovery oracle remains the required outcome. [Design selection](PHASE_2_TEST_BASIS.md#selected-coverage) · [Flow design](UC5_UC6_SPECIFICATIONS.md) · [Recovery](AREA_3_ASSESSMENT_PLAN.md#phase-8-controlled-write-failure-and-recovery).

## Phase 3 and Phase 4 execution decisions

- Use separate C-specific test files and one fixture because both phases require the same authenticated browser, isolated direct API contexts, normalized snapshots and form readiness. Leave A/B suites and runner configuration intact.
- Retain the first measured Phase 3 run. The four failures traced to one nested history locator. The fresh-H2 retest changed the selector and preserved exact description/date and state assertions.
- Reuse the final Phase 3 runtime for Phase 4. The two tasks each use a verified new Pet. Preflight sorted returned Pets and Visits by stored ID after a harmless result-order difference was observed, keeping all field checks.
- Use preserved report or trace views for the three deferred figures. Authenticated raw artifacts stay private. EC3 keeps the HOLD recommendation for the existing association defects. [Results](PHASE_3_RESULTS.md) · [Usability](PHASE_4_RESULTS.md).

The consolidated closeout uses the student's seven authorized commit groups across the same 29 paths. Only review-status text changed in the cumulative Word report. Preserve the independently reviewed Word version separately and maintain EC3 HOLD. [Commit chain](COMMIT_LOG.md#local-phase-3-and-phase-4-commit-chain) · [Word versions](SCREENSHOT_REGISTER.md#phase-3-and-phase-4-review-closeout).

## Phase 5 and Phase 6 execution decisions

- Keep the locked assessment dependencies under `e2e/assessment`. Use the team's normal installed Playwright and Member C fixture helpers without modifying prior suites or shared CI.
- Validate actual Angular filter and Visit history state before capture. Use Lighthouse navigation callbacks and supplementary snapshots for the two interaction-dependent states. Demonstrate the verified read-only Type label issue in owned HTML to protect the external Angular pin. [Phase 5 results](PHASE_5_RESULTS.md).
- Use separate role contexts with a loopback-only ZAP proxy for W1/W2. Preserve the role-test setup failures and distinguish multi-role admin behavior from vet-only denials.
- Keep raw ZAP evidence private and share metadata with sensitive values and local build paths removed. On the NVD API failure use the official bulk feed and record the missing Sonatype coverage. [Phase 6 results](PHASE_6_RESULTS.md).
- Retain EC3 HOLD and the historical data-integrity evidence for #9/#10. Preserve all original figure bytes and keep the reviewed technical implementation unchanged during closeout. [Phase 5/6 execution journal](PHASE_5_6_EXECUTION_JOURNAL.md).

Following the passing independent supplied-artifact review and student personal review confirmation, static closeout updated only review-status and AI-use provenance, verified the nine-page Word report and four original PNGs, preserved `phase56-reviewed.docx` privately, and executed the exact ten authorized local contribution commits without rerunning tests or starting Phases 7 and 8. [Commit chain](COMMIT_LOG.md#local-phase-5-and-phase-6-commit-chain) · [Handover](HANDOVER.md).

## Phase 7 and Phase 8 assessment decisions

The student approved the Book Visit workload limits before measurement. Fixed one-second think time and a fresh secured H2 JVM with the same W1 fixture and three warm-up writes make the repetitions comparable. API serialization order for same-date Visit history is normalized by ID for state comparison. Original payload bytes and hashes remain available. P10 remains score 6 and P6 score 8. The canonical EC3 HOLD stays in force. [Frozen protocol](../../tests/team/performance/PROTOCOL.md) · [Measured results](PHASE_7_RESULTS.md).

The isolated Add Pet exercise uses a test-only fault after a real repository insert inside the service transaction. Replay requires the initial, post-fault and restored committed snapshots to agree. This addresses P6 and P8 (P8 score 12). B's duplicate accepted POST observation remains the retry hazard when a prior commit is ambiguous. The E-ENV-06 durability interpretation and team CI adoption remain open. [Assessment plan](AREA_3_ASSESSMENT_PLAN.md#phase-8-controlled-write-failure-and-recovery).

Following the passing independent supplied-artifact review (`phase78-independent-review.zip`) and student personal review confirmation, static closeout updated only review-status and AI-use provenance, verified the ten-page Word report and four original PNGs, preserved `phase78-reviewed.docx` privately, and executed the exact eleven authorized local contribution commits without modifying technical sources, rerunning tests or starting Phase 9. [Commit chain](COMMIT_LOG.md#authorized-phase-7-and-phase-8-contributions) · [Handover](HANDOVER.md).
