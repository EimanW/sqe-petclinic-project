# Phase 5 accessibility results

**C05 verified. C06 verified in the owned HTML demonstration.** E-A11Y-01/02/03 contain measured evidence. The MIS findings remain open. Independent supplied-artifact review passed and student personal review is confirmed; manual figures A3-F08 through A3-F10 remain pending.

## Measured screens

Run `baseline-01` completed with exit 0 on 29 November 2026 (Asia/Karachi). The backend was `aea2c1f990318285bf4fbf2cabd940a8580868b4` with secured H2 and Angular `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe` on `http://127.0.0.1:4200`. Tools were Lighthouse 13.6.0 (internal axe 4.14.0), Puppeteer Core 25.19.0, @axe-core/playwright and standalone axe-core 4.14.1, Playwright 1.65.1, Node 24.22.3 and Chromium 159.0.8154.6 (build 1255). The desktop viewport was 1350 × 940 at scale factor 1. Lighthouse used provided throttling, with no imposed network or CPU throttling. Chromium supplied the seeded Owner administrator's HTTP Basic credentials. The browser required successful protected reads, the intended final URL and the rendered records. Backend fixture setup used the scoped W1 API and direct scoped readback on the local database.

Scores are Accessibility / Best Practices / SEO, scaled to 100. The axe columns are full result counts by rule, in the order violations / passes / incomplete / inapplicable. The exact URL is the common origin plus the shown path.

| Screen and execution ID | Use cases | Route and verified state | Lighthouse navigation | Lighthouse snapshot | Full axe |
| --- | --- | --- | --- | --- | --- |
| Add Pet · `add-pet` | UC-1 | `/petclinic/owners/1/pets/add`. George Franklin and six loaded Types. | 100 / 100 / 91 | — | 1 / 34 / 1 / 55 |
| New Visit · `new-visit-empty` | UC-2 | `/petclinic/pets/14/visits/add`. Pet 14 under George Franklin, no previous Visits and an empty form. | 96 / 100 / 91 | — | 2 / 37 / 0 / 52 |
| Edit Pet · `edit-pet` | UC-3 | `/petclinic/pets/14/edit`. Pet 14, birth date 2020-01-02, cat and George Franklin. | 94 / 100 / 91 | — | 2 / 34 / 1 / 55 |
| Owner Information · `owner-detail` | UC-4, UC-5 | `/petclinic/owners/1`. Selected George from the filtered list. Pet 15 and Visits 5/6, with Edit Pet and Add Visit actions. | 96 / 100 / 91 | 95 / 100 / 80 | 2 / 33 / 1 / 56 |
| Owners search · `owners-filtered` | UC-5 | `/petclinic/owners`. Submitted `Frank` and found only George Franklin, whose link targets Owner 1. | 96 / 100 / 91 | 96 / 100 / 80 | 2 / 36 / 0 / 53 |
| New Visit · `new-visit-history` | UC-4, UC-6 | `/petclinic/pets/15/visits/add`. Pet 15 under George Franklin, Visits 5/6 and a blank draft. | 100 / 100 / 91 | — | 1 / 37 / 0 / 52 |

The two New Visit states have different persisted history. Owner Information and the populated New Visit screen each cover two use cases. For the two interactive screens, the Lighthouse callback performed the app interaction and asserted the final state before the capture finished. The separate snapshots captured those same ready DOM states. The Owner Information navigation began at Owners and ended at Owner 1, so Lighthouse's initial document route remains Owners. Snapshot and navigation scores use different applicable audit sets. Every retained navigation and snapshot reports the intended final route and zero Lighthouse run warnings. The development-server deployment is the assessment scope.

## Deduplicated findings

Raw evidence under `baseline-01` uses `<screen>.axe.json`, `<screen>.lighthouse-navigation.{html,json}` and, where applicable, `<screen>.lighthouse-snapshot.{html,json}`. The suffixes and screen IDs below locate the original rule, nodes, snippets, help links and failure summaries.

| ID | Scope and evidence | Observed behavior and user impact | Severity, cause and proposed correction | Verification |
| --- | --- | --- | --- | --- |
| A11Y-C01 | UC-3, `edit-pet`, axe and Lighthouse `label`, WCAG 1.3.1/4.1.2 | The visible read-only Type field `#type1` lacks an accessible name. A screen reader can encounter the value without its field purpose. | Critical (axe), P6. The Edit Pet template points the visible Type label at `typeId`, the alternate editable select. Associate the label with the rendered control in each branch. | Baseline reproduced in both tools. Matched owned demonstration verified below. MIS open. |
| A11Y-C02 | UC-2/4/5, `new-visit-empty` and `owner-detail`, axe and Lighthouse `color-contrast`, WCAG 1.4.3 | Standard-size “No visits yet.” text measures 4.15:1 against the relevant 4.5:1 minimum. Low-vision users may miss the empty-history message. | Serious (axe), P6/P7. The visit-list template uses `p.text-secondary` (#6c757d) on the rendered #f1f1f1 background. Use a darker foreground and recheck with the actual background. | Confirmed on one New Visit node and two Owner Information nodes. Shared template defect remains open. |
| A11Y-C03 | UC-5, `owners-filtered`, axe and Lighthouse `color-contrast`, WCAG 1.4.3 | The George Franklin result link measures 3.98:1 against the applicable 4.5:1 minimum. Low-vision users can have difficulty identifying the link they need to select. | Serious (axe), P5/P6. The owner-list anchor inherits the rendered #0d6efd link color on a #f1f1f1 striped row. Use an accessible link color and verify hover, focus and row states. | Confirmed on the filtered result. Open. |
| A11Y-C04 | UC-1 through UC-6, all six states, axe `page-has-heading-one` | The workflow views have no level-one heading. Heading navigation offers less useful page orientation. | Moderate (axe best practice), P6. The workflow templates start with level-two headings. Promote the view's main heading to level one and retain its visual style. | One shared heading issue across six screens. Open. |
| SEO-C01 | All six screens, Lighthouse `meta-description` | The app document has no meta description. A search result could lack an author-provided summary where indexing is intended. | Low, SEO observation. The frontend's app shell lacks the tag. Confirm the indexing policy before adding descriptions to pages intended to be indexed. | Failed the corresponding audit across navigation and snapshot reports. Best Practices had no scored failure. |

Manual follow-up is required for the incomplete contrast checks on Add Pet `#typeId`, Edit Pet `#typeId` and Owner Information `.mt-5`. Review keyboard and screen-reader experience, zoom/reflow and meaningful reading order within the intended scope. Automated coverage alone cannot establish WCAG conformance.

Source corroboration is in the pinned frontend's [Edit Pet template](https://github.com/spring-petclinic/spring-petclinic-angular/blob/9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe/src/app/pets/pet-edit/pet-edit.component.html), [Visit History template](https://github.com/spring-petclinic/spring-petclinic-angular/blob/9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe/src/app/visits/visit-list/visit-list.component.html) and [Owners template](https://github.com/spring-petclinic/spring-petclinic-angular/blob/9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe/src/app/owners/owner-list/owner-list.component.html).

## Matched improvement

Both tools identified A11Y-C01 on the same visible read-only control. The official brief permits an owned page, so the correction was demonstrated without requiring changes to the shared Angular frontend. The [before source](../../e2e/assessment/demo/before.html) and [after source](../../e2e/assessment/demo/after.html) differ only in the leading label's `for` value, `typeId` to `type1`. Both retain the visible text “Type,” the read-only input and the value “cat.” The assessment used the same Chromium, Lighthouse settings, axe, rendering dimensions and loopback server for both variants.

| State in `demo-01` | Lighthouse A / BP / SEO | Lighthouse `label` | Axe violations / passes / incomplete / inapplicable | Affected axe nodes |
| --- | --- | --- | --- | --- |
| Before · `demo-before` | 86 / 100 / 100 | Fail | 1 / 17 / 0 / 72 | One critical `label` finding at `#type1` |
| After · `demo-after` | 100 / 100 / 100 | Pass | 0 / 19 / 0 / 71 | Zero |

The association passed the DOM readiness check and both rule checks after the change. The matched run completed with exit 0, with no remaining automated violation or scored regression in the demo scope. A11Y-C01 through A11Y-C04 remain open in PetClinic pending a separately authorized shared change.

## Reopen and reproduce

Originals are under private `target/member-c-phase56-20261129/phase-5/{baseline-01,demo-01}/` and the corresponding external [checkpoint backup](EVIDENCE_REGISTER.md#phase-5-and-phase-6-private-preservation). Each contains `conditions.json`, `summary.json`, standalone Lighthouse HTML/JSON, flow HTML/JSON and complete original axe JSON. See [assessment commands](../../e2e/assessment/README.md), [manual figure instructions](SCREENSHOT_REGISTER.md#phase-5-and-phase-6-deferred-figures) and the [execution journal](PHASE_5_6_EXECUTION_JOURNAL.md).
