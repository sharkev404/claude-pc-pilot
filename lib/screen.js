// Captura de pantalla con nut-js (sin binarios externos).

const { screen, FileType } = require('@nut-tree-fork/nut-js');
const fs = require('fs');
const path = require('path');
const os = require('os');

async function capture({ outPath = null } = {}) {
  const width = await screen.width();
  const height = await screen.height();

  // nut-js capture(fileName, fileFormat, filePath) escribe a disco y devuelve full path
  const tmpDir = outPath ? path.dirname(path.resolve(outPath)) : os.tmpdir();
  const tmpBase = outPath
    ? path.basename(outPath).replace(/\.png$/i, '')
    : `pc-pilot-${Date.now()}`;

  fs.mkdirSync(tmpDir, { recursive: true });

  const savedPath = await screen.capture(tmpBase, FileType.PNG, tmpDir);
  const buffer = fs.readFileSync(savedPath);

  // Si outPath se pidio explicito y la libreria guardo en otro nombre, copiamos
  if (outPath) {
    const target = path.resolve(outPath);
    if (path.resolve(savedPath) !== target) {
      fs.copyFileSync(savedPath, target);
    }
  }

  return {
    buffer,
    base64: buffer.toString('base64'),
    width,
    height,
    format: 'png',
    path: outPath ? path.resolve(outPath) : savedPath,
  };
}

async function dimensions() {
  return {
    width: await screen.width(),
    height: await screen.height(),
  };
}

module.exports = { capture, dimensions };
