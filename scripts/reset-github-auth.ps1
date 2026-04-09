param(
    [string]$RepoPath = (Get-Location).Path,
    [string]$RepoUrl,
    [string]$LogoutAccount
)

$ErrorActionPreference = "SilentlyContinue"

Write-Host ""
Write-Host "[1/6] Marking repository as safe..." -ForegroundColor Cyan
git config --global --add safe.directory $RepoPath

Write-Host "[2/6] Switching Git HTTPS backend to OpenSSL..." -ForegroundColor Cyan
git config --global http.sslBackend openssl

Write-Host "[3/6] Clearing cached GitHub credentials..." -ForegroundColor Cyan
if ($LogoutAccount) {
    git credential-manager github logout $LogoutAccount | Out-Null
}

@"
protocol=https
host=github.com

"@ | git credential-manager erase | Out-Null

cmdkey /delete:git:https://github.com | Out-Null

if ($RepoUrl) {
    cmdkey /delete:git:$RepoUrl | Out-Null
}

Write-Host "[4/6] Reconnecting origin if a repository URL was provided..." -ForegroundColor Cyan
if ($RepoUrl) {
    git -C $RepoPath remote remove origin 2>$null
    git -C $RepoPath remote add origin $RepoUrl
}

Write-Host "[5/6] Starting fresh GitHub browser login..." -ForegroundColor Cyan
git credential-manager github login --browser --force

Write-Host "[6/6] Current GitHub accounts:" -ForegroundColor Cyan
git credential-manager github list

Write-Host ""
Write-Host "Next step:" -ForegroundColor Green
Write-Host "  cd $RepoPath"
Write-Host "  git push -u origin main"
