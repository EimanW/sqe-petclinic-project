# E-UC-01 Phase 1.3 PR #15 run 2

Derived execution summary. Raw browser reports, logs, videos, screenshots and traces remain private.

- Private source directory `target/member-c-phase13-pr15-20261128-221039-run2/`. The sources and digests are listed below.
- Start `2026-11-28T22:13:49.5643408+05:00`. End `2026-11-28T22:14:21.9002225+05:00`.
- Backend `5d8f3298aa408128b6959ab48cb1a1933dd38143`. Angular `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`.
- JVM PID `18544`. Frontend PID `1316`. Previous JVM PID `4944`.
- Microsoft OpenJDK 21.0.12.1, Maven Wrapper 3.3.4, Maven 3.10.0 and Spring Boot 4.2.0. Node v24.22.3, npm 11.19.1, Playwright 1.65.1 and Chromium 159.0.8154.6 build 1255.
- Angular core and CLI 22.3.0, TypeScript 6.0.3. Secured H2 on 127.0.0.1:9966 and common proxy on 127.0.0.1:4200.
- Seed `George Franklin (1), Leo (1), 0 Visits`. Proxy reads `anonymous Owner 401, admin Owner 200, vet directory 200, vet Owner 403`. Prior-run Pet IDs absent (404) or first-run status `16, 15, 14`.
- One worker and zero retries. Reviewed tests, package lockfiles and runner settings unchanged.

Commands from `e2e/`, with the absolute result directory expressed relative to that directory.

```powershell
node.exe ./node_modules/@playwright/test/cli.js test tests/rbac-vet.spec.ts tests/uc1-uc2.spec.ts --list --reporter=list
node.exe ./node_modules/@playwright/test/cli.js test tests/rbac-vet.spec.ts tests/uc1-uc2.spec.ts --grep-invert "known defect #9" --reporter=list,json,html --output "../target/member-c-phase13-pr15-20261128-221039-run2/suite-test-results"
```

| Inventoried | Selected | Executed | Ordinary passes | Unexpected failures | Expected failures | Unexpected passes | Skips | Excluded | Runner seconds | Exit |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 13 | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 1 | 30.824 | 0 |

UC-2 E3 (open defect #9) was excluded. The runner totals cover the selected cases.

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

| Retained private source | SHA-256 |
| --- | --- |
| `suite-report.json` | `a3c75b71d8e668ee66d44203e46edbec776da950d4e9d4a79b84e63f419a8d0d` |
| `suite-report/index.html` | `5d165e4256252f4aa8308cfaf4ae328ada9096eddb49532ea0fbbc2aeddddb7d` |
| `seed.log` | `9b0c97106fec3e637834aa66c29b71f8ab17d438e9250f31ea6068e28ca0ad3d` |
| `conditions.json` | `63dfee009a735022fc71ba76b1fb5bb3a11beb76f358528e121c713f99616fae` |
| `execution.json` | `c08fe8dc99a823bf65a41d65f1554f7f0fb76e1e7e12efca4ffd3d1faf34a63d` |
| `owner-post-run.json` | `28fc6abf7908aa90b9c6c0ed58a52c815f8ae1e5d5692a7bd6be647553f081e4` |
| `inventory.stdout.log` | `8d82938045c659f162074788b77cc85a4777148bfd34cafd2fce2806c254177f` |
