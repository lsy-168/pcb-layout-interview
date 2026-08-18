# Deploy to Gitee (Ma Yun) + enable Pages guide
# Usage: powershell -ExecutionPolicy Bypass -File deploy-gitee.ps1

$ErrorActionPreference = "Stop"
$RepoName = "pcb-layout-interview"
$Root = $PSScriptRoot

function Get-GiteeAuth {
    $id = Get-Random
    $stdin = Join-Path $env:TEMP "gcm_in_$id.txt"
    $stdout = Join-Path $env:TEMP "gcm_out_$id.txt"
    Set-Content -Path $stdin -Value "protocol=https`nhost=gitee.com`n`n" -Encoding ascii
    Start-Process -FilePath "D:\rj\Git\mingw64\bin\git-credential-manager.exe" `
        -ArgumentList "get" -NoNewWindow `
        -RedirectStandardInput $stdin -RedirectStandardOutput $stdout -Wait | Out-Null
    $cred = Get-Content $stdout
    $token = ($cred | Where-Object { $_ -like 'password=*' }) -replace '^password=',''
    if (-not $token) { throw "Gitee credential not found. Login at https://gitee.com first." }
    return $token
}

Write-Host "=== Deploy to Gitee ==="
$token = Get-GiteeAuth

$user = Invoke-RestMethod -Uri "https://gitee.com/api/v5/user?access_token=$token"
$login = $user.login
Write-Host "Gitee user: $login"

try {
    Invoke-RestMethod -Uri "https://gitee.com/api/v5/repos/$login/$RepoName?access_token=$token" | Out-Null
    Write-Host "Repo exists"
} catch {
    $body = @{
        name = $RepoName
        description = "PCB Layout interview Q&A - 65 questions"
        private = $false
        auto_init = $false
    }
  $uri = "https://gitee.com/api/v5/user/repos?access_token=$token"
  Invoke-RestMethod -Uri $uri -Method Post -Body $body | Out-Null
  Write-Host "Repo created"
}

Set-Location $Root
git remote remove gitee 2>$null
git remote add gitee "https://gitee.com/$login/$RepoName.git"

$env:GIT_TERMINAL_PROMPT = "0"
Write-Host "Pushing to Gitee..."
git push -u gitee main --force 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Git push failed, trying master branch..."
    git branch -M main 2>$null
    git push -u gitee main --force 2>&1
}

$repoUrl = "https://gitee.com/$login/$RepoName"
$pagesUrl = "https://$login.gitee.io/$RepoName/"

Write-Host ""
Write-Host "Repo: $repoUrl"
Write-Host "After enabling Gitee Pages, visit:"
Write-Host $pagesUrl
Write-Host ""
Write-Host "Enable Pages: $repoUrl -> Services -> Gitee Pages -> branch main -> Deploy"
Write-Host "Note: Gitee Pages requires real-name verification. Click Update after each push."
