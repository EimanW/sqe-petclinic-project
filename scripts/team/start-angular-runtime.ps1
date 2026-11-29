[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [ValidateSet('Direct', 'Proxy')]
    [string]$Mode,

    [ValidateSet('Common', 'Historical')]
    [string]$Profile = 'Common'
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '../..')).ProviderPath
$frontendName = if ($Profile -eq 'Historical') { 'spring-petclinic-angular' } else { 'spring-petclinic-angular-22.3.0' }
$frontend = Join-Path (Split-Path -Parent $root) $frontendName

# The setup verifier exits explicitly, so run it in a child shell.
& powershell.exe -NoProfile -File (Join-Path $PSScriptRoot 'setup-angular.ps1') -Profile $Profile -VerifyOnly
if ($LASTEXITCODE -ne 0) { throw 'The pinned Angular checkout or toolchain failed verification.' }

$revision = & git.exe -C $frontend rev-parse HEAD
if ($LASTEXITCODE -ne 0) { throw 'Could not read the verified checkout revision.' }
$packageFiles = @('package.json', 'package-lock.json')
$packageHashes = @{}
foreach ($name in $packageFiles) {
    $packageHashes[$name] = (Get-FileHash -LiteralPath (Join-Path $frontend $name)).Hash
}
$modules = Join-Path $frontend 'node_modules'
$cli = 'node_modules/@angular/cli/bin/ng.js'

if (netstat.exe -ano -p TCP | Select-String '^\s*TCP\s+\S+:4200\s+\S+\s+LISTENING') {
    throw 'Port 4200 is already in use.'
}

$workspace = $frontend
$overlay = $null
$enteredWorkspace = $false
$previousCI = $env:CI
$serveArgs = @('serve', '--host', '127.0.0.1', '--port', '4200', '--watch=false')
try {
    if ($Mode -eq 'Proxy') {
        $listeners = @(netstat.exe -ano -p TCP | Select-String '^\s*TCP\s+(\S+):9966\s+\S+\s+LISTENING')
        if ($listeners.Count -ne 1 -or $listeners[0].Matches[0].Groups[1].Value -ne '127.0.0.1') {
            throw 'Start the secured backend on 127.0.0.1:9966 before starting the proxy.'
        }
        $tempRoot = (Resolve-Path -LiteralPath ([IO.Path]::GetTempPath())).ProviderPath
        $workspace = Join-Path $tempRoot "sqe-area3-angular-$([guid]::NewGuid().ToString('N'))"
        $overlay = (New-Item -ItemType Directory -Path $workspace).FullName
        $archive = Join-Path $workspace 'pinned-source.tar'
        & git.exe -c core.autocrlf=false -C $frontend archive -o $archive $revision
        if ($LASTEXITCODE -ne 0) { throw 'Could not archive the pinned Angular tree.' }
        & tar.exe -xf $archive -C $workspace
        if ($LASTEXITCODE -ne 0) { throw 'Could not extract the pinned Angular tree.' }
        Remove-Item -LiteralPath $archive
        # The historical checkout uses CRLF package files. Retain the verified
        # checkout bytes for both profiles, including their original line endings.
        foreach ($name in $packageFiles) {
            $copy = Join-Path $workspace $name
            Copy-Item -LiteralPath (Join-Path $frontend $name) -Destination $copy -Force
            if ((Get-FileHash -LiteralPath $copy).Hash -cne $packageHashes[$name]) {
                throw "The evaluation tree $name differs from the verified checkout."
            }
        }

        $absoluteUrl = 'http://localhost:9966/petclinic/api/'
        foreach ($name in @('environment.ts', 'environment.prod.ts')) {
            $environment = Join-Path $workspace "src/environments/$name"
            $source = [IO.File]::ReadAllText($environment)
            if ([regex]::Matches($source, [regex]::Escape($absoluteUrl)).Count -ne 1) {
                throw "Expected exactly one pinned API URL in $name."
            }
            [IO.File]::WriteAllText($environment, $source.Replace($absoluteUrl, '/petclinic/api/'))
        }
        # Use a real dependency tree so Angular's Windows CSS bundler resolves asset paths.
        & robocopy.exe $modules (Join-Path $workspace 'node_modules') /E /XJ /MT:8 /R:1 /W:1 /NFL /NDL /NJH /NJS /NP
        if ($LASTEXITCODE -ge 8) { throw "Copying Angular dependencies failed (robocopy $LASTEXITCODE)." }
        Write-Output "Reused installed dependencies (robocopy exit $LASTEXITCODE)."
        $serveArgs += @('--proxy-config', (Join-Path $root 'e2e/ui-setup/proxy.conf.json'))
    }

    Write-Output "Angular mode=$Mode profile=$Profile workspace=$workspace browserOrigin=http://localhost:4200"
    Push-Location -LiteralPath $workspace
    $enteredWorkspace = $true
    # Angular's default local cache is disabled in CI. Keep writes out of the sibling checkout.
    $env:CI = 'true'
    & node.exe $cli @serveArgs
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    throw 'Angular returned before the foreground server was stopped.'
} finally {
    $env:CI = $previousCI
    if ($enteredWorkspace) { Pop-Location }
    if ($overlay -and (Test-Path -LiteralPath $overlay)) {
        $owned = Get-Item -LiteralPath $overlay -Force
        if ($owned.PSIsContainer -and -not ($owned.Attributes -band [IO.FileAttributes]::ReparsePoint) -and
            $owned.Parent.FullName -eq $tempRoot.TrimEnd('\') -and $owned.Name -match '^sqe-area3-angular-[a-f0-9]{32}$') {
            Remove-Item -LiteralPath $owned.FullName -Recurse -Force -ErrorAction Continue
        }
    }
}
