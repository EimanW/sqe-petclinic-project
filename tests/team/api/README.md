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

The executable path partitions cover numeric IDs and use the freshly created pet ID for the valid nested partition. Malformed-ID and wrong-owner write defects (#9, #10 and #13) are tracked using source review and Area 1 evidence. The suite has strict expected failures for the #8 type-reference error contract and for malformed date binding.

## Verified run

The live secured run finished with 116 passed, 3 skipped, and 7 expected failures. API coverage was 93.33% (28 of 30 documented operation/status pairs). Both GET operations lacked an observed 400. Four expected failures covered the integrity response (#8); three covered invalid date binding. The three skipped cases concern the known visit ownership gap. Issues #9, #10 and #13 use source review and Area 1 evidence.
