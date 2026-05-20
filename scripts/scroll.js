#!/usr/bin/env node
// Scroll en la ventana actual.
//
// Uso:
//   node scripts/scroll.js down
//   node scripts/scroll.js up 5
//   node scripts/scroll.js left 3

const { scroll } = require('../lib/input');

(async () => {
  const direction = process.argv[2];
  const amount = parseInt(process.argv[3], 10) || 3;
  if (!direction || !['up', 'down', 'left', 'right'].includes(direction)) {
    console.error(JSON.stringify({ ok: false, error: 'Uso: node scripts/scroll.js <up|down|left|right> [amount]' }));
    process.exit(1);
  }
  try {
    await scroll({ direction, amount });
    console.log(JSON.stringify({ ok: true, direction, amount }));
  } catch (err) {
    console.error(JSON.stringify({ ok: false, error: err.message }));
    process.exit(1);
  }
})();
