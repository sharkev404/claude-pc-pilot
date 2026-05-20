#!/usr/bin/env node
// Abrir cualquier app.
//
// Uso:
//   node scripts/open.js notepad
//   node scripts/open.js spotify
//   node scripts/open.js "C:\Program Files\App\app.exe"

const { open } = require('../lib/apps');

(async () => {
  const app = process.argv.slice(2).join(' ');
  if (!app) {
    console.error('Uso: node scripts/open.js <app>');
    process.exit(1);
  }
  try {
    const r = await open({ app });
    console.log(JSON.stringify(r));
  } catch (err) {
    console.error(JSON.stringify({ ok: false, error: err.message }));
    process.exit(1);
  }
})();
