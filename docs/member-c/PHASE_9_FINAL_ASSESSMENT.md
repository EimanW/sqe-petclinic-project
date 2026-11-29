# Phase 9 final technical assessment

**29 November 2026 PKT · Muhammad Huzaima Malik · 24I-3014 · BSE-5A**

**Member C recommendation: RELEASE for the assessed local W1/W2 scope.** Canonical gates EC1–EC3 are met at the verified revision and issue cutoff. The single authorized five-VU repeat passed. The earlier latency failure remains a performance risk with an unresolved cause. Team acceptance and final academic submission remain pending.

## Integrated evidence retained

PR #18 (`1c4d98b`, master merge `e245b0a`, local sync `4e4bd3c`) resolved #9 and #10 by requiring the Pet to belong to the routed Owner before writing. Independent comparisons of Owner, Pet and Visit state confirmed that both cross-owner writes returned empty 404 responses and changed no records. Matching requests returned 201 for a persisted Visit and 204 for the Pet update. The historical EC3 HOLD applied while those High issues were open. The Phase 9A supplementary HOLD reflected the subsequent five-VU latency miss.

The integrated Chromium runner recorded 35/35 ordinary passes in 178.257 s, including C's 10 UC-5/6 and two usability cases. UC-2 E3 passed ordinarily. The isolated role suite recorded five passing decisions. The recovery run observed committed-state counts 0, 0, 0 and 1 after the real insert, injected fault, dependency restoration and single replay. Scoped hosted JaCoCo reached 100% line/branch, PIT killed 303/304 and all five custom mutants were caught. The full 126-case API execution reached its five-minute bound. The isolated focused selection finished with 33 ordinary passes, three stale #9 skips and five strict xfails out of 41, with 25/30 operation/status pairs observed. That selection is historical. B subsequently reported 121 API passes, zero skips, seven expected failures and 28/30 API pairs, plus 10/10 executable UC-3/4 cases. UC-3 E3 has API verification. Browser-visible rejection for UC-3 E2 and UC-4 E2 still needs confirmation. See the [original integrated results](PHASE_9_REGRESSION_RESULTS.md).

## Book Visit performance history

Both workload classes used the existing limit for their VU count, with unexpected failures strictly below 1%. This authorized follow-up repeated only workload B run 2. Established target load exceeded 60 seconds in every row. The durations below include classified completions for requests started within the target period. Each rate was 0.00% unexpected and passed the failure threshold. Persisted-state counts match successful responses.

| Phase and run | VUs | p95 ms | Measured s | Requests | Requests/s | Unexpected | p95 limit / status | Reconciled Visits |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: |
| Phase 7 A1 | 1 | 97.269 | 62.000 | 58 | 0.935 | 0/58 | 500 / Pass | 58/58 |
| Phase 7 A2 | 1 | 94.191 | 62.000 | 58 | 0.935 | 0/58 | 500 / Pass | 58/58 |
| Phase 7 B1 | 5 | 112.806 | 62.003 | 286 | 4.613 | 0/286 | 750 / Pass | 286/286 |
| Phase 7 B2 | 5 | 113.833 | 62.000 | 285 | 4.597 | 0/285 | 750 / Pass | 285/285 |
| Phase 9A A1 | 1 | 224.414 | 62.000 | 56 | 0.903 | 0/56 | 500 / Pass | 56/56 |
| Phase 9A A2 | 1 | 147.951 | 62.000 | 57 | 0.919 | 0/57 | 500 / Pass | 57/57 |
| Phase 9A B1 | 5 | 333.289 | 62.000 | 273 | 4.403 | 0/273 | 750 / Pass | 273/273 |
| Phase 9A B2 | 5 | 1,721.080 | 63.454 | 205 | 3.231 | 0/205 | 750 / Fail | 205/205 |
| Phase 9 follow-up B2 | 5 | 210.119 | 62.000 | 275 | 4.435 | 0/275 | 750 / Pass | 275/275 |

### What the investigation established

- The old W2 path attached an ID-only Pet object and saved the Visit. PR #18 first calls `findOwnerById`, then searches `Owner.getPet(petId)` over the loaded collection. The active JPA repository explicitly left-join-fetches Pets, and the Pet model fetches Visits eagerly. Existing SQL logs show the Owner/Pet join, type lookup and per-Pet Visit reads before writes. The scoped Owner/Pet DEBUG SQL count across complete setup, test and teardown was 9 for historical B2 with 285 measured writes, 217 for Phase 9A B2 with 205, and 287 for follow-up B2 with 275. The unchanged integrated path adds work and can read growing history. The logs contain statement shapes and counts with no per-query elapsed time. They cannot assign the measured latency to SQL, object loading or logging.
- Phase 9A B2 had 73/205 requests above 750 ms, median 181.202, p95 1,721.080, p99 2,117.707 and maximum 3,157.999 ms. Waiting p95 was 1,710.950 ms and blocked p95 was 0.000 ms. Completion-window p95 moved from 306.549 and 316.145 ms in the first two 15-second windows to 2,116.206 and 1,799.916 ms in the next two. The delayed responses began well before graceful stop. Zero interrupted iterations or unclassified attempts were recorded, and the final classified response extended the throughput denominator by 1.454 s. Waiting includes the elapsed time to the first response byte as seen by k6. It does not isolate an application or host subsystem.
- Phase 9A B2 host CPU was 13.8% before and 100% after, with about 1.32 to 1.30 GiB available RAM. JVM total CPU increased by 71.141 CPU-seconds versus 36.438 in the preceding integrated five-VU run. Working set was about 313–323 MiB. Desktop and background processes were present. The student reported that the laptop was hanging during the failed run. These endpoint samples and the reported disturbance make contention plausible, but there is no contemporaneous continuous baseline, GC/paging trace, per-request SQL timing or established root cause. JVM GC remained uninstrumented in the available logs.
- The nine runs share the same normalized starting-state SHA-256 `f72b132a272c4c5fc98ada65f22181df901323eba50dbf4ac7845d724cc35bcc`, with equivalent seed, Pet 14 and three verified warm-up Visits. Some byte hashes differ because history rows with the same date may be ordered differently. Runtime records match the Windows host, Java 21, Spring Boot 4.2.0, k6 2.2.0, security, loopback, profiles, SQL logging and frozen script. Historical build `9e71585b` predates PR #18. Both integrated sets used `4e4bd3c`. Host conditions were variable. Follow-up preflight samples were 6.2–25.2% CPU with 2.58–2.78 GiB available. Sparse during-run samples recorded 14.7–64.2% CPU and 2.03–2.93 GiB available on the shared laptop. Angular was stopped throughout.
- Follow-up run `p7-894edd607388-04` had five active VUs for 61.9996 s and no interrupted iterations. Waiting p95 was 209.819 ms, maximum duration was 279.515 ms, and no request exceeded 750 ms. Its raw samples reproduced the k6 summary and the independent global and Owner/Pet state checks reconciled each ID and marker, with no duplicates, extras or unrelated changes. The 1,721.080 ms failure did not reproduce under these conditions. The 210.119 ms p95 still exceeds both historical five-VU measurements. C proposes retaining P10 (likelihood 2 × impact 3 = 6, Medium) and reviewing the query/load profile and host/GC telemetry if the tail rises again. The evidence covers the frozen paced local H2 workload only.

## Canonical acceptance and residual risk

| Criterion | Verified actual | Status |
| --- | --- | --- |
| EC1 · W1/W2 VET_ADMIN write denial and zero open role defects | 2/2 returned sanitized 403, five related browser decisions passed and #7 is closed. | Met |
| EC2 · scoped validator statement and branch 100%, MC/DC, PIT ≥90% and all custom mutants | 39/39 instructions, 15/15 lines, 6/6 branches and MC/DC evidence. PIT 303/304 (99.67%) and custom 5/5. | Met |
| EC3 · zero open High shared-record integrity defects | #9/#10 closed and verified through negative and matching readbacks. The fresh hosted open-issue list was empty. | Met |
| EC4 · all 12 UC-1/UC-2 automated with postconditions | 12/12 ordinary passes including UC-2 E3. | Supporting criterion met |
| EC5 · all master merges green through the configured gate | 8/8 matched master merges. PR #18 PR and master runs each selected 76 Java cases with scoped JaCoCo, PIT and Sonar passing. | Supporting criterion met for configured Java gate |

The [canonical plan](../test-management/TEST_PLAN.md#canonical-exit-criteria) defines EC1–EC3 as release gates. EC4 and EC5 support the decision. Performance is a separate Member C assessment with unchanged limits. The local release recommendation retains P10, #8/#13 and the existing documented assessment limits. Team CI coverage, approval and academic packaging are tracked separately in the [completion report](../test-management/COMPLETION_REPORT.md).

## Issues requiring Member B disposition

The authenticated read-only check on 29 November reconfirmed both issues closed as completed. #8 closed at 17:02:30 PKT and #13 at 17:01:49 PKT. Both closures cite the PR #18 ownership regression. #8 remains a Medium/P3 P5 finding. Two #8-related focused xfails corroborate the integrity handler's wrong status and internal exception title. PR #18 changed the Owner controller and ownership tests. The `DataIntegrityViolationException` advice remains on the same path. #13 remains a Medium/P2 P5/P7 finding. Historical evidence records generic 500 and an internal exception title on nonnumeric ID binding and a separate early-submit race on the pinned client. PR #18 changed neither exception advice nor Angular readiness. There is no attributable corrective retest for those two #13 behaviors.

**Request to Hamza Atif.** PR #19 removed the stale #9 skips and added the ownership regressions. Supply the raw JUnit, coverage, fixture and exact test revision for the reported API rerun and the Playwright HTML/JSON or traces for the reported 10/10 rerun. Confirm browser-visible rejection for UC-3 E2 and UC-4 E2. UC-3 E3 is API-verified. Coordinate any additional browser flow required by the assignment. For #8, agree the sanitized 409 or 400 contract, preserve pre/post state, and attach the actual corrective change and integrated retest or recommend an issue disposition. For #13, cover both malformed-ID error translation and a delayed-load browser submission check with no premature write. Attach exact revisions, tool versions, discovery, commands, elapsed times, raw reports and attributable logs for the earlier 26.0/28.1 s claims or mark them unverified. Coordinate defect and RTM amendments with the team. [Post-fix results and provenance](PHASE_9_REGRESSION_RESULTS.md#member-b-post-fix-regression-and-hosted-verification).

Member A and Member B also reported RELEASE. Formal team adoption remains open. The independently reviewed and student-approved reports are installed. [Report evidence](EVIDENCE_REGISTER.md#installed-final-individual-report-and-closeout).
