# Requirements traceability

Area 1 unit baseline is the 72 tests recorded in Eiman's report. The pre-fix Area 2 live suite recorded 116 passed, 3 skipped and 7 expected failures. After PR #18, the suite recorded 121 passed and 7 expected failures with no skips and 93.33% API coverage (28/30). The post-fix live Angular Chromium run passed all 10 executable UC-3 and UC-4 cases. The API regression for #10 verifies the UC-3 E3 rejection and unchanged record. Area 3 cases await team evidence.

| ID | Area 1 unit evidence | Area 2 API test | E2E mapping | Linked defects | Execution evidence |
| --- | --- | --- | --- | --- | --- |
| FR-1 | OwnerRestControllerV1TeamTest | test_path_partitions | UC-1 main |  | Mapped API cases passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-2 | OwnerRestControllerV1TeamTest | test_pet_body | UC-1 main/A1/A2 | #8 | Valid and standard rejection cases passed; known validation response cases xfailed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-3 | PetAgeValidatorTeamTest; OwnerRestControllerV1TeamTest | test_pet_body | UC-1 A1/A2/E1/E2; UC-3 A1/A2/E1 | #8 | Valid and standard rejection cases passed; known validation response cases xfailed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-4 | OwnerRestControllerV1TeamTest | test_path_partitions | UC-1/UC-3 read-back | #13 | Mapped API cases passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-5 | OwnerRestControllerV1TeamTest | test_pet_body; test_transition; test_rejects_unrelated_owner_without_changes | UC-3 main/E3 | #10 | Valid workflow and applicable post-fix ownership regressions passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-6 | OwnerRestControllerV1TeamTest | test_visit_body; test_path_partitions; test_rejects_unrelated_owner_without_changes | UC-2 main/E3; UC-4 main | #9 | Valid workflow and applicable post-fix ownership regressions passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-7 | OwnerRestControllerV1TeamTest | test_visit_body | UC-2 E1; UC-4 E1 |  | Mapped API cases passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-8 | ModelTeamTest | test_transition | UC-2 A1; UC-4 main/A1/A2 |  | Mapped API cases passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-9 | OwnerSecurityTeamTest | test_roles | UC-1 E3; UC-2 E2; UC-3 E2; UC-4 E2 | #7 | Mapped API cases passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| FR-10 | OwnerRestControllerV1TeamTest | test_duplicate_create | UC-1 postcondition |  | Passed; two distinct IDs persisted for identical requests. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| BR-1 | PetAgeValidatorTeamTest | test_pet_body; test_visit_body | UC-1 A2/E1/E2; UC-3 A1/E1; UC-4 E1 | #8 | Valid and standard rejection cases passed; known validation response cases xfailed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| BR-2 | OwnerRestControllerV1TeamTest; OwnerSecurityTeamTest | test_roles; test_path_partitions; test_rejects_unrelated_owner_without_changes | UC-2 E3; UC-3 E2/E3 | #7/#9/#10 | Valid workflow and applicable post-fix ownership regressions passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| BR-3 | OwnerRestControllerV1TeamTest | test_transition; test_path_partitions; test_rejects_unrelated_owner_without_changes | UC-2 main/A1/E3; UC-4 main | #9 | Valid workflow and applicable post-fix ownership regressions passed. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
| BR-4 | OwnerRestControllerV1TeamTest (create support) | test_duplicate_create | UC-1 creation/read-back support |  | Passed; two distinct IDs persisted for identical requests. UC-3/4 live run: 10 of 10 passed. UC-5/6 evidence pending. |
