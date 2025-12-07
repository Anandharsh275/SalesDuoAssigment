# Amazon Product Optimizer - Setup Script
# This script helps set up the project on Windows

Write-Host "🚀 Amazon Product Optimizer - Setup Script" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js $nodeVersion is installed" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if MySQL is accessible (optional check)
Write-Host ""
Write-Host "Note: Make sure MySQL is running and accessible" -ForegroundColor Yellow

# Install root dependencies
Write-Host ""
Write-Host "Installing root dependencies..." -ForegroundColor Yellow
npm install

# Install server dependencies
Write-Host ""
Write-Host "Installing server dependencies..." -ForegroundColor Yellow
Set-Location server
npm install
Set-Location ..

# Install client dependencies
Write-Host ""
Write-Host "Installing client dependencies..." -ForegroundColor Yellow
Set-Location client
npm install
Set-Location ..

# Check for .env file
Write-Host ""
if (Test-Path "server\.env") {
    Write-Host "✓ .env file exists" -ForegroundColor Green
} else {
    Write-Host "⚠ .env file not found. Creating from .env.example..." -ForegroundColor Yellow
    if (Test-Path "server\.env.example") {
        Copy-Item "server\.env.example" "server\.env"
        Write-Host "✓ .env file created. Please edit server\.env with your configuration:" -ForegroundColor Green
        Write-Host "  - MySQL database credentials" -ForegroundColor Cyan
        Write-Host "  - OpenAI API key" -ForegroundColor Cyan
    } else {
        Write-Host "✗ .env.example not found. Please create server\.env manually." -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Edit server\.env with your MySQL and OpenAI credentials" -ForegroundColor White
Write-Host "2. Make sure MySQL is running" -ForegroundColor White
Write-Host "3. Run 'npm run dev' to start the application" -ForegroundColor White
Write-Host ""

