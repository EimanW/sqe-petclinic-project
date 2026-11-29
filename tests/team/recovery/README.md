# Reproduce the isolated Add Pet recovery test

From the repository root use the pinned Java 21 and Maven Wrapper described in the [environment runbook](../../../docs/member-c/ENVIRONMENT.md). The test creates the synthetic Owner administrator and random password inside its dedicated H2 database. It starts and closes an embedded loopback server and requires no separately running backend or Angular. Use an empty private directory for evidence.

```powershell
$env:MAVEN_USER_HOME = Join-Path $env:TEMP 'sqe-area3-phase12-maven'
$cache = (Resolve-Path 'target/member-c-phase13/maven-repository').Path
$evidence = (New-Item -ItemType Directory (Join-Path $env:TEMP ('phase8-' + [guid]::NewGuid().ToString('N')))).FullName
$test = '-Dtest=MemberCAddPetRecoveryTest#rollsBackFailedInsertAndReplaysExactlyOnce'
.\mvnw.cmd -B -ntp "-Dmaven.repo.local=$cache" $test "-Dmemberc.recovery.evidence=$evidence/state" "-Djacoco.destFile=$evidence/jacoco.exec" test > "$evidence/maven.stdout.log" 2> "$evidence/maven.stderr.log"
$recoveryExit = $LASTEXITCODE
```

The recorded run allowed Maven Central access to fill the Surefire cache. Use `--offline` when the required plugin and provider are already cached. Preserve the class-specific Surefire reports in `target/surefire-reports`, the run's exact command and exit code, and its `state/` outputs. The initial, after-fault, restored and final snapshots must show intended counts 0, 0, 0 and 1 for a passing scenario.

The test hits the actual Owner-scoped HTTP operation, observes the deliberate in-transaction exception and verifies committed storage through JDBC. The same payload is replayed once only after the absence of a first commit and the restored dependency have been checked. Keep team CI selection separate. See the [results and source links](../../../docs/member-c/PHASE_8_RESULTS.md).
