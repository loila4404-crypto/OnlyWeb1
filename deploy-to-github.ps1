# Скрипт для деплоя на GitHub Pages
# Запусти этот файл в PowerShell

Write-Host "🚀 Деплой сайта на GitHub Pages" -ForegroundColor Cyan
Write-Host ""

# Проверка Git
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Git не установлен!" -ForegroundColor Red
    Write-Host "Скачай: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit
}

# Переход в папку проекта
$projectPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectPath

Write-Host "📁 Текущая папка: $projectPath" -ForegroundColor Green
Write-Host ""

# Инициализация Git (если нужно)
if (-not (Test-Path .git)) {
    Write-Host "🔧 Инициализация Git..." -ForegroundColor Yellow
    git init
    git branch -M main
}

# Добавление файлов
Write-Host "📦 Добавление файлов..." -ForegroundColor Yellow
git add .

# Коммит
Write-Host "💾 Создание коммита..." -ForegroundColor Yellow
git commit -m "Deploy to GitHub Pages" 2>&1 | Out-Null

Write-Host ""
Write-Host "✅ Готово!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Следующие шаги:" -ForegroundColor Cyan
Write-Host "1. Создай репозиторий на GitHub: https://github.com/new" -ForegroundColor White
Write-Host "2. Выполни команды:" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/ТВОЙ-USERNAME/onlyfans-liker-website.git" -ForegroundColor Gray
Write-Host "   git push -u origin main" -ForegroundColor Gray
Write-Host "3. Включи GitHub Pages в настройках репозитория" -ForegroundColor White
Write-Host ""

pause

