# Deploy PCB Layout interview site to GitHub Pages via API
# Usage: powershell -ExecutionPolicy Bypass -File deploy.ps1

$ErrorActionPreference = "Stop"
$RepoOwner = "lsy-168"
$RepoName = "pcb-layout-interview"
$Root = $PSScriptRoot

function Get-GhAuth {
    $id = Get-Random
    $stdin = Join-Path $env:TEMP "gcm_stdin_$id.txt"
    $stdout = Join-Path $env:TEMP "gcm_stdout_$id.txt"
    Set-Content -Path $stdin -Value "protocol=https`nhost=github.com`n`n" -Encoding ascii
    Start-Process -FilePath "D:\rj\Git\mingw64\bin\git-credential-manager.exe" `
        -ArgumentList "get" -NoNewWindow `
        -RedirectStandardInput $stdin -RedirectStandardOutput $stdout -Wait | Out-Null
    $cred = Get-Content $stdout
    $token = ($cred | Where-Object { $_ -like 'password=*' }) -replace '^password=',''
    if (-not $token) { throw "GitHub credential not found" }
    return @{
        token = $token
        headers = @{
            Authorization = "Bearer $token"
            Accept = "application/vnd.github+json"
            "X-GitHub-Api-Version" = "2022-11-28"
        }
    }
}

function Get-FileSha($auth, $path) {
    $uri = "https://api.github.com/repos/$RepoOwner/$RepoName/contents/$path"
    try {
        $r = Invoke-RestMethod -Uri $uri -Headers $auth.headers -Method Get
        return $r.sha
    } catch {
        return $null
    }
}

function Upload-File($auth, $localPath, $repoPath, $message) {
    $full = Join-Path $Root $localPath
    if (-not (Test-Path $full)) {
        Write-Warning "Skip missing: $localPath"
        return
    }
    $bytes = [System.IO.File]::ReadAllBytes($full)
    $base64 = [Convert]::ToBase64String($bytes)
    $sha = Get-FileSha $auth $repoPath
    $body = @{
        message = $message
        content = $base64
        branch = "main"
    }
    if ($sha) { $body.sha = $sha }
    $uri = "https://api.github.com/repos/$RepoOwner/$RepoName/contents/$repoPath"
    Invoke-RestMethod -Uri $uri -Method Put -Headers $auth.headers `
        -Body ($body | ConvertTo-Json) -ContentType "application/json"
    Write-Host "OK: $repoPath"
}

function Enable-Pages($auth) {
    $uri = "https://api.github.com/repos/$RepoOwner/$RepoName/pages"
    $body = '{"build_type":"legacy","source":{"branch":"main","path":"/"}}'
    try {
        Invoke-RestMethod -Uri $uri -Method Post -Headers $auth.headers `
            -Body $body -ContentType "application/json"
        Write-Host "Pages enabled"
    } catch {
        $msg = $_.Exception.Message
        if ($msg -match "409") { Write-Host "Pages already enabled" }
        else { Write-Warning "Pages: $msg" }
    }
}

Write-Host "Deploying to $RepoOwner/$RepoName ..."
$auth = Get-GhAuth

$files = @(
    @{ local = "index.html"; repo = "index.html" },
    @{ local = "css/styles.css"; repo = "css/styles.css" },
    @{ local = "js/app.js"; repo = "js/app.js" },
    @{ local = "js/data.js"; repo = "js/data.js" },
    @{ local = "README.md"; repo = "README.md" },
    @{ local = ".gitignore"; repo = ".gitignore" }
)

foreach ($f in $files) {
    Upload-File $auth $f.local $f.repo "Update $($f.repo)"
}

Enable-Pages $auth

$pagesUrl = "https://$RepoOwner.github.io/$RepoName/"
Write-Host ""
Write-Host "Done. Site URL:"
Write-Host $pagesUrl
Write-Host "Wait 1-3 minutes if Pages was just enabled."
