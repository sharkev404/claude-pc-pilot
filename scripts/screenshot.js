#!/usr/bin/env node
// Captura la pantalla principal.
//
// Uso:
//   node scripts/screenshot.js               -> genera screenshot-<ts>.png en cwd
//   node scripts/screenshot.js out.png       -> guarda en out.png
//
// Output JSON: { ok, path, width, height }

const path = require('path');
const { capture, dimensions } = require('../lib/screen');

(async () => {
  const arg = process.argv[2];
  try {
    if (arg === '--info') {
      const dim = await dimensions();
      console.log(JSON.stringify({ ok: true, ...dim }));
      return;
    }
    const out = arg || `screenshot-${Date.now()}.png`;
    const result = await capture({ outPath: out });
    console.log(JSON.stringify({
      ok: true,
      path: path.resolve(out),
      width: result.width,
      height: result.height,
    }));
  } catch (err) {
    console.error(JSON.stringify({ ok: false, error: err.message }));
    process.exit(1);
  }
})();
