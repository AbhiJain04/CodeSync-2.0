const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const cleanup = require('../utils/fileCleanup');

function runPython(code) {
  return new Promise((resolve) => {
    const fileName = `temp_${Date.now()}.py`;
    const filePath = path.join(__dirname, '../../', fileName);

    fs.writeFileSync(filePath, code);

    exec(`python "${filePath}"`, { timeout: 5000 }, (error, stdout, stderr) => {
      cleanup(filePath);

      if (error && !stdout) {
        resolve('❌ Error:\n' + stderr);
      } else {
        resolve(stdout || stderr || 'No output produced.');
      }
    });
  });
}

module.exports = runPython;