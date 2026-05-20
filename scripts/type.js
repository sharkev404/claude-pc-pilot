#!/usr/bin/env node
// Escribe texto literal en el foco actual.
//
// Uso:  node scripts/type.js "<texto>"

const { type } = require('../lib/input');

(async () => {
  const text = process.argv.slice(2).join(' ');
  if (!text) {
    console.error(JSON.stringify({ ok: false, error: 'Falta texto. Uso: node scripts/type.js "<texto>"' }));
    process.exit(1);
  }
  try {
    await type({ text });
    console.log(JSON.stringify({ ok: true, text }));
  } catch (err) {
    console.error(JSON.stringify({ ok: false, error: err.message }));
    process.exit(1);
  }
})();
