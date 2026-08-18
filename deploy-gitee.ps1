# Push PCB Layout interview site to Gitee
# Prerequisite: create public repo "pcb-layout-interview" on https://gitee.com/projects/new
# Usage: powershell -ExecutionPolicy Bypass -File deploy-gitee.ps1

$ErrorActionPreference = "Stop"
$RepoName = "pcb-layout-interview"
$Root = $PSScriptRoot

function Get-GiteeLogin {
    $id = Get-Random
    $stdin = Join-Path $env:TEMP "gcm_in_$id.txt"
    $stdout = Join-Path $env:TEMP "gcm_out_$id.txt"
    Set-Content -Path $stdin -Value "protocol=https`nhost=gitee.com`n`n" -Encoding ascii
    Start-Process -FilePath "D:\rj\Git\mingw64\bin\git-credential-manager.exe" `
        -ArgumentList "get" -NoNewWindow `
        -RedirectStandardInput $stdin -RedirectStandardOutput $stdout -Wait | Out-Null
    $cred = Get-Content $stdout
    $user = ($cred | Where-Object { $_ -like 'username=*' }) -replace '^username=',''
    if (-not $user) { throw "No Gitee credential. Run: git credential-manager configure" }
    return $user
}

Set-Location $Root
$login = Get-GiteeLogin
Write-Host "Gitee account: $login"

$remoteUrl = "https://gitee.com/$login/$RepoName.git"
git remote remove gitee 2>$null
git remote add gitee $remoteUrl

$env:GIT_TERMINAL_PROMPT = "0"
Write-Host "Checking remote repo..."
try {
    git ls-remote $remoteUrl HEAD 2>$null | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "not found" }
} catch {
    Write-Host ""
    Write-Host "[!] Repo not found. Create it first:"
    Write-Host "    1. Open https://gitee.com/projects/new"
    Write-Host "    2. Name: $RepoName"
    Write-Host "    3. Set PUBLIC (required for Gitee Pages)"
    Write-Host "    4. Do NOT init with README"
    Write-Host "    5. Run this script again"
    exit 1
}

Write-Host "Pushing to Gitee..."
git push -u gitee main --force
if ($LASTEXITCODE -ne 0) { throw "git push failed" }

$repoUrl = "https://gitee.com/$login/$RepoName"
$pagesUrl = "https://$login.gitee.io/$RepoName/"

Write-Host ""
Write-Host "Push OK!"
Write-Host "Repo:  $repoUrl"
Write-Host "Pages: $pagesUrl (after enabling Gitee Pages)"
Write-Host ""
Write-Host "Enable Pages:"
Write-Host "  $repoUrl -> Services -> Gitee Pages -> branch main -> Deploy"
Write-Host "Note: real-name verification required. Click Update after each push."
