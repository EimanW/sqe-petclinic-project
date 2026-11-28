# Phase 4 automated usability execution

On 29 November 2026 (Asia/Karachi), both Playwright tasks passed in **11.546 s** (13.272 s process wall time, exit 0). Discovery listed two scoped tests and 35 combined, including the two usability tasks. Both were ordinary passes. The scoped run had zero unexpected failures, expected failures, unexpected passes, skips, flaky results or exclusions. Zero participants performed the assessed tasks. [Task source](../../e2e/tests/area3-usability.spec.ts) · [Evidence E-USAB-01](EVIDENCE_REGISTER.md).

| Task | Measured checks and outcome | Seconds |
| --- | --- | ---: |
| USAB-W1: correct the rejected birth date and confirm Add Pet | Selected George Franklin and waited for Add Pet readiness. With cat/name valid and birth date 30 November 2026, the screen showed `Birth date cannot be in the future`. Save Pet stayed disabled after Enter, the form remained open, no write request occurred and direct state was unchanged. After correction to 30 October 2026, feedback cleared, Save Pet enabled and POST returned 201. Owner Information showed `C4W1-b29edfdc`. Direct Owner 1 and scoped Pet 20 agreed on name, date, type and the single added Pet ID. | 4.657 |
| USAB-W2: book a Visit using real keyboard focus and submission | The task created and independently verified its own W1 Pet 21, `C4W2-31620ba8`, under Owner 1 with no Visits. From Specialties, Tab reached Date, Open calendar, Description, Back and Add Visit in that order. Playwright typed the date and description, then activated Add Visit with Enter. POST returned 201 and Owner Information showed the dated row `C4 keyboard 31620ba8` in the correct card. The direct scoped Pet and Owner DTO held exactly Visit 10 dated 29 November 2026, with Pet ID 21. | 5.384 |

The W1 message identifies the birth-date field and the invalid direction. The successful correction demonstrated recovery within the same form. The test overlaps with Member A's date validation coverage and contributes a usability outcome without adding a distinct functional requirement. W2 used one initial focus placement on the preceding Specialties navigation link, then only keyboard interaction through the assessed form. The datepicker toggle was an additional real tab stop. No blocking usability finding occurred in these two defined tasks.

## Conditions and evidence

Phase 4 reused backend `c895f22e69b25a8a0bfd209fd1f7dcaae0481028` (JVM 19192) and Angular `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe` (Node 20564) with the [Phase 3 toolchain](PHASE_3_RESULTS.md#conditions-commands-and-retained-attempts). The seed check saw ten Owners, Leo unchanged and six Phase 3 fixture Pets under Owner 1. The first preflight rejected a difference in the order of two Pet entries between direct and proxied responses. It executed zero tasks. Sorting Pets and Visits by stored ID confirmed equal fields and retained the scope for the measured execution. Each task used its own synthetic Pet. No fresh JVM was needed between the two tasks.

From `e2e`, with the runbook's local credential, browser cache and private output variables:

```powershell
node.exe ./node_modules/@playwright/test/cli.js test tests/area3-usability.spec.ts --project=chromium --list --reporter=list
node.exe ./node_modules/@playwright/test/cli.js test tests/area3-usability.spec.ts --project=chromium --reporter=list,json,html --output "$run/phase-4-measured/test-results"
```

The original HTML, JSON, trace, video and attachment set stays private in `target/member-c-phase34-20261129-033131-148/phase-4-measured/`. The JSON includes `future-date-feedback`, `keyboard-focus-sequence`, response IDs, before/after state and the W1 no-write attachment. The private `phase-4-final/setup-error.log` is the earlier preflight failure. Both tasks met C03/C04. E-USAB-01 is complete for automated execution. Manual capture and report insertion remain pending. [Deferred figures](SCREENSHOT_REGISTER.md#phase-3-and-phase-4-deferred-figures).
