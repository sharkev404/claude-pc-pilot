#!/usr/bin/env node
// Click directo en coordenadas (para debugging).
//
// Uso:
//   node scripts/click.js <x> <y>
//   node scripts/click.js <x> <y> --double
//   node scripts/click.js <x> <y> --right

const { click } = require('../lib/input');

(async () => {
  const argv = process.argv.slice(2);
  const pos = argv.filter(a => !a.startsWith('--')).map(Number);
  const [x, y] = pos;
  if (Number.isNaN(x) || Number.isNaN(y)) {
    console.error('Uso: node scripts/click.js <x> <y> [--double] [--right]');
    process.exit(1);
  }
  const double = argv.includes('--double');
  const button = argv.includes('--right') ? 'right'
               : argv.includes('--middle') ? 'middle'
               : 'left';
  try {
    await click({ x, y, button, double });
    console.log(JSON.stringify({ ok: true, x, y, button, double }));
  } catch (err) {
    console.error(JSON.stringify({ ok: false, error: err.message }));
    process.exit(1);
  }
})();
