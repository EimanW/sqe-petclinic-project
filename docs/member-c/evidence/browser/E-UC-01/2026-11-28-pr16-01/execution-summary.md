# E-UC-01 Phase 1.3 PR #16 regression

Derived execution summary. Raw reports, traces, videos and network bodies remain private.

- Source `target/member-c-phase13-pr16-20261128-223732/`. Start `2026-11-28T22:38:41.8752523+05:00`. End `2026-11-28T22:39:17.1305797+05:00`.
- Backend `36ad46317225db739b085d6af8e7e4d98140327a`. Angular `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`. Backend JVM `16768`. Frontend process `26336`.
- Secured H2 on 127.0.0.1:9966 and common Angular proxy on 127.0.0.1:4200.
- Fresh seed `George Franklin (1), Leo (1), 0 Visits`. Proxy security `anonymous Owner 401, admin Owner 200, vet directory 200, vet Owner 403`. Direct auth and seed checks are in `seed.log`.
- Angular 22.3.0, TypeScript 6.0.3, Node v24.22.3, npm 11.19.1, Version 1.65.1, Chromium 159.0.8154.6 build 1255.
- Microsoft OpenJDK 21.0.12.1, Maven Wrapper 3.3.4, Maven 3.10.0, and Spring Boot 4.2.0. One worker, zero retries, and unchanged tests and lockfiles.

Commands from `e2e/`. The output directory is expressed relative to that directory.

```powershell
node.exe ./node_modules/@playwright/test/cli.js test tests/rbac-vet.spec.ts tests/uc1-uc2.spec.ts --list --reporter=list
node.exe ./node_modules/@playwright/test/cli.js test tests/rbac-vet.spec.ts tests/uc1-uc2.spec.ts --grep-invert "known defect #9" --reporter=list,json,html --output "../target/member-c-phase13-pr16-20261128-223732/suite-test-results"
```

| Inventoried | Selected | Executed | Ordinary passes | Expected failures | Unexpected failures | Unexpected passes | Skips | Excluded | Runner seconds | Exit |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 13 | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 1 | 33.712 | 0 |

UC-2 E3 (known defect #9) was excluded. PR #16's committed teammate summary separately reports 13 runner passes in 15.4 s, including one expected failure. It contains no assertion-level outcomes for UC-2 E3.

| Case | Observed runner result |
| --- | --- |
| vet gets 403 (not 500) when the UI loads owners | ordinary pass |
| UC-1 main: owner admin adds a pet to an owner | ordinary pass |
| UC-1 A1: rejected birth date is corrected, then the pet is saved | ordinary pass |
| UC-1 A2: boundary values accepted (born today, 30-char name, cat) | ordinary pass |
| UC-1 E1: future birth date is rejected and no pet is created | ordinary pass |
| UC-1 E2: birth date older than 50 years is rejected and no pet is created | ordinary pass |
| UC-1 E3: VET_ADMIN cannot add a pet (403, no leak, nothing stored) | ordinary pass |
| UC-2 main: owner admin books a visit for the pet created in UC-1 | ordinary pass |
| UC-2 A1: a second visit is booked for the same pet | ordinary pass |
| UC-2 A2: a visit is booked for a future date | ordinary pass |
| UC-2 E1: visit without description cannot be submitted, nothing stored | ordinary pass |
| UC-2 E2: VET_ADMIN cannot book a visit (403, nothing stored) | ordinary pass |

## Trace verification

- **UC-1 E3**. Rejection banner visible (passed), Banner omits exception class (passed), Direct API expects 403 (passed), George Franklin absent from Owner field (passed), API response omits exception class (passed), Independent readback finds no new Pet (passed). Retained network trace recorded 1 denied GET(s) (403), direct POST status(es) 401, 403, and 1 successful Owner read(s).
- **UC-2 E2**. Rejection banner visible (passed), Banner omits exception class (passed), Direct API expects 403 (passed), New Visit heading visible (passed), Protected Pet absent from page (passed), Independent Visit count unchanged (passed). Retained network trace recorded 1 denied GET(s) (403), direct POST status(es) 401, 403, and 2 successful Owner read(s).

| Retained private source | SHA-256 |
| --- | --- |
| `inventory.stdout.log` | `f2d7c34674005eb035b987a88762aef25d2b131ff1099a448b28905d75e15058` |
| `execution.json` | `1cbfba1434f4e8325a3944d6210a01ac75c9694a44c977f7eaf2d58dc45fc723` |
| `conditions.json` | `9b88d7a3bb94ac1f32a55f48f5a7fb89eb509287beda5f6cb2dc7c71cb34a4ee` |
| `seed.log` | `1dd783e300b15155c3cb82979547325d784c852905e1a3e58cd9bdf44c9edca2` |
| `suite-report.json` | `361346db375b36e7f81d0e64cfe2ede16ecf286e4824f0798c182cd9e71a8ef1` |
| `suite-report/index.html` | `5b356346e13fd4991dd848635902c34e8818dac4b64ec788bb8a89d47ec73ac2` |
| `owner-post-run.json` | `81335b0157c67774e12c961e0fad603cfe4d4970fd1ce1b3ca6816938b1e84bf` |
| `suite-test-results/uc1-uc2-UC-1-Add-pet-W1-an-fcf1d-403-no-leak-nothing-stored--chromium/trace.zip` | `ff11cb35b9c985721d25b5b4b0f62be9b29be7387f008200db8124250d133510` |
| `suite-test-results/uc1-uc2-UC-1-Add-pet-W1-an-a7314-a-visit-403-nothing-stored--chromium/trace.zip` | `1f05ec1ce36a0050e7659602cefd9ec69b1bd8ad9ea90e6d218b9a9096e2275a` |
