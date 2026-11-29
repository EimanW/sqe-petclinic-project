# Area 2 API tests

Run against a dedicated local PetClinic instance with the default secured H2 profile. The suite creates synthetic records under the seeded owner and verifies persisted state after requests. Run suites sequentially against the same backend. A restart resets the in-memory DB.

From the repository root:

```powershell
python -m pip install -r tests/team/api/requirements.txt
.\mvnw.cmd spring-boot:run
```

In a separate terminal:

```powershell
python tests/team/api/generate_test_data.py
python tests/team/api/generate_test_data.py --demo-spec docs/api/openapi-w1w2-modified.yml
python -m pytest tests/team/api/ -q -rxX
```

Run generation on the backend's local date to align relative date boundaries. Use --as-of YYYY-MM-DD for a deterministic generation demonstration. The demo retains the canonical files and writes the modified JSON beside them.

API coverage is the number of distinct documented path-template, method and status tuples recorded by the suite divided by the number declared in the five-operation contract. The summary identifies unobserved codes. An observed error counts as a response even if its test is an expected failure. Fixture and read-back requests also contribute observations.

The executable path partitions cover numeric IDs and use the freshly created pet ID for the valid nested partition. The post-fix regressions for #9 and #10 verify 404 and unchanged Pet and Owner records. Issue #13 remains tracked through source review and Area 1 evidence. The suite has strict expected failures for the #8 type-reference error contract and for malformed date binding.

## Verified run

Before PR #18, the live secured run recorded 116 passed, 3 skipped, and 7 expected failures. After PR #18, the updated suite recorded 121 passed, 7 expected failures, and no skips against backend e245b0a. API coverage was 93.33% (28 of 30 operation/status pairs). Both GET operations lacked an observed 400. Four expected failures covered the integrity response (#8) and three covered invalid date binding.
