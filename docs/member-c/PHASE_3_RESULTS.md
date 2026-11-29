# Phase 3 browser execution

On 29 November 2026 (Asia/Karachi), all ten implemented UC-5 and UC-6 Chromium cases met their browser and independent-state oracles. The final run took **46.481 s** in Playwright (47.447 s process wall time, exit 0). Ten ordinary passes, zero unexpected failures, expected failures, unexpected passes, skips, flaky cases or exclusions in the scoped selection. Scoped discovery listed ten. Team discovery listed 33, comprising 32 executable use-case flows and one role smoke. The other 23 cases were outside this execution selection. [Source](../../e2e/tests/uc5-uc6.spec.ts) · [Approved specifications](UC5_UC6_SPECIFICATIONS.md).

## Per-case evidence

All cases passed and independently re-read the before/after state. The browser write attachment was empty for each assessed read or draft sequence. UC-6 main's actual W1 write and fixture Visit precede its read-only assessment.

| Flow and exact Playwright title | Visible outcome | Independent postcondition | Seconds |
| --- | --- | --- | ---: |
| UC-5 main: find the Owner by surname prefix and verify the Pet | Frank returned George, whose Leo card matched name, date and type. Add Pet carried George in the read-only Owner field. | Owner 1 and scoped Pet 1 matched the seed and were unchanged. | 4.001 |
| UC-5 A1: distinguish two Owners with the same surname | The Dav result contained Betty and Harold with distinct links. Harold showed Iggy and neither Betty nor Basil. | Owners 2 and 4 and their respective Pets 2 and 5 retained their distinct associations. | 3.293 |
| UC-5 A2: clear the Owner filter and verify a different household | Clearing Frank restored ten Owners. Jean showed Samantha and Max. | The ten Owner IDs, Owner 6 and scoped Pets 7 and 8, including Visit history, were unchanged. | 5.243 |
| UC-5 E1: show no matches without retaining the prior result | The ZzNoOwner search returned 404 and displayed the exact no-match message. The previous result and table disappeared. | The prefix still returned 404, and the Owner IDs and George/Leo records were unchanged. | 3.091 |
| UC-5 E2: reject a stale Owner bookmark and return to Owners | The stale detail showed a visible 404 without an exception class, an empty name, and no Pet card. Back restored the list. | Owner 999999 still returned 404. The Owner IDs and George/Leo records were unchanged. | 3.055 |
| UC-6 main: verify W1 Pet identity and prior Visit in a fresh context | Add Pet returned 201. A fresh context showed that same Pet, date, type, Owner and prior Visit, with blank draft fields. | W1 added Pet 14 under Owner 1. The fixture Visit was linked to Pet 14. The assessed form review preserved both records. | 6.356 |
| UC-6 A1: distinguish same-named Pets by identity and Visit history | Dog and cat cards opened their respective Pet IDs and displayed only the corresponding dated Visit. | Both Pet and Visit pairs had distinct IDs and correct associations before, between and after selection. | 6.095 |
| UC-6 A2: abandon an unsubmitted Visit draft on a Pet with no history | A valid draft enabled Add Visit. Back and reopen cleared both fields and showed no history. | The target Pet still had no Visits and the Owner snapshot matched. | 3.655 |
| UC-6 E1: show a missing Pet on a stale New Visit bookmark | The screen showed a visible 404 without an exception class, blank identity cells and no history. The control Pet and its history appeared on return. | Both global and scoped requests for Pet 999999 still returned 404. The control Pet and Visit remained unchanged. | 4.979 |
| UC-6 E2: reject a missing Visit date and preserve existing history | Clearing the enabled draft date showed `Date is required` and disabled submission. The original Visit remained visible on New Visit and after Back. | Owner, scoped Pet and original Visit matched the snapshot. No draft was stored. | 4.239 |

## Conditions, commands and retained attempts

Backend `c895f22e69b25a8a0bfd209fd1f7dcaae0481028` on Microsoft OpenJDK 21.0.12.1, Maven Wrapper 3.3.4/Maven 3.10.0 and Spring Boot 4.2.0. Secured `h2,spring-data-jpa` on `127.0.0.1:9966`. Angular `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe`, core/CLI 22.3.0, TypeScript 6.0.3 and same-origin proxy on `localhost:4200`. Node 24.22.3/npm 11.19.1, Playwright 1.65.1, Chromium 159.0.8154.6 build 1255. The final JVM (19192) started from ten Owners, George Franklin with only Leo and no Visits. Direct and proxied Owner 1 agreed. Angular PID 20564 was reused. Source digests, conditions and commands accompany the raw report.

From `e2e`, with the runbook's local credential, browser cache and private report environment variables:

```powershell
node.exe ./node_modules/@playwright/test/cli.js test tests/uc5-uc6.spec.ts --project=chromium --list --reporter=list
node.exe ./node_modules/@playwright/test/cli.js test --project=chromium --list --reporter=list
node.exe ./node_modules/@playwright/test/cli.js test tests/uc5-uc6.spec.ts --project=chromium --reporter=list,json,html --output "$run/phase-3-final/test-results"
```

The initial attempt stopped before a completed result when PowerShell treated Node's color warning as terminating stderr. The first measured run then finished 6 passed and 4 failed in 77.231 s (exit 1). UC-6 main/A1/E1/E2 all hit the same test locator error. The inner selector repeated the outer Visit list within a row. The corrected selector still requires the exact description and date in the same row. The final run on a fresh H2 JVM passed all ten. No application change was needed. [Journal and raw run locations](PHASE_3_4_EXECUTION_JOURNAL.md).

## Acceptance and team limits

E-UC-03 is complete for the ten C flows. E-UC-04 reconciles team discovery and the original reported run evidence, with final compliance still open. A's UC-2 E3 browser assertions may be unreached. B's UC-3 E2 and UC-4 E2 are API-only, UC-3 E3 is source-based, and the 26.0 s and 28.1 s reports keep their original attribution. There was no A/B regression run because the shared application and their test entry points were unchanged. Complete team CI coverage and storage durability interpretation remain open. The Pet duplicate finding and #9/#10 remain open and EC3 stays **HOLD**. [Team evidence](PHASE_2_TEST_BASIS.md) · [Exit criteria](../test-management/TEST_PLAN.md#canonical-exit-criteria).
