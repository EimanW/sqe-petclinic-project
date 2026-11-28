[CmdletBinding()]
param(
    [string]$ProjectRoot,
    [ValidateSet('Common', 'Historical')]
    [string]$Profile = 'Common',
    [switch]$VerifyOnly
)

$ErrorActionPreference = 'Stop'
$origin = 'https://github.com/spring-petclinic/spring-petclinic-angular.git'
$revision = '9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe'
$angularVersion = '22.3.0'
$manifestHash = '40A5EC2194000ED04134E807D21D6172084A2FE7F410A6A0BFF1E9B693EC6148'
$lockHash = '7054F086F5FC4CDA617EC9DB6392E9194815D7E358A91AE07BAD3E0CF43F9B17'
if ($Profile -eq 'Historical') {
    $revision = 'f497b8fd61ec9cb896aa09447263b8872fb233be'
    $angularVersion = '22.1.0'
    $manifestHash = 'D5B905B530F96253B88EFCEE2E2BACA9AD8646DFA5F9E1DE75592808C7A35CFB'
    $lockHash = '37D3D1196E6D9F9C3FC754DFDF69F7C52E610ECEB9C6B80FEB17407441FA6C92'
}
$expectedNode = 'v24.22.3'
$expectedNpm = '11.19.1'
$checkoutEol = if ($Profile -eq 'Historical') { 'true' } else { 'false' }

function Invoke-CheckedGit {
    & git.exe @args
    if ($LASTEXITCODE -ne 0) {
        throw "Git failed (exit $LASTEXITCODE): git $($args -join ' ')"
    }
}

function Assert-CleanCheckout {
    if (Invoke-CheckedGit -C $frontend status --porcelain=v1 --untracked-files=all --ignore-submodules=none) {
        throw "Angular checkout has local changes: $frontend"
    }
}

function Assert-PinnedPackages {
    if ((Get-FileHash -Algorithm SHA256 -LiteralPath $manifest).Hash -cne $manifestHash -or
        (Get-FileHash -Algorithm SHA256 -LiteralPath $lockfile).Hash -cne $lockHash) {
        throw 'Angular manifest or lockfile bytes differ from the pinned upstream files.'
    }
}

function Assert-InstalledPackages {
    foreach ($entry in @{ '@angular/core' = $angularVersion; '@angular/cli' = $angularVersion; 'typescript' = '6.0.3' }.GetEnumerator()) {
        $file = Join-Path $modules "$($entry.Key)/package.json"
        $metadata = Get-Content -LiteralPath $file -Raw | ConvertFrom-Json
        if ($metadata.version -cne $entry.Value) { throw "Unexpected installed $($entry.Key) version." }
        Write-Output "$($entry.Key) $($metadata.version)"
    }
}

try {
    if (-not $ProjectRoot) {
        $ProjectRoot = Join-Path $PSScriptRoot '../..'
    }
    $root = (Resolve-Path -LiteralPath $ProjectRoot).ProviderPath
    if (-not (Test-Path -LiteralPath (Join-Path $root 'src/main/resources/openapi.yml') -PathType Leaf) -or
        (Invoke-CheckedGit -C $root rev-parse --show-toplevel).Replace('/', '\') -ne $root) {
        throw "Expected the PetClinic team worktree root: $root"
    }
    $frontendName = if ($Profile -eq 'Historical') { 'spring-petclinic-angular' } else { 'spring-petclinic-angular-22.3.0' }
    $frontend = Join-Path (Split-Path -Parent $root) $frontendName
    $exists = Test-Path -LiteralPath $frontend
    if ($exists) {
        $destination = Get-Item -LiteralPath $frontend -Force
        if (-not $destination.PSIsContainer -or ($destination.Attributes -band [IO.FileAttributes]::ReparsePoint) -or
            -not (Test-Path -LiteralPath (Join-Path $frontend '.git') -PathType Container) -or
            (Invoke-CheckedGit -C $frontend rev-parse --show-toplevel).Replace('/', '\') -ne $frontend) {
            throw "Expected a separate Git checkout at $frontend"
        }
        if ((Invoke-CheckedGit -C $frontend remote get-url origin) -cne $origin) {
            throw "Unexpected Angular origin in $frontend"
        }
        Assert-CleanCheckout
    } elseif ($VerifyOnly) {
        throw "Angular checkout is missing: $frontend"
    }

    $node = (Get-Command node.exe -CommandType Application | Select-Object -First 1).Source
    $npm = (Get-Command npm.cmd -CommandType Application | Select-Object -First 1).Source
    $nodeVersion = & $node --version
    if ($LASTEXITCODE -ne 0 -or $nodeVersion -cne $expectedNode -or
        (Split-Path -Parent $node) -ne (Split-Path -Parent $npm)) {
        throw "Activate Node $expectedNode and its bundled npm first. Resolved Node: $node"
    }
    $npmVersion = & $npm --version
    if ($LASTEXITCODE -ne 0 -or $npmVersion -cne $expectedNpm) {
        throw "Expected npm $expectedNpm from $npm, got $npmVersion"
    }

    if ($exists -and (Invoke-CheckedGit -C $frontend rev-parse HEAD) -cne $revision) {
        throw "Expected Angular HEAD $revision at $frontend. Move the existing checkout to a separate location before acquiring the pin."
    }
    if (-not $exists) {
        New-Item -ItemType Directory -Path $frontend | Out-Null
        Invoke-CheckedGit init --quiet $frontend
        Invoke-CheckedGit -C $frontend config core.autocrlf $checkoutEol
        Invoke-CheckedGit -C $frontend remote add origin $origin
        Invoke-CheckedGit -C $frontend fetch --no-tags --depth=1 origin $revision
        Invoke-CheckedGit -C $frontend checkout --detach --no-overwrite-ignore FETCH_HEAD
    }
    if ((Invoke-CheckedGit -C $frontend rev-parse HEAD) -cne $revision -or
        (Invoke-CheckedGit -C $frontend remote get-url origin) -cne $origin) {
        throw 'Angular revision or origin verification failed.'
    }
    & git.exe -C $frontend symbolic-ref --quiet HEAD
    if ($LASTEXITCODE -ne 1) { throw 'Expected a detached Angular HEAD.' }
    Assert-CleanCheckout

    $manifest = Join-Path $frontend 'package.json'
    $lockfile = Join-Path $frontend 'package-lock.json'
    Assert-PinnedPackages
    Write-Output "Angular $revision at $frontend ($origin)"
    Write-Output "Node $nodeVersion at $node; npm $npmVersion at $npm"
    Write-Output "package.json SHA-256: $manifestHash"
    Write-Output "package-lock.json SHA-256 before install: $lockHash"

    $modules = Get-Item -LiteralPath (Join-Path $frontend 'node_modules') -Force -ErrorAction SilentlyContinue
    if ($modules -and (-not $modules.PSIsContainer -or ($modules.Attributes -band [IO.FileAttributes]::ReparsePoint))) {
        throw 'Expected an ordinary Angular node_modules directory.'
    }
    $modules = Join-Path $frontend 'node_modules'
    if (-not $VerifyOnly) {
        Push-Location -LiteralPath $frontend
        try {
            & $npm ci --engine-strict --no-audit --no-fund
            $installExit = $LASTEXITCODE
        } finally {
            Pop-Location
        }
        $afterHash = (Get-FileHash -Algorithm SHA256 -LiteralPath $lockfile).Hash
        Write-Output "npm ci exit: $installExit; package-lock.json SHA-256 after install: $afterHash"
        Assert-PinnedPackages
        Assert-CleanCheckout
        if ($installExit -ne 0) { exit $installExit }
    }
    Assert-InstalledPackages
    Write-Output 'Pinned checkout, locked packages and runtime verified.'
    exit 0
} catch {
    Write-Error -ErrorRecord $_ -ErrorAction Continue
    exit 1
}
