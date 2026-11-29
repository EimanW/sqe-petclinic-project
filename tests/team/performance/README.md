# Reproduce the Member C Book Visit assessment

Run from the repository root on Windows with Java 21, the repository Maven wrapper, a populated Maven cache, Python 3 and psutil (executed with Python 3.14.0 and psutil 7.2.2). Use the intended backend revision and a dedicated PowerShell session. Confirm the existing local backend and Angular are stopped. The runner starts and stops its own backend for each execution and refuses occupied ports.

Install the Windows amd64 build of [Grafana k6 OSS 2.2.0](https://github.com/grafana/k6/releases/tag/v2.2.0) if needed. Verify the official release asset against its published checksum and verify the installed executable:

```powershell
k6 version
Get-AuthenticodeSignature (Get-Command k6.exe).Source
Get-FileHash (Get-Command k6.exe).Source -Algorithm SHA256
python -c 'import psutil; print(psutil.__version__)'
```

In the assessment environment the verified offline Maven caches were `%TEMP%/sqe-area3-phase12-maven` and `target/member-c-phase13/maven-repository`. See the [environment runbook](../../../docs/member-c/ENVIRONMENT.md) for Maven bootstrap. Enter the seeded local passwords into the credential prompts and provide an existing private output directory outside version control:

```powershell
$admin = Get-Credential -UserName admin -Message 'Synthetic Owner admin'
$vet = Get-Credential -UserName vet -Message 'Synthetic vet'
$env:PETCLINIC_LOCAL_ADMIN_PASSWORD = $admin.GetNetworkCredential().Password
$env:PETCLINIC_LOCAL_VET_PASSWORD = $vet.GetNetworkCredential().Password
$env:MAVEN_USER_HOME = Join-Path $env:TEMP 'sqe-area3-phase12-maven'
$evidence = (New-Item -ItemType Directory (Join-Path $env:TEMP ('phase7-' + [guid]::NewGuid().ToString('N')))).FullName
$protocol = Join-Path $evidence 'pre-run-protocol.md'
Copy-Item tests/team/performance/PROTOCOL.md $protocol
Get-FileHash -Algorithm SHA256 $protocol
$revision = git rev-parse HEAD
$runnerArgs = @('--evidence-root', $evidence, '--maven-repository', 'target/member-c-phase13/maven-repository', '--revision', $revision, '--protocol', $protocol)
python -B tests/team/performance/run_book_visit.py @runnerArgs --smoke
if ($LASTEXITCODE -ne 0) { throw 'Smoke failed. See its private evidence.' }
python -B tests/team/performance/run_book_visit.py @runnerArgs
$measuredRunnerExit = $LASTEXITCODE
Remove-Item Env:PETCLINIC_LOCAL_ADMIN_PASSWORD,Env:PETCLINIC_LOCAL_VET_PASSWORD
```

Record the date, hash, tool versions and revision before execution. Check individual `verification.json` files and k6 exit codes, even when the orchestration exits successfully. Use `--run 1` through `--run 4` for an isolated repeat in a new directory when justified. Consult the [frozen protocol](PROTOCOL.md) for the thresholds, reset/warm-up sequence, metric denominators and scope. The smoke is one iteration and has its own evidence directory.

To inspect saved results without generating traffic, run `python -B tests/team/performance/verify_run.py <private-run-directory>`. The tool recalculates metrics from k6's raw points and compares successful Visit IDs with independent API readbacks. Its output includes discrepancies and threshold verdicts. Compare seed and starting-state SHA-256 values across the four `conditions.json` files. If history with the same date is serialized in different orders, compare complete starting snapshots after sorting entity lists by ID, retaining the original bytes.
