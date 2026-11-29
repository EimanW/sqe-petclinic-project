# Phase 7 performance and load results

## Protocol and execution

Measured W2 Book Visit using the secured local `POST /petclinic/api/owners/1/pets/{petId}/visits` with Owner 1 and the Pet created through W1. The student approved p95 ceilings of **500 ms at 1 VU** and **750 ms at 5 VUs** and an unexpected failure rate **strictly below 1%** in both workloads. The [frozen protocol](../../tests/team/performance/PROTOCOL.md) records the rationale, 62 s target interval, one-second per-VU think time and independent readback. The private protocol copy was made at 12:16:04.2939519 PKT on 29 November 2026, SHA-256 `1761f84d0d94eddb0583cb3365266bc0d76da261b7b0f1a226bde013467ad76e`. Formal adoption as a team release criterion remains pending.

Grafana k6 OSS 2.2.0, Windows amd64, commit `00a9a1b7f5`, ran against the same secured H2 and Spring Data JPA configuration at `9e71585bf6163919b5fb89a6e5ffd59e3ae62828`. Java 21.0.12.1, Maven Wrapper 3.3.4, Maven 3.10.0 and Spring Boot 4.2.0 ran on Windows 11 build 26200 with an Intel Core i7-1185G7 and 16,872,693,760 bytes RAM. Angular remained stopped. The separate smoke created and independently read back one Visit, k6 exit 0. Its samples are outside the measured comparison.

## Measured results

| Run | VUs | Duration (s) | Requests | Success | Unexpected | Failure % | p95 (ms) | Completed req/s | Thresholds | Readback |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |
| p7-91db27e8f5ad-01 | 1 | 62.000 | 58 | 58 | 0 | 0.00% | 97.269 | 0.935 | Both pass | 58/58 |
| p7-91db27e8f5ad-02 | 1 | 62.000 | 58 | 58 | 0 | 0.00% | 94.191 | 0.935 | Both pass | 58/58 |
| p7-91db27e8f5ad-03 | 5 | 62.003 | 286 | 286 | 0 | 0.00% | 112.806 | 4.613 | Both pass | 286/286 |
| p7-91db27e8f5ad-04 | 5 | 62.000 | 285 | 285 | 0 | 0.00% | 113.833 | 4.597 | Both pass | 285/285 |

All four k6 commands exited 0 and reported zero interrupted iterations. Each run supplied 60 raw in-window VU samples, all at the respective target, with all VUs first observed within 1.4 ms of scenario start. Each run therefore maintained the established workload for at least 61.998 s. One Run 3 request completed about 2.627 ms into graceful stop and is included in that run's throughput denominator. The final pacing sleep is excluded. Recalculation from raw samples matched the k6 p95, count and Rate export for each run.

## Starting state and independent verification

Every run used a new loopback JVM and the same tracked build inputs, Maven arguments, profile, datasource, script and runtime machine. Whole seed counts were 10 Owners, 13 Pets and four Visits. Each W1 fixture was Pet 14 (Phase7Fixture, cat, born 2020-01-01), associated with George Franklin (Owner 1), with zero prior Visits. Before k6, each target contained exactly the same three warm-up Visits (IDs 5–7). The seed SHA-256 matched across all four runs. The pre-run payload byte hashes differed due to the serialization order of same-date history. All four full payloads compared equal when the entity lists were sorted by ID. The normalized SHA-256 was `f72b132a272c4c5fc98ada65f22181df901323eba50dbf4ac7845d724cc35bcc`.

Independent Owner, scoped Pet and global Owner/Pet/Visit reads reconciled **687/687** successful measured responses to unique Visit descriptions and matching IDs and fields. No missing, duplicate, ambiguous or misassociated Visit was observed. Removing the new rows from the comparison left the original seed, fixture and warm-up records equal. The scoped normal-association result leaves defect #9 open.

## Interpretation and acceptance

The two 1-VU runs completed the same 58 requests and differed by 3.078 ms at p95. The 5-VU runs differed by one completed request and 1.026 ms at p95. Measured throughput increased about **4.92×** and the mean of the repeated p95 measurements rose from 95.730 ms to 113.319 ms. Observed failures stayed at zero, with a finite sample of 687 attempts. JVM CPU time during the sampled windows rose from approximately 4.9–5.0 s to 27.2–27.4 s. Host CPU was sampled at the boundaries (4.7–22.6%), with approximately 3.17–3.43 GB available RAM. The shared host was not exclusive and these point samples cannot resolve transient resource use. A bottleneck cannot be isolated from these measurements.

**C10 and C11 are verified within scope.** All workloads satisfy their predeclared limits. These results address P10 (concurrent response time) and normal shared-record consistency under P6 on a local paced workload. The same-host HTTP connection, Basic auth, seeded in-memory H2 and short paced windows limit extrapolation to production storage, network and saturation. No new performance threshold finding was observed. Canonical release status stays **HOLD** under EC3 for open defects #9 and #10. [Shared test plan](../test-management/TEST_PLAN.md#canonical-exit-criteria).

## Evidence and reproduction

Private checkpoint root `D:/SQE-Project/Private-Evidence-Backup/phase78-20261129-120824/phase-7/`. E-PERF-01 uses `pre-run-protocol.md`, `pre-run-attestation.json` and `k6-inspect.log`. E-PERF-02 through E-PERF-05 use the four run directories in table order. Each includes the original k6 streams, NDJSON, k6 JSON summary, conditions with exact command and PIDs, seed, W1 creation, pre-warm-up, warm-up, before/after readbacks, reconciliation and shutdown record. `performance-comparison.csv` and `comparability.json` link the runs. [Run commands and metric verification](../../tests/team/performance/README.md) · [Journal](PHASE_7_8_EXECUTION_JOURNAL.md).
