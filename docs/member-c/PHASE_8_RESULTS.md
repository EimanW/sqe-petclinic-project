# Phase 8 Add Pet failure and recovery results

**C12 verified within the isolated H2 lifetime.** Run `r8-20261129-03` selected one JUnit test, `MemberCAddPetRecoveryTest#rollsBackFailedInsertAndReplaysExactlyOnce`. It passed with zero failures, errors and skips in 31.80 s, Maven 58.378 s, exit 0. Backend revision `9e71585bf6163919b5fb89a6e5ffd59e3ae62828`. Java 21.0.12.1, Maven Wrapper 3.3.4, Maven 3.10.0, Surefire 3.6.1, Spring Boot 4.2.0 and H2 2.5.252. [Reproduction](../../tests/team/recovery/README.md).

## Fault and transaction boundary

The test starts the real secured application with profiles `h2,spring-data-jpa,member-c-recovery`. It listens at a random port on loopback and loads the checked-in synthetic seed into `jdbc:h2:mem:member_c_recovery`. A transient synthetic user holds the real Owner-admin authority. The test sends the same valid Add Pet request twice to `/petclinic/api/owners/1/pets`. Its intended Pet is Phase8RecoveryPet, cat (type 1), born 2020-01-01.

The controller calls `ClinicServiceImpl.savePet`, which resolves the type and delegates to Spring Data within the service's `@Transactional` boundary. The imported test-only aspect intercepts only the named Pet fixture at `springDataPetRepository.save`. It calls the real repository and confirms one inserted row with the allocated ID is visible from JDBC inside the active transaction. After registering the transaction-completion observation, it throws `TransientDataAccessResourceException` when the fault is enabled. The exception escapes the service method and the transaction rolls back. Production exception advice returns HTTP 500 with a problem JSON body. There is no enclosing test transaction. Each readback opens an autocommit JDBC connection outside the request transaction in the same H2 database lifetime. [Controller](../../src/main/java/org/springframework/samples/petclinic/rest/controller/v1/OwnerRestControllerV1.java) · [Service](../../src/main/java/org/springframework/samples/petclinic/service/ClinicServiceImpl.java) · [Fault source](../../src/test/java/org/springframework/samples/petclinic/teamrecovery/MemberCRecoveryFaultConfiguration.java).

## Persisted checkpoints

| Checkpoint | Owners / Pets / Visits | Intended Pets | Observed outcome |
| --- | --- | ---: | --- |
| Initial | 10 / 13 / 4 | 0 | George Franklin (Owner 1) had the seeded Leo (Pet 1). Six types and all baseline fields captured. |
| After failure | 10 / 13 / 4 | 0 | One fault invocation, HTTP 500. ID 14 was visible before transaction completion, then the callback reported ROLLED_BACK. Fresh rows match the initial snapshot. |
| Dependency restored | 10 / 13 / 4 | 0 | Disabled the fault and the real Pet repository read Leo, ID 1. A fresh read still matched before replay. |
| After one retry | 10 / 14 / 4 | 1 | Same request returned HTTP 201 with `Location: /api/pets/15`. Callback reported COMMITTED. A scoped GET 200 independently confirmed Pet 15 under Owner 1 with exact fields and no Visits. |

The final JDBC state contains exactly one intended Pet, no duplicate, zero orphan Pets/Visits, and unchanged earlier Owners, Pets, types and Visits. There were two repository write invocations and one injected fault. Allocation of ID 14 inside the rolled-back transaction did not create a committed record. ID 15 is the only intended committed record. [Integration test](../../src/test/java/org/springframework/samples/petclinic/teamrecovery/MemberCAddPetRecoveryTest.java).

## Scope and limitations

Replay is supported only after the first request's lack of a commit is independently proven. Member B's observation that two accepted identical Pet POSTs produce two records remains applicable to ambiguous outcomes. The test establishes neither general idempotency nor exactly-once network delivery. P6 and P8 retain their canonical scores. H2 retains committed state for this database lifetime and loses it on JVM restart. The Phase 1.2 restart observation and separate E-ENV-06 PostgreSQL durability plan remain applicable. Instructor interpretation, separate member coordination and team CI selection are pending. EC3 remains **HOLD** for #9 and #10. [Durability plan](PHASE_1_2_RESULTS.md#e-env-06-durability-plan) · [Canonical exit criteria](../test-management/TEST_PLAN.md#canonical-exit-criteria).

## Evidence

E-REC-01 is preserved in `D:/SQE-Project/Private-Evidence-Backup/phase78-20261129-120824/phase-8/r8-20261129-03/`. Open `conditions.json` for the exact runner invocation and hashes, `maven.stdout.log` and `maven.stderr.log` for original output, `surefire/` for copied original reports and `state/` for the four named JSON snapshots, fault/retry responses, transaction and restoration observations, scoped readback and outcome. `recovery-checkpoints.json` is a compact verified view of those originals at the phase root. Recovery JVM PID 30908, port 60563, exited after `@DirtiesContext` closed the application and pool.

Two development attempts are preserved in the same phase root. `r8-20261129-01` exited 1 before running the test because Surefire 3.6.1 was missing from the offline cache. `r8-20261129-02` retrieved the pinned plugin but exited 1 at compilation because the draft assumed an Optional repository return type. The successful run corrected that test assumption using the actual Pet return type and kept the state oracles intact. The successful runner recorded a nonblocking Surefire dumpstream notice about absolute manifest classpaths on Windows. Its text and XML reports were produced at the default Maven report location and preserved privately. [Execution journal](PHASE_7_8_EXECUTION_JOURNAL.md).
