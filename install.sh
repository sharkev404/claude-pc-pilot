#!/usr/bin/env bash
set -e

echo ""
echo "==> Instalando claude-pc-pilot..."
echo ""

if ! command -v node &> /dev/null; then
    echo "[ERR] Node.js no esta instalado. Instala Node 20+ desde https://nodejs.org"
    exit 1
fi
echo "[OK] Node detectado: $(node --version)"

echo ""
echo "==> Instalando dependencias..."
npm install

echo ""
echo "==> Listo. Prueba con:"
echo "    node scripts/screenshot.js test.png"
echo ""
echo "Ahora puedes pedirle a Claude Code que use la skill:"
echo "    'abre Notepad y escribe hola mundo'"
