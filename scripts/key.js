#!/usr/bin/env node
// Presiona una tecla o combo de teclas.
//
// Uso:
//   node scripts/key.js enter
//   node scripts/key.js "ctrl+s"
//   node scripts/key.js "alt+tab"
//   node scripts/key.js "win+r"

const { pressKey } = require('../lib/input');

(async () => {
  const key = process.argv.slice(2).join(' ');
  if (!key) {
    console.error(JSON.stringify({ ok: false, error: 'Falta tecla. Uso: node scripts/key.js <tecla|combo>' }));
    process.exit(1);
  }
  try {
    await pressKey({ key });
    console.log(JSON.stringify({ ok: true, key }));
  } catch (err) {
    console.error(JSON.stringify({ ok: false, error: err.message }));
    process.exit(1);
  }
})();
