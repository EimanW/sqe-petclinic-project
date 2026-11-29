# Phase 6 defensive security results

**C07 verified. C08 verified. C09 executed and verified for the reported Maven and Angular scopes.** The passive observations and three dependency advisories remain open for triage. E-SEC-01/02/03 contain measured evidence. Release remains **HOLD** under EC3 for #9 and #10.

## Local attack surface

Assessment was confined to synthetic data on the secured backend `aea2c1f990318285bf4fbf2cabd940a8580868b4` at `127.0.0.1:9966`, Angular `9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe` at `127.0.0.1:4200`, and the ZAP loopback proxy at `127.0.0.1:9088`. Chromium navigated the normal application UI. Passive collection was limited to the Angular origin. Only the successful workflow browser context used the proxy. Direct API contexts for identity and independent readback and the vet-only browser context were separate. ZAP was in Safe mode with passive processing restricted to scope. Credentials and proxy originals stay private.

| Entry point | Protected API traffic and data | Boundary and risk |
| --- | --- | --- |
| Owners / Owner Information, `/petclinic/owners[/1]` | `GET /petclinic/api/owners` and `GET /petclinic/api/owners/1`. Owner identification, contact fields, Pet identity and history. | Browser → Angular proxy → Spring role check → H2 read. FR-1/4/9, BR-2, P1/P5. |
| W1 Add Pet, `/petclinic/owners/1/pets/add` | Owner and Type reads, then `POST /petclinic/api/owners/1/pets`. Name, birth date, Type and Owner foreign key. | Angular form validation and secured API role/validation, with scoped independent Pet read after write. FR-2/3/4/9, BR-1/2, P1/P4. |
| W2 New Visit, `/petclinic/pets/16/visits/add` | Pet and Owner reads, then `POST /petclinic/api/owners/1/pets/16/visits`. Visit date, description and Pet association. | Spring role check and H2 persistence. Direct Visit and scoped Pet reads confirm the intended link. FR-6/7/8/9, BR-1/2/3, P1/P3/P5. |
| Runtime dependencies and deployment | Maven backend, SpringDoc/Swagger UI assets, Angular npm lockfile and development-server responses. | Registry and package trust, deployment headers and transport. Verify HTTPS at a deployed edge before using real data or credentials. P1/P9. |

The displayed browser and independent API responses establish the scoped authorization behavior below. The historical ownership defects #9 and #10 remain open and were carried forward from their existing evidence. The local transport was HTTP and provides no deployed HTTPS verification.

## Access decisions and controls

Playwright 1.65.1 with Chromium 159.0.8154.6 (build 1255), Node 24.22.3, and the existing fixture helpers ran `roles-03` on 29 November 2026 (Asia/Karachi). One scenario with five recorded decisions passed in 10.872 s overall, exit 0. The seeded Owner administrator also has Vet permissions. The dedicated vet account has Vet permissions and lacks the Owner role. The identity attachment records anonymous Owners 401 with a Basic challenge, vet identity GET /vets 200 and Owners 403, and admin GET /vets 200.

| Decision | Role and action | Expected and observed | Browser and independent evidence |
| --- | --- | --- | --- |
| SEC-ROLE-01 | OWNER_ADMIN selects George Franklin from Owners | Allow. Owners and Owner 1 GET 200/200. | Owner Information, George Franklin and seed Pet Leo visible. Direct Owner and scoped Pet agree. |
| SEC-ROLE-02 | OWNER_ADMIN adds a Pet under Owner 1 | Allow. Browser POST 201. | Pet 16, `C6W1-7fe69602`, rendered under Owner 1. The independent scoped read verified the exact Pet with empty history and one new Owner Pet ID. |
| SEC-ROLE-03 | OWNER_ADMIN books a Visit on the actual Pet 16 | Allow. Browser POST 201. | Visit 7, dated 2026-11-29, visible in Pet 16's history. Direct Visit and scoped Pet reads agreed on Visit 7 and Pet 16. |
| SEC-ROLE-04 | VET_ADMIN opens Owners → Search in a separate browser context | Deny. Protected Owners GET 403. | Protected owner links and internal exception details absent. The UI shows its empty-results message. |
| SEC-ROLE-05 | VET_ADMIN opens the saved New Visit URL on Pet 16 | Deny. Protected Pet GET 403. | Visible generic error includes 403. Protected Owner, Pet and Visit history absent. Owner/Pet/Visit snapshots before and after both denials matched. |

**SEC-CTRL-01 · authentication and identity.** [BasicAuthenticationConfig](../../src/main/java/org/springframework/samples/petclinic/security/BasicAuthenticationConfig.java) requires authentication, uses HTTP Basic and obtains credentials and authorities separately via JDBC with BCrypt. [H2 seed role rows](../../src/main/resources/db/h2/data.sql) show the different authority sets. Expected anonymous challenge and seeded role behavior were observed. P1. The check covers the pinned local profiles and seeded accounts.

**SEC-CTRL-02 · Owner role enforcement and narrower reads.** [Owner controller](../../src/main/java/org/springframework/samples/petclinic/rest/controller/v1/OwnerRestControllerV1.java) and [Pet controller](../../src/main/java/org/springframework/samples/petclinic/rest/controller/v1/PetRestControllerV1.java) apply the OWNER_ADMIN guard. SEC-ROLE-01 through 05 show 200/201 for valid actions and 403 for the two vet-only reads. The permitted workflow independently corroborated the intended Owner/Pet and Pet/Visit associations. P1/P3/P4. This normal-path evidence leaves historical cross-owner write findings #9 and #10 open.

**SEC-CTRL-03 · protected data and exception details.** The final 403 responses and browser states disclosed no protected fixture information or internal exception class in the checked content. The common frontend's error handler and visit-add resource display produce the generic 403 text. Owners displays its no-results message on the forbidden read, and New Visit shows the unhelpful suffix `[object Object]`. SEC-C01 tracks the clarity gap at Low severity, P5. Show a dedicated accessible access-denied message for 403 while retaining sanitized backend responses. Verified current behavior, correction pending.

## Passive ZAP results

ZAP 2.17.0 monitored the Owner browser for SEC-ROLE-01 through 03. The browser used the explicit Chromium loopback proxy override and blocked requests to other origins. Java 21.0.12.1 ran the verified release ZIP with a dedicated private ZAP home. Setup confirmed Safe mode, an exact loopback-origin context and passive scanning restricted to that context. The first-launch updater installed add-ons before the browser run. The measured run used passive rules 79, Reports 0.46.0 and Network 0.33.0. [Reproduction commands](../../e2e/assessment/README.md) include ZAP's `-silent` option for fresh launches.

The first collection exited 0, with 76 loopback history records and two consecutive queue observations at zero before report generation. Proxy message 70 shows `POST /petclinic/api/owners/1/pets` → 201. Message 76 shows `POST /petclinic/api/owners/1/pets/16/visits` → 201. Other relevant captures include initial challenge 57 (401), successful Owners and Owner reads 65/66 (200), Pet Type 68 (200), Pet 16 retrieval 73 (200) and final Owner return 79 (200). Cached or incomplete history rows without a response status are not counted as access decisions. Both writes match the addresses and persisted IDs in `roles-03`.

The scoped API export contained 26 alert records across nine alert names, with duplicates for repeated resources and related rule output. The original report groups instances. The alerts describe the proxy traffic and development server at the local revision.

| ID | Alert and risk/confidence | Observation and recommended action |
| --- | --- | --- |
| SEC-Z01 | 10105 · Authentication Credentials Captured, High/Medium; Weak Authentication Method, Medium/Medium | ZAP identified Basic authentication on the local plaintext HTTP path, including W1/W2. Treat captured credentials as private. Require TLS at the intended edge and review the production authentication scheme. P1. |
| SEC-Z02 | 10038 · CSP Header Not Set, Medium/High; 10020 · Missing Anti-clickjacking Header, Medium/Medium | The Angular development document lacked the reported protections. Set and validate appropriate CSP and anti-framing policy at the deployed frontend edge. P1/P9. |
| SEC-Z03 | 10098 · Cross-Domain Misconfiguration, Medium/Medium | W1/W2 responses showed wildcard allow-origin. The Owner controller's `@CrossOrigin` declaration supplies permissive origin defaults. Review the deployed response and restrict allowed origins to the intended frontend. Cross-origin access behavior was outside this passive check. P1/P9. |
| SEC-Z04 | 10021 · X-Content-Type-Options Header Missing, Low/Medium | The detector found missing `nosniff` on Angular development responses including the document and static resources. Set and verify the header at the deployed edge. P9. |
| SEC-Z05 | 10024 · Sensitive Information in URL, Informational/Medium; 10027 · Suspicious Comments, Informational/Medium; 10109 · Modern Web Application, Informational/Medium | The first two were raised on a development WebSocket URL parameter and shipped development scripts. Keep the parameter private and verify these development artifacts are absent from deployed traffic. The modern-app alert is inventory information. P9. |

No external application was tested. The scope supplies no active vulnerability verification or production deployment coverage.

## Dependency assessment

**Maven.** OWASP Dependency-Check Maven 13.0.0, Maven 3.10.0, wrapper 3.3.4 and Java 21.0.12.1. The root POM SHA-256 was `b87249a750f7b889dcf96986b61ea3d1b183bc7f2eff107b1c49a6f43bc0168f`. There is no Maven lockfile in this repository. The successful feed run assessed 75 report entries including direct and transitive Maven artifacts and embedded JS, with test scope skipped. The raw JSON identifies resolved versions, scopes and components. The first NVD API run exited 1 with an invalid/missing key and no data. The documented NIST public 2.0 bulk feed retry exited 0. The report timestamp was 29 November at 10:50:57 Asia/Karachi. It records NVD cache last checked at 10:47:01 and last modified at 06:00:05 that day, converted from the tool's original timestamps. RetireJS produced the reported JS matches. The plugin disabled Sonatype OSS Index for missing credentials, and an auxiliary Maven repository metadata request warned about a TLS trust error. Those are source coverage limits.

| Finding | Component and advisory | Impact, source and correction |
| --- | --- | --- |
| SEC-D01 | DOMPurify 3.4.16 within Swagger UI 5.34.0 · CVE-2026-116804 · RetireJS Critical, vendor Moderate | Variant of markup sanitization bypass in specific template/DOM settings. The dependency is present in two bundle variants. PetClinic reachability is unverified. Evaluate a targeted Swagger UI/SpringDoc update that embeds DOMPurify 3.4.17 or later and verify the resolved bundle. P9. [Vendor advisory](https://github.com/cure53/DOMPurify/security/advisories/GHSA-cg2g-xh64-v4q7) |
| SEC-D02 | Same dependency · CVE-2026-116803 · RetireJS High, vendor Low | DOM sanitization may be incomplete when specific in-place hooks alter the tree. No evidence establishes those settings in the local W1/W2 app. Apply the same targeted dependency correction and rerun the audit. P9. [Vendor advisory](https://github.com/cure53/DOMPurify/security/advisories/GHSA-mrv2-3pqr-j5jr) |
| SEC-D03 | Same dependency · CVE-2026-116802 · RetireJS Low, vendor Low | The reported issue concerns a nondefault XHTML/SVG sanitization configuration. Applicability to the local deployment is unverified. Apply the same targeted dependency correction and verify the resolved asset. P9. [Vendor advisory](https://github.com/cure53/DOMPurify/security/advisories/GHSA-c6gr-qvv4-5v3f) |

The direct SpringDoc UI starter is 3.2.0. Swagger UI 5.34.0 is transitive and embeds both vulnerable library copies. The counts are three unique advisories and six bundle matches. The backend startup log reports that the documentation UI is enabled. Limiting or disabling documentation at the intended deployment edge pending remediation reduces exposure if the UI is unnecessary. This is a component-level dependency finding, with no exploit execution or application-specific reachability confirmation.

**Angular npm.** npm 11.19.1 used the pinned Angular 22.3.0 checkout and official registry, with the complete lockfile and development dependencies included. Manifest SHA-256 `40a5ec2194000ed04134e807d21d6172084a2fe7f410a6a0bff1e9b693ec6148`. Lockfile SHA-256 `7054f086f5fc4cda617ec9db6392e9194815d7e358a91ae07bad3e0cf43f9b17`. The 29 November 2026 request exited 0 and reported zero advisories across 569 dependencies (21 production, 548 development in npm's totals). The JSON gives a run-time query result. The service response provides no per-feed snapshot date. The success is bounded to the submitted lockfile and registry data. No automated dependency modifications were applied.

## Evidence and acceptance

Private originals use `target/member-c-phase56-20261129/phase-6`. In `roles-03.json` and `roles-03-html`, inspect the five labelled steps, role corroboration, W1 response and storage, W2 storage and the matching denial-state snapshots. The `roles-01` and `roles-02` failures are retained. ZAP `zap-original.{html,json}`, sanitized exports and `zap-passive-queue.json` distinguish original and review evidence. Dependency originals are `maven-feed-reports/dependency-check-report.{html,json}`, failed API log and exit code, and `npm-audit.json` with stderr and exit file. See the [private manifest](EVIDENCE_REGISTER.md#phase-5-and-phase-6-private-preservation) and [execution journal](PHASE_5_6_EXECUTION_JOURNAL.md).
