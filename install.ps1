# claude-pc-pilot installer (Windows / PowerShell)
$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "==> Instalando claude-pc-pilot..." -ForegroundColor Cyan
Write-Host ""

try {
    $nodeVer = node --version
    Write-Host "[OK] Node detectado: $nodeVer" -ForegroundColor Green
} catch {
    Write-Host "[ERR] Node.js no esta instalado. Instala Node 20+ desde https://nodejs.org" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "==> Instalando dependencias..." -ForegroundColor Cyan
npm install

Write-Host ""
Write-Host "==> Listo. Prueba con:" -ForegroundColor Green
Write-Host "    node scripts/screenshot.js test.png" -ForegroundColor Yellow
Write-Host ""
Write-Host "Ahora puedes pedirle a Claude Code que use la skill:" -ForegroundColor Gray
Write-Host "    'abre Notepad y escribe hola mundo'" -ForegroundColor Gray
