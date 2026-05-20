// Abrir apps en cualquier sistema operativo.

const { exec } = require('child_process');
const os = require('os');

function open({ app }) {
  return new Promise((resolve, reject) => {
    const platform = os.platform();
    let cmd;
    if (platform === 'win32') {
      // start "" "app" funciona con paths o nombres registrados (notepad, spotify, etc.)
      cmd = `start "" "${app}"`;
    } else if (platform === 'darwin') {
      cmd = `open -a "${app}"`;
    } else {
      cmd = `xdg-open "${app}"`;
    }
    exec(cmd, { shell: true }, (err) => {
      if (err) reject(err);
      else resolve({ ok: true, app });
    });
  });
}

module.exports = { open };
