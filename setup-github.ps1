# GitHub Repository Setup Script
# This script creates a GitHub repository and pushes your code

param(
    [string]$GitHubToken = "",
    [string]$RepoName = "portfolio-website",
    [string]$Username = "ujjawalraj99"
)

$repoUrl = "https://github.com/$Username/$RepoName"

Write-Host "`n=== GitHub Repository Setup ===" -ForegroundColor Cyan
Write-Host "Repository Name: $RepoName" -ForegroundColor Yellow
Write-Host "GitHub Username: $Username" -ForegroundColor Yellow
Write-Host "Repository URL: $repoUrl" -ForegroundColor Yellow

# Create repository via GitHub API if token is provided
if ($GitHubToken) {
    Write-Host "`nCreating repository on GitHub..." -ForegroundColor Green
    
    $body = @{
        name = $RepoName
        description = "Portfolio website built with React, TypeScript, Vite, and Three.js"
        private = $false
        auto_init = $false
    } | ConvertTo-Json
    
    $headers = @{
        Authorization = "token $GitHubToken"
        Accept = "application/vnd.github.v3+json"
    }
    
    try {
        $response = Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Body $body -Headers $headers
        Write-Host "Repository created successfully!" -ForegroundColor Green
        $repoUrl = $response.html_url
    } catch {
        Write-Host "Error creating repository: $_" -ForegroundColor Red
        Write-Host "Please create the repository manually at: https://github.com/new" -ForegroundColor Yellow
        exit 1
    }
} else {
    Write-Host "`nNo token provided. Please create the repository manually:" -ForegroundColor Yellow
    Write-Host "1. Go to: https://github.com/new" -ForegroundColor White
    Write-Host "2. Repository name: $RepoName" -ForegroundColor White
    Write-Host "3. Set it to Public" -ForegroundColor White
    Write-Host "4. DO NOT initialize with README, .gitignore, or license" -ForegroundColor White
    Write-Host "5. Click 'Create repository'" -ForegroundColor White
    Write-Host "`nPress Enter after creating the repository..." -ForegroundColor Cyan
    Read-Host
}

# Add remote and push
Write-Host "`nAdding remote origin..." -ForegroundColor Green
git remote remove origin 2>$null
git remote add origin $repoUrl

Write-Host "Pushing to GitHub..." -ForegroundColor Green
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n=== SUCCESS ===" -ForegroundColor Green
    Write-Host "Repository URL: $repoUrl" -ForegroundColor Cyan
    Write-Host "Your code has been pushed successfully!" -ForegroundColor Green
} else {
    Write-Host "`nPush failed. Please check your authentication." -ForegroundColor Red
    Write-Host "You may need to use a Personal Access Token:" -ForegroundColor Yellow
    Write-Host "git remote set-url origin https://$Username`:$GitHubToken@github.com/$Username/$RepoName.git" -ForegroundColor White
}








