# Requirements traceability

Area 1 unit baseline is the 72 tests recorded in Eiman's report. The Area 2 live suite finished with 116 passed, 3 skipped and 7 expected failures. The live Angular Chromium run passed all 10 executable UC-3 and UC-4 cases in 28.1 seconds. UC-3 E3 remains source-based defect evidence for #10. Area 3 cases await team evidence.

| ID | Area 1 unit evidence | Area 2 API test | E2E mapping | Linked defects | Execution evidence |
| --- | --- | --- | --- | --- | --- |
| FR-1 | OwnerRestControllerV1TeamTest | test_path_partitions | UC-1 main; PLANNED UC-5 main/A1/A2/E1/E2; UC-6 main/A1 |  | Mapped API cases passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-2 | OwnerRestControllerV1TeamTest | test_pet_body | UC-1 main/A1/A2; PLANNED UC-6 main (W1 continuity fixture) | #8 | Valid and standard rejection cases passed; known validation response cases xfailed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-3 | PetAgeValidatorTeamTest; OwnerRestControllerV1TeamTest | test_pet_body | UC-1 A1/A2/E1/E2; UC-3 A1/A2/E1 | #8 | Valid and standard rejection cases passed; known validation response cases xfailed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-4 | OwnerRestControllerV1TeamTest | test_path_partitions | UC-1/UC-3 read-back; PLANNED UC-5 main/A1/A2; UC-6 main/A1/A2/E1 | #13 | Mapped API cases passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-5 | OwnerRestControllerV1TeamTest | test_pet_body; test_transition | UC-3 main/E3 | #10 | Valid workflow cases passed; ownership defects supported by source and Area 1 evidence. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-6 | OwnerRestControllerV1TeamTest | test_visit_body; test_path_partitions | UC-2 main/E3; UC-4 main; PLANNED UC-6 A2/E2 (draft/no write) | #9 | Valid workflow cases passed; ownership defects supported by source and Area 1 evidence. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-7 | OwnerRestControllerV1TeamTest | test_visit_body | UC-2 E1; UC-4 E1; PLANNED UC-6 A2/E2 (draft/no write) |  | Mapped API cases passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-8 | ModelTeamTest | test_transition | UC-2 A1; UC-4 main/A1/A2; PLANNED UC-6 main/A1/A2/E1/E2 |  | Mapped API cases passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-9 | OwnerSecurityTeamTest | test_roles | UC-1 E3; UC-2 E2; UC-3 E2; UC-4 E2 | #7 | Mapped API cases passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-10 | OwnerRestControllerV1TeamTest | test_duplicate_create | UC-1 postcondition |  | Passed; two distinct IDs persisted for identical requests. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| BR-1 | PetAgeValidatorTeamTest | test_pet_body; test_visit_body | UC-1 A2/E1/E2; UC-3 A1/E1; UC-4 E1 | #8 | Valid and standard rejection cases passed; known validation response cases xfailed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| BR-2 | OwnerRestControllerV1TeamTest; OwnerSecurityTeamTest | test_roles; test_path_partitions | UC-2 E3; UC-3 E2/E3; PLANNED UC-5 main/A1/A2; UC-6 main/A1 | #7/#9/#10 | Valid workflow cases passed; ownership defects supported by source and Area 1 evidence. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| BR-3 | OwnerRestControllerV1TeamTest | test_transition; test_path_partitions | UC-2 main/A1/E3; UC-4 main; PLANNED UC-6 main/A2/E2 | #9 | Valid workflow cases passed; ownership defects supported by source and Area 1 evidence. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| BR-4 | OwnerRestControllerV1TeamTest (create support) | test_duplicate_create | UC-1 creation/read-back support |  | Passed; two distinct IDs persisted for identical requests. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |

## Phase 2 planned Area 3 links

The PLANNED suffixes add UC-5/UC-6 links within the existing E2E column. Existing execution evidence remains attributed to its original source. Member C's [flow specifications](../member-c/UC5_UC6_SPECIFICATIONS.md) provide the corresponding risk, exact planned Playwright title, phase and evidence mapping for all ten flows (Phase 3 E-UC-03/04). All are unexecuted. The [reconciliation](../member-c/PHASE_2_TEST_BASIS.md) records run timing, inventory and evidence qualifications. The 28/30 API operation/status metric is independent of browser mapping.
