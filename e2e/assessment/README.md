# Member C local assessments

Run PowerShell from the repository root on Windows. Start the verified secured H2 backend and Angular proxy using the [environment runbook](../../docs/member-c/ENVIRONMENT.md). Run its fresh-seed verification and use only the supplied synthetic accounts. Keep work on loopback. Use the existing Node 24.22.3/npm 11.19.1 and Playwright Chromium build 1255. Set `PLAYWRIGHT_BROWSERS_PATH` to the existing cache and provide the local synthetic passwords to the assessment shell as `PETCLINIC_LOCAL_ADMIN_PASSWORD` and `PETCLINIC_LOCAL_VET_PASSWORD`. Clear those process variables after the runs.

```powershell
npm.cmd --prefix e2e ci
npm.cmd --prefix e2e/assessment ci --ignore-scripts --no-audit --no-fund
$run = (New-Item -ItemType Directory "target/member-c-assessment-$((Get-Date).ToString('yyyyMMdd-HHmmss-fff'))").FullName
$phase5 = (New-Item -ItemType Directory "$run/phase-5").FullName
$phase6 = (New-Item -ItemType Directory "$run/phase-6").FullName
```

Reuse existing verified installations when available. The isolated accessibility lockfile pins Lighthouse 13.6.0, axe 4.14.1 and Puppeteer Core 25.19.0 without changing the team Playwright lockfile. Store reports in the ignored run directories.

## Accessibility

```powershell
node.exe e2e/assessment/accessibility.mjs "$phase5/baseline-01"
Set-Content "$phase5/baseline.exit.txt" $LASTEXITCODE
```

The script sets up two synthetic Pets and two Visit rows via the authenticated scoped API, then verifies persisted IDs and prepares each screen through normal app navigation, including filtering and selecting the intended Owner. Each state saves the full axe result and original Lighthouse reports. Inspect `conditions.json` and `summary.json` for route, ready state, per-category scores and errors. Interaction snapshots support the filtered Owners list and selected Owner Information views. [Lighthouse navigation and snapshots](https://github.com/GoogleChrome/lighthouse/blob/main/docs/user-flows.md)

For the owned label demonstration, start `node.exe e2e/assessment/serve-demo.mjs` in a separate shell. Run the following command and close the demo server with Ctrl+C when it finishes.

```powershell
node.exe e2e/assessment/accessibility.mjs "$phase5/demo-01" demo
Set-Content "$phase5/demo.exit.txt" $LASTEXITCODE
```

## Roles and passive monitoring

Use the official ZAP 2.17.0 distribution with a dedicated private home. Record the installed passive scanner, network and reporter add-on versions. From its installation directory, start the following loopback-only daemon with Java 21. Use a full private path for `$zapHome`.

```powershell
java.exe -jar zap-2.17.0.jar -daemon -silent -host 127.0.0.1 -port 9088 -dir "$zapHome" -config api.disablekey=true
```

From the repository root, prepare the proxy before starting Playwright. The prepare command selects Safe mode, confines the context to the test origin and verifies scope-only passive scanning. The browser uses `<-loopback>` to include loopback traffic and an origin allowlist. The vet-only and independent API checks use separate direct contexts.

```powershell
node.exe e2e/assessment/zap-passive.mjs prepare "$phase6"
if ($LASTEXITCODE -ne 0) { throw 'ZAP preparation failed' }
$env:PETCLINIC_PASSIVE_PROXY = '1'
$env:PLAYWRIGHT_HTML_OUTPUT_DIR = "$phase6/roles-html"
$env:PLAYWRIGHT_JSON_OUTPUT_FILE = "$phase6/roles.json"
node.exe e2e/node_modules/@playwright/test/cli.js test --config e2e/assessment/security.config.ts --output "$phase6/roles-data"
Set-Content "$phase6/roles.exit.txt" $LASTEXITCODE
node.exe e2e/assessment/zap-passive.mjs collect "$phase6"
Set-Content "$phase6/zap-collect.exit.txt" $LASTEXITCODE
node.exe e2e/assessment/zap-passive.mjs shutdown "$phase6"
```

Verify the two captured 201 records against the tested Pet ID and independent readbacks. The collection command waits for the passive queue twice at zero, saves metadata, then invokes the report generator. ZAP originals can contain authentication values and development paths. Share only credential-safe review copies. [ZAP Safe mode](https://www.zaproxy.org/docs/desktop/start/features/modes/) · [Passive API](https://www.zaproxy.org/docs/desktop/addons/passive-scanner/api/) · [Daemon options](https://www.zaproxy.org/docs/desktop/cmdline/)

## Dependency audits

Run with the backend's existing Maven Wrapper and Java 21. Set `$mavenRepo` to the existing private Maven dependency cache. The public bulk feed supported the measured run and requires no API key. Keep the advisory cache separate from the reports.

```powershell
.\mvnw.cmd -B -ntp "-Dmaven.repo.local=$mavenRepo" org.owasp:dependency-check-maven:13.0.0:check "-DdataDirectory=$phase6/nvd-feed-data" "-Dodc.outputDirectory=$phase6/maven-feed-reports" '-Dformats=HTML,JSON' '-DskipTestScope=true' '-DnvdDatafeedUrl=https://nvd.nist.gov/feeds/json/cve/2.0/nvdcve-2.0-{0}.json.gz'
Set-Content "$phase6/maven-feed-audit.exit.txt" $LASTEXITCODE
Push-Location ../spring-petclinic-angular-22.3.0
try {
    cmd.exe /d /c "npm.cmd audit --json --package-lock-only --registry=https://registry.npmjs.org 1>`"$phase6\npm-audit.json`" 2>`"$phase6\npm-audit.stderr.log`""
    Set-Content "$phase6/npm-audit.exit.txt" $LASTEXITCODE
} finally { Pop-Location }
```

Record advisory sources, dates and failed updates. Read the Maven HTML/JSON report and npm JSON together with the scanner exit codes. [Maven plugin settings](https://dependency-check.github.io/DependencyCheck/dependency-check-maven/configuration.html) · [Public feed](https://dependency-check.github.io/DependencyCheck/data/mirrornvd.html) · [npm audit](https://docs.npmjs.com/cli/audit/)
