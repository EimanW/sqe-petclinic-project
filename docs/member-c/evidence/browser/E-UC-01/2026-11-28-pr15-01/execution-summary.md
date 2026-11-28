# E-UC-01 Phase 1.3 PR #15 run 1

Derived execution summary. Raw browser reports, logs, videos, screenshots and traces remain private.

- Private source directory `target/member-c-phase13-pr15-20261128-221039-run1/`. The sources and digests are listed below.
- Start `2026-11-28T22:11:47.6982082+05:00`. End `2026-11-28T22:12:21.9591457+05:00`.
- Backend `5d8f3298aa408128b6959ab48cb1a1933dd38143`. Angular `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`.
- JVM PID `4944`. Frontend PID `1316`. Previous JVM PID `none`.
- Microsoft OpenJDK 21.0.12.1, Maven Wrapper 3.3.4, Maven 3.10.0 and Spring Boot 4.2.0. Node v24.22.3, npm 11.19.1, Playwright 1.65.1 and Chromium 159.0.8154.6 build 1255.
- Angular core and CLI 22.3.0, TypeScript 6.0.3. Secured H2 on 127.0.0.1:9966 and common proxy on 127.0.0.1:4200.
- Seed `George Franklin (1), Leo (1), 0 Visits`. Proxy reads `anonymous Owner 401, admin Owner 200, vet directory 200, vet Owner 403`. Prior-run Pet IDs absent (404) or first-run status `First run on a fresh JVM`.
- One worker and zero retries. Reviewed tests, package lockfiles and runner settings unchanged.

Commands from `e2e/`, with the absolute result directory expressed relative to that directory.

```powershell
node.exe ./node_modules/@playwright/test/cli.js test tests/rbac-vet.spec.ts tests/uc1-uc2.spec.ts --list --reporter=list
node.exe ./node_modules/@playwright/test/cli.js test tests/rbac-vet.spec.ts tests/uc1-uc2.spec.ts --grep-invert "known defect #9" --reporter=list,json,html --output "../target/member-c-phase13-pr15-20261128-221039-run1/suite-test-results"
```

| Inventoried | Selected | Executed | Ordinary passes | Unexpected failures | Expected failures | Unexpected passes | Skips | Excluded | Runner seconds | Exit |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 13 | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 1 | 33.012 | 0 |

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
| `suite-report.json` | `586c12efa0d7c20f5e82f84dcb16e2093c44fe914627d0a26972147033951837` |
| `suite-report/index.html` | `09dca3eda606bbcd5ec17bed339990d6abdac126926061f0400b2755749719d1` |
| `seed.log` | `2310d0d4db43001e385fdaa18e1d76d5e74dd42d7734eb998fee29fa06b995ab` |
| `conditions.json` | `5b4d2a8e57d51be3461807b74b0da44cc39a13ddf7a993a4f446393df5a2b2ad` |
| `execution.json` | `ad5bdd1aebc79c30e8187f4d788b6588ef40fde43e81bf8598a34ff47af6a3dd` |
| `owner-post-run.json` | `5beffcf00da9c9d3a0305e07ad463ef7e0b0c8dda7683b9a5470a8b26f5fa8be` |
| `inventory.stdout.log` | `8d82938045c659f162074788b77cc85a4777148bfd34cafd2fce2806c254177f` |
