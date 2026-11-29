# Phase 9A integration and regression results

**29 November 2026 · Asia/Karachi**\
**Member C:** Muhammad Huzaima Malik, 24I-3014, BSE-5A.

## Verified integration

GitHub identifies EimanW as the author of PR #18, “Fix #9 and #10: verify the pet belongs to the owner before booking a visit or updating the pet; add regression tests.” Corrective head `1c4d98b5403989604133e58dc12eb1344a94ea9e` was merged at `e245b0af24e321385e0cfde72005d9520edd0baf` at 16:57 PKT. The merge included exactly one corrective commit beyond the previous master baseline `0adb83254f73649d5359216683ef5ab38e4531e8`. [PR #18](https://github.com/EimanW/sqe-petclinic-project/pull/18).

The six incoming changes were the V1 Owner controller, its existing REST controller test, `OwnerRestControllerV1TeamTest`, `MutationKillersTeamTest`, `e2e/tests/uc1-uc2.spec.ts` and `e2e/e2e-summary.txt`. The controller now resolves the specified Owner and selects the Pet from that Owner's collection before either write. BR-2 requires a 404 for an authorized caller with no matching association. BR-3 requires prevention of a mismatched write. Both controllers return 404 before any save on that branch. The role annotations are unchanged.

The controlled, conflict-free merge created `4e4bd3c20cf53f6a09b453f5db0d87323e1e0cdf` on `feat/area3-24i-3014`. Parents are the published feature `8921fd2a59147f28a85b5388fc3a5f4a95fec122` and verified master `e245b0af24e321385e0cfde72005d9520edd0baf`. Author and committer are Muhammad Huzaima Malik, `i243014@isb.nu.edu.pk`. GitHub's authenticated account was `huzaimamalik`. The 46 original published non-merge contributions and both recovery stashes were preserved. [Journal and frozen regression selection](PHASE_9_EXECUTION_JOURNAL.md).

## Defect reconciliation

| Issue | Historical result and canonical risk | Corrective evidence and issue disposition |
| --- | --- | --- |
| [#9](https://github.com/EimanW/sqe-petclinic-project/issues/9) | High / P1, P3 and P6. A Visit could be created through a different Owner's path. UC-2 E3 was an expected failure. | GitHub closed the issue with the PR #18 correction. U4/V4 Java artifact evidence includes the Visit V4 case with 404 and zero saves. The incoming browser test removes the expected failure marker and asserts the 404, unchanged history and absence of the rejected Visit on the Owner page. |
| [#10](https://github.com/EimanW/sqe-petclinic-project/issues/10) | High / P1, P4 and P6. An existing Pet could be modified through a different Owner's path. The defect was tracked by source and Area 1 evidence. | GitHub closed the issue at 17:02 PKT with a PR #18 reference. The U4 artifact shows 404, original Pet name and zero saves. A dedicated UC-3 E3 browser test is still absent. |
| [#8](https://github.com/EimanW/sqe-petclinic-project/issues/8) | Medium / P3, P5. Integrity errors return misleading 404 and disclose an internal exception name. | GitHub marked the issue closed and cited PR #18. The ownership patch leaves the integrity exception handler unchanged and the cited tests do not exercise it. The focused API run produced both integrity-response xfails and the backend streams confirm 404 on create and update. The unchanged handler uses the internal exception name as the title. Keep the behavior as residual and ask B to reconcile the owner-controlled record. |
| [#13](https://github.com/EimanW/sqe-petclinic-project/issues/13) | Medium / P2, P5 and P7. Malformed IDs can surface 500 and an implementation class name. The New Visit submit race can send an incomplete request before Pet details load. | GitHub marked the issue closed and cited PR #18. The patch leaves the relevant exception handling and Angular submit readiness code unchanged. Preserve both documented risks and require a directly attributable correction and retest before clearance. |

The authenticated open-issues listing contained zero issues at the check. B's original defect record and the historical EC3 HOLD remain part of the evidence. The canonical severities and priorities above come from B's record. The hosted issues did not carry those labels. [Canonical defect and original RCA history](../test-management/defect_management_rca.md).

## Book Visit performance regression

The valid write now resolves the Owner and its Pet association before saving a Visit. That material path change triggered the four frozen k6 measurements. Java 21, Maven Wrapper 3.3.4 / Maven 3.10.0, secured H2 / Spring Data JPA and k6 OSS 2.2.0 ran on the same Windows 11 build 26200 machine with Angular stopped. Across all eight pre/post runs, the normalized starting states matched by entity ID (SHA-256 `f72b132a272c4c5fc98ada65f22181df901323eba50dbf4ac7845d724cc35bcc`). Every post-fix run used a distinct JVM, seed 10 Owners, 13 Pets and four Visits, Owner 1 and W1 Pet 14, then warm-up Visits 5–7.

| Post-fix run | VUs | Measured s | Completed | Req/s | Unexpected | p95 ms / limit | k6 exit | Independent readback |
| --- | ---: | ---: | ---: | ---: | ---: | --- | ---: | --- |
| `p7-4897d2c3b24f-01` | 1 | 62.000 | 56 | 0.903 | 0 / 56, 0.00% | 224.414 / 500, pass | 0 | 56/56 |
| `p7-4897d2c3b24f-02` | 1 | 62.000 | 57 | 0.919 | 0 / 57, 0.00% | 147.951 / 500, pass | 0 | 57/57 |
| `p7-4897d2c3b24f-03` | 5 | 62.000 | 273 | 4.403 | 0 / 273, 0.00% | 333.289 / 750, pass | 0 | 273/273 |
| `p7-4897d2c3b24f-04` | 5 | 63.454 | 205 | 3.231 | 0 / 205, 0.00% | 1,721.080 / 750, **fail** | 99 | 205/205 |

Both workloads established their target VUs for at least 61.998 seconds in every run. There were zero interrupted iterations and all 591 successful requests matched independent stored Visit IDs, markers and associations. The Python orchestration exit was 0 because it completed collection; the fourth k6 exit 99 and its threshold failure determine that run's verdict. The 1-VU historical p95 values were 97.269 and 94.191 ms at 0.935 req/s in each run. The 5-VU historical values were 112.806 and 113.833 ms at 4.613 and 4.597 req/s. Every historical limit passed and 687/687 Visits reconciled.

Run 4's 30–45 s window showed p95 2,116.206 ms, of which the corresponding waiting-time p95 was 2,094.917 ms. Boundary host CPU observations for that run were 13.8% and 100.0%, and the JVM accumulated 71.1 CPU seconds in the sampled window. Phase 9A available RAM at the sampled boundaries was roughly 0.62–1.49 GB, compared with 3.17–3.43 GB in Phase 7. The workload, seed and machine were comparable, and available host resources differed. These observations establish a local threshold failure. They do not isolate the contribution from the code change, the host or its processes. Preserve all four measurements and investigate the five-VU case under a quiet matched workload before recommending release. P10 remains active. [Frozen protocol](../../tests/team/performance/PROTOCOL.md) · [Historical baseline](PHASE_7_RESULTS.md).

## Accessibility and dependency impact

The pinned Angular revision `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`, its manifest and lock, browser/proxy configuration, backend POM, scanned Swagger UI bundle inputs, global error handling and deployed-security inputs were unchanged by PR #18. The new association rejection changes the HTTP response for invalid nested paths. The pinned UI has no ordinary action that creates that mismatch. The six existing Lighthouse and axe assessments and the separate owned HTML label correction retain their original revision and dates. The three incomplete contrast checks remain unresolved. Targeted fresh role testing covers the security boundary. Retain original passive ZAP monitoring and sanitized outputs because transport, CORS and headers did not change. Retain the 29 November dependency-audit results with the original 75 Maven report entries, three DOMPurify 3.4.16 advisories, 569 npm entries with zero returned advisories, disabled OSS Index, ancillary TLS warning and skipped Maven test scope. [Accessibility](PHASE_5_RESULTS.md) · [Passive security and dependency audit](PHASE_6_RESULTS.md).

## Hosted CI and gate scope

| Hosted run | Revision actually checked out | Selected outcomes |
| --- | --- | --- |
| [PR #18 run 46259523435](https://github.com/EimanW/sqe-petclinic-project/actions/runs/46259523435) | PR merge test ref `ad3560737970b512806795a1fbe1df506f75f33f` combining corrective head `1c4d98b` and base `0adb832` | 76/76 Maven-selected Java cases across seven team classes, JaCoCo in-scope 171/171 lines and 42/42 branches, PIT 303/304, Sonar quality gate passed. |
| [Master run 46259761342](https://github.com/EimanW/sqe-petclinic-project/actions/runs/46259761342) | Master PR merge `e245b0af24e321385e0cfde72005d9520edd0baf` | Same successful selected counts, coverage, mutation and Sonar outcome. |

The JaCoCo artifacts cover the Visit, Owner, Pet, PetAgeValidator and V1 Owner controller classes. The birth-date validator has 39/39 executed instructions, 15/15 lines and 6/6 branches. The eight passing validator tests include the four basis paths and the inclusive age limits. The JaCoCo XML and JUnit reports substantiate the source decision table. The generated PIT survivor is the removal of the `Owner.setId` call in `addPetToOwner`, line 148. PIT's exact kill fraction is 99.67%. The hosted jobs import a separate Sonar XML from `target/site/jacoco/jacoco.xml` which reported 7 of 90 files unmatched to analyzed sources. The enforced 100% coverage statement applies to the explicit five-class JaCoCo check.

The workflow runs on PRs to master and pushes to master. Its Maven selector is `org.springframework.samples.petclinic.team.**`, with `surefire.failIfNoSpecifiedTests=false`. These runs are nonempty. The selector excludes the `teamrecovery` package. Current CI executes Java unit and MockMvc authorization checks, JaCoCo, PIT and Sonar. It omits the Member B pytest API suite, all Playwright browser cases and usability, the separate role assessment, recovery and the other automated assessment runners. The 23/23 browser evidence in `e2e/e2e-summary.txt` is a committed local runner transcript introduced in `1c4d98b`. It contains A's 12 use-case tests, one vet smoke and B's ten executable tests in 27.1 s. It omits UC-3 E3, Member C's cases and usability. The transcript itself provides no run-time backend SHA, separate runner metadata or hosted browser job. [Current workflow](../../.github/workflows/quality-gate.yml).

GitHub ruleset 28252405 is active and applies to the default branch. It requires PRs and the strict, up-to-date `quality-gate` context. No failure override appears in the workflow. The classic branch-protection endpoint returned 404, while the branch and ruleset responses independently report protection. All eight first-parent project merges since the workflow was introduced have a successful matching master-push run. The original red-to-green sequence and blocked PR were corroborated by [PR #5 red](https://github.com/EimanW/sqe-petclinic-project/actions/runs/46045288518), [PR #5 green](https://github.com/EimanW/sqe-petclinic-project/actions/runs/46045568504) and [PR #6 failure](https://github.com/EimanW/sqe-petclinic-project/actions/runs/46045963459). GitHub reports #6 closed without merging. [Master gate history](https://github.com/EimanW/sqe-petclinic-project/actions/workflows/quality-gate.yml?query=branch%3Amaster).

### Required CI proposal for Member A

Current selection runs Java unit and MockMvc authorization tests, five-class JaCoCo, PIT and Sonar. It omits full pytest API, all Playwright browser/usability, standalone role, recovery, Lighthouse/axe, passive ZAP, dependency audit and k6. Before changing `.github/workflows/quality-gate.yml`, coordinate the pinned Linux/CI-compatible Angular launcher with A/B/C and validate the following proposed job selections.

| Proposed required check | Commands and selection to validate |
| --- | --- |
| Java coverage, PIT and Sonar | Preserve `./mvnw -B clean verify -Dtest='org.springframework.samples.petclinic.team.**' -Dsurefire.failIfNoSpecifiedTests=true`, the existing PIT invocation and waiting Sonar quality-gate command. Require positive Surefire XML totals, scoped JaCoCo 100%, PIT ≥90% and passed Sonar. |
| Recovery | `./mvnw -B -ntp '-Dtest=MemberCAddPetRecoveryTest#rollsBackFailedInsertAndReplaysExactlyOnce' -Dsurefire.failIfNoSpecifiedTests=true -Dmemberc.recovery.evidence=<fresh-path> -Djacoco.destFile=<separate-exec> test`. Job startup is embedded. Require one executed pass and preserve the four independent state snapshots. |
| API | Install `tests/team/api/requirements.txt` at the rehearsed Python pin. Generate current fixtures with `python -B tests/team/api/generate_test_data.py --as-of <CI-date>` in the isolated checked-out run tree. Seed/verify secured loopback H2. Run `python -B -m pytest tests/team/api/ -q -rxXs --junitxml=<private-file>` with adequate bounded execution. Require nonempty JUnit and a matched discovery inventory. B resolves stale skips and dispositions xfails, observed operation/status pairs and timeout handling. |
| Integrated Chromium and usability | On the pinned frontend checkout install its locked dependencies and use the verified same-origin proxy on a fresh secured H2 seed. In `e2e`, run `npm ci`, `npx playwright install --with-deps chromium`, then `npx playwright test --project=chromium --reporter=list,json,junit` with isolated reporter paths. Confirm all required flow titles, both usability tests, and actual outcomes in the reports. |
| Role and other assessment automation | On fresh synthetic instances select `npx playwright test --config=assessment/security.config.ts` and require five recorded decisions. Invoke `node e2e/assessment/accessibility.mjs <new-dir>` for the six-state scan and its `demo` form for the owned comparison. Use `e2e/assessment/zap-passive.mjs` prepare/normal local workflow/collect/shutdown sequencing from the [runbook](../../e2e/assessment/README.md). Run its pinned Maven and npm dependency checks with a separate feed/cache and actual exit evidence. Port or adapt the Windows-only k6 orchestration in a separately reviewed change before requiring it on Linux, or use a pinned Windows runner. Preserve the frozen k6 inputs and exact independent-state verification. Coordinate CI resource conditions and assessment thresholds before adopting any new product gate. |

Preserve one aggregate named `quality-gate` required by the active ruleset. If its dependencies use multiple jobs, have the aggregate run after every dependency and fail when any required result is failed, cancelled or skipped. Enforce nonempty selections and reject unapproved skips/xfails or required-artifact omissions. Upload report artifacts even on failure and retain the original substantive exit. Require a nonempty exact-SHA PR run and matching master run, a genuine failing test blocking merge, and confirmation that every named suite actually executes. This proposal requires Member A's authorization. The current workflow and ruleset stay as observed.

## Integrated ownership API checks

A fresh secured H2 runtime started with 10 Owners, 13 Pets and four Visits. An ordinary W1 create added synthetic Pet 14 under Owner 1. BR-2 and BR-3 were checked against the integrated feature tree with Owner 2 as the unrelated Owner.

| Check | Status | Independent persisted state |
| --- | ---: | --- |
| #9, Visit request with mismatched association | 404, empty body | Full Owner, Pet and Visit inventory and scoped reads matched the before-state. There was no new Visit or unrelated record change. |
| #10, Pet update request with mismatched association | 404, empty body | Target Pet fields, Owner association, Visit history and unrelated records matched both before-states. |
| Matching Visit positive control | 201 | Visit 5 independently appeared under Pet 14 and matched the global and by-ID reads. |
| Matching Pet update positive control | 204 | The same Pet ID and Owner association remained, updated fields matched, and Visit 5 persisted. Owner 2 was unchanged. |

The isolated ownership stage exited 0. Raw `ownership-readbacks.json` and `ownership-positive-controls.json` preserve the actual IDs and normalized snapshots. These checks corroborate issue #9 and #10 closure behavior. They do not add a Member B browser case or prove role authorization.


### Historical Phase 9A execution of Member B's API suite

The first fresh-H2 run regenerated the canonical partitions for 29 November in a private copy of B's source and OpenAPI. It discovered 126 cases. It reached the five-minute runner bound and exited 124. The partial console output and backend evidence are retained without a final suite verdict.

On another fresh H2 instance, the focused selection used the unchanged B suite and the same regenerated data, with roles, transition, duplicate-create, path partitions, missing-record type IDs and malformed-date bindings. It selected 41/126 and finished in 145.41 s with exit 0. Outcomes were 33 ordinary passes, three stale `#9` skips, five strict expected failures and zero unexpected failures. Eighty-five cases were outside this selection. Of five xfails, two are the #8 integrity-response expectations and three are malformed-date bindings. This selection exercised 25/30 documented operation/status pairs (83.33%). The five unobserved pairs were HTTP 400 across the two GET and three write operations. This result has a narrower selection than the earlier 28/30. Keep the historical measurement and scope.

The executed role selection covered VET_ADMIN 403 and anonymous 401, internal exception-name checks and independent state equality on the two core W1/W2 writes, the nested edit and both scoped reads. The transition and duplicate-create checks supplied valid write/read-back evidence. At this checkpoint, UC-3 E2 and UC-4 E2 used API-only denial and state assertions in the Playwright runner. UC-3 E3 was outside the browser selection. The subsequent update below records B's reported rerun and verified removal of stale skips.


## Controlled Add Pet recovery regression

`MemberCAddPetRecoveryTest#rollsBackFailedInsertAndReplaysExactlyOnce` passed as the only selected test in 37.35 s, with zero failures, errors or skips and Maven exit 0. The isolated exact-source snapshot ran secured H2 with `spring-data-jpa` and `member-c-recovery` on loopback port 56484.

| Checkpoint | Owners / Pets / Visits | Intended Pet count | Observation |
| --- | --- | ---: | --- |
| Initial | 10 / 13 / 4 | 0 | Fresh committed-state read. Owner 1 contains seeded Pet 1, Leo. |
| After fault | 10 / 13 / 4 | 0 | The real repository inserted ID 14 inside the active service transaction. The deterministic pre-commit exception yielded HTTP 500 and ROLLED_BACK. |
| Restored | 10 / 13 / 4 | 0 | Fault disabled. The restored real repository read Leo, ID 1. A separate autocommit snapshot still matched initial. |
| After one retry | 10 / 14 / 4 | 1 | The real repository inserted ID 15 and the transaction committed. HTTP 201 and independent scoped HTTP 200 agreed. Zero orphans or duplicates. |

The two transaction observations and four state snapshots are under `recovery-01/state`. The behavior supports a controlled replay after independently confirming rollback. Accepted duplicate POST behavior and H2 state loss on JVM restart retain their previous scope. The historical successful run and both earlier development failures remain preserved. [Phase 8 original results](PHASE_8_RESULTS.md).


## Integrated Chromium and usability

The complete default selection discovered 35 tests across five spec files and ran on the unchanged Chromium project with one worker, zero retries and loopback secured H2 through the pinned Angular same-origin proxy. The runtime retry completed with **35 ordinary passes**, zero expected failures, unexpected failures, flakes, skips or exclusions, and exit 0. Playwright JSON duration was 178.257 seconds. The first attempt stopped in Angular startup before selecting or executing tests because the Windows sandbox blocked a build subprocess. This was a recorded setup failure.

| Selected file | Ordinary passes / selected | Scope |
| --- | ---: | --- |
| `uc1-uc2.spec.ts` | 12/12 | UC-1 Add Pet and UC-2 Book Visit, including normal, alternative, exception, role and ownership cases. |
| `uc3-uc4.spec.ts` | 10/10 | B's executable Edit Pet and Visit history cases. The source-only UC-3 E3 is absent. UC-3 E2 and UC-4 E2 make API-only denial and state assertions. |
| `uc5-uc6.spec.ts` | 10/10 | C's Owner and Pet identity, readback and Visit-history flows. |
| `area3-usability.spec.ts` | 2/2 | Future-date correction and real keyboard submission with independent state. |
| `rbac-vet.spec.ts` | 1/1 | Vet-only Owner screen denial smoke. |

UC-2 E3 passed as an ordinary test in 2.115 s. It asserted 404, unchanged persisted Pet history and the absence of the rejected Visit in the intended Owner page while the Pet stayed visible. The existing frontend provides no normal control for creating that mismatch, so the test's rejection request is a direct API step and its browser portion checks the visible outcome. The separate global state comparison established that no unrelated record changed.

USAB-W1 showed the exact “Birth date cannot be in the future” correction for 30 November and disabled Save. The corrected form returned HTTP 201 and independently persisted Pet 14 under Owner 1. USAB-W2 verified focus from Specialties through Date, Open calendar, Description, Back and Add Visit. Actual Enter submission returned HTTP 201 for Visit 5 under Pet 15. The intended Owner and Pet history showed the Visit, which the test independently verified. The two cases took 7.749 and 5.771 s in the combined runner. Their raw attachments identify the actual data and oracles. Existing technical assertions carried over without source changes.


## Isolated role assessment

The approved runtime retry used the separate `assessment/security.config.ts` selection, a fresh secured H2 seed, the pinned Angular proxy and no passive scan. One Playwright test passed in a 11.987 s runner duration, exit 0, with no skips, flakes or exclusions. Its five recorded decisions were:

| Decision | Actor and operation | Expected and actual |
| --- | --- | --- |
| SEC-ROLE-01 | Owner administrator reads Owners and the intended household | HTTP 200 and 200 |
| SEC-ROLE-02 | Owner administrator adds a Pet to Owner 1 | HTTP 201, independently verified Pet 14 |
| SEC-ROLE-03 | Owner administrator books a Visit for that Pet | HTTP 201, independently verified Visit 5 for Pet 14 |
| SEC-ROLE-04 | Vet-only account opens Owners | HTTP 403, no internal exception name |
| SEC-ROLE-05 | Vet-only account opens the valid saved New Visit form route | HTTP 403, no internal exception name |

The role proof verified anonymous 401, Vet access to the Vet control and denial on the Owner area. Independent state snapshots matched before and after both browser denials. The focused API role suite independently establishes denial of both workflow writes, whereas the separate browser role scenario verifies the observed protected screens and positive writes. Both listeners shut down.

## Custom mutation verification

The historical November 27 report records five kills. PR #18 adds a new occurrence of the CM2-b pattern, so the exact integrated revision was checked in a private source snapshot. The unmutated control ran 76 cases with exit 0. Each variant selected the same 76. A kill required a test assertion failure. The durable working tree, published branches and application sources remained unchanged.

| Variant | Applied occurrences | Assertions failed | Test errors | Exit | Verdict |
| --- | ---: | ---: | ---: | ---: | --- |
| CM1-a | 1 | 2 | 0 | 1 | KILLED |
| CM1-b | 1 | 1 | 0 | 1 | KILLED |
| CM1-c | 1 | 1 | 0 | 1 | KILLED |
| CM2-a | 9 | 2 | 0 | 1 | KILLED |
| CM2-b | 2 | 4 | 1 | 1 | KILLED |

The separate hosted PIT result covers generated mutants. Individual isolated custom outcomes and method names are in the private summary and Maven logs.

## Phase 9A exit criteria and decision

| Criterion | Target | Phase 9A actual | Verdict |
| --- | --- | --- | --- |
| EC1 | 403 for VET_ADMIN with sanitized body on 100% of W1/W2 writes and zero open role defects | 2/2 core writes returned 403 with no internal exception name in the API role selection. Nested edit and both scoped reads were also covered. All five separate role decisions passed and #7 is closed. | Met |
| EC2 | 100% birth-date statement and branch coverage, complete MC/DC, PIT ≥90% and all custom mutants killed | PetAgeValidator 39/39 instructions, 15/15 lines and 6/6 branches. Eight hosted cases include all four source basis paths and both boundaries. The single-condition decisions have both truth values exercised. PIT 303/304, 99.67%. Exact-revision custom results 5/5. | Met |
| EC3 | Zero open High-severity data-integrity defects on the shared Pet record | Zero at the verified issue cutoff. #9 and #10 are closed and both targeted integrated retests returned 404 with full unchanged state. Current API and browser evidence corroborate #9. The #10 browser case is still missing. | Met |
| EC4 | All 12 UC-1/UC-2 flows automated, with postconditions; pass or documented expected failure | All 12 passed ordinarily, including UC-2 E3 in 2.115 s. The separate vet smoke also passed. B/C populations are outside this criterion. | Met |
| EC5 | 100% of master merges pass tests, JaCoCo 100%, PIT ≥90% and the Sonar gate | Eight of eight matched master merges passed the configured required gate. Both PR #18 runs selected 76 Java cases with integrated 100% scoped line/branch and PIT above threshold plus a passed Sonar gate. The all-level CI gap remains open. | Met for configured gate |

The earlier release HOLD for EC3 remains the historical decision. The current scoped product recommendation is **HOLD** because the five-VU Book Visit result measured 1,721.080 ms against the frozen 750 ms p95 limit. The observed host resource deviation and response wait-time increase require a quiet comparable retest. The formal canonical thresholds are unchanged. Academic submission readiness has additional open items.

See the [hold history and control actions](../test-management/TEST_PLAN.md#phase-9a-exit-criteria-reassessment) and [remaining owner actions](MANUAL_ACTIONS.md#phase-9a-human-and-team-actions).

## Subsequent limited reassessment

The Phase 9A verdict above records that checkpoint. The authorized one-run follow-up measured 210.119 ms p95, 4.435 requests/s, zero unexpected failures and 275/275 stored Visits at five VUs for 62.000 s. The 1,721.080 ms threshold failure did not reproduce under the follow-up conditions. Both results remain in the record. Member C subsequently recommended scoped RELEASE. [Final comparison and decision](PHASE_9_FINAL_ASSESSMENT.md).

## Member B post-fix regression and hosted verification

On 29 November 2026 (Asia/Karachi), Hamza Atif reported rerunning Area 2 on backend `e245b0af24e321385e0cfde72005d9520edd0baf` after PR #18. His updated Area 2 Word report and the versioned API README record **121 passed, zero skipped and seven expected failures**, with **93.33% API coverage (28/30 documented operation/status pairs)**. Both GET operations lacked an observed 400. Four xfails cover #8 and three cover date binding. He reports that #9 and #10 returned 404 with the target Pet and both Owner records unchanged, that all **10/10 executable UC-3/UC-4 Playwright cases** passed, and that EC3 is met. He recommends RELEASE with #8/#13 as Medium residual risks. The updated Word report records 1.3 minutes for the browser rerun. Earlier 26.0 s (Word) and 28.1 s (versioned) results remain separately attributed historical claims awaiting raw timings. [API README at PR #19](https://github.com/EimanW/sqe-petclinic-project/blob/7f289284ee71d81f9d1fb966f078f54b526c6e18/tests/team/api/README.md).

Authenticated hosted master is `7f289284ee71d81f9d1fb966f078f54b526c6e18`, the [PR #19 merge](https://github.com/EimanW/sqe-petclinic-project/pull/19). Hamza Atif authored [regression commit `d30895b90ce8c883831c79bc6ded53cfcc0ffb4c`](https://github.com/EimanW/sqe-petclinic-project/commit/d30895b90ce8c883831c79bc6ded53cfcc0ffb4c). The seven incoming paths comprise one pytest file and six documentation paths. The source removes the three stale #9 skips and adds parameterized POST Visit and PUT Pet regressions that assert 404 and compare the target Pet, owning fixture and unrelated Owner before and after. Production, dependency, CI and Playwright sources are identical to the assessed master parent.

The exact-master [quality gate](https://github.com/EimanW/sqe-petclinic-project/actions/runs/46269490316) and SonarCloud check succeeded. The available 65-file `quality-reports` archive (ID `15313990845`) was inspected and contains Java Surefire, JaCoCo and PIT reports. No exact-run Area 2 pytest JUnit, Playwright HTML/JSON or traces were located. The post-fix totals remain Member B's reported results. Earlier independent evidence includes the focused 41-case API and 35-case integrated Chromium selections and both targeted no-change ownership checks. UC-3 E3 has API verification. Browser-visible rejection assertions for UC-3 E2 and UC-4 E2 still need confirmation. GitHub shows #8 and #13 closed as completed. The documented product behaviors lack an attributable fix and remain Medium residual risks.
