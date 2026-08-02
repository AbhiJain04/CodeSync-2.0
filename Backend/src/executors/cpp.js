const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const cleanup = require('../utils/fileCleanup');

function runCpp(code) {
  return new Promise((resolve) => {
    const id = Date.now();
    const sourceFile = path.join(__dirname, '../../', `temp_${id}.cpp`);
    const outputFile = path.join(__dirname, '../../', `temp_${id}${process.platform === 'win32' ? '.exe' : ''}`);

    fs.writeFileSync(sourceFile, code);

    exec(`g++ "${sourceFile}" -o "${outputFile}"`, { timeout: 10000 }, (compileError, _stdout, compileStderr) => {
      if (compileError) {
        cleanup(sourceFile);
        resolve('❌ Compilation Error:\n' + compileStderr);
        return;
      }

      exec(`"${outputFile}"`, { timeout: 5000 }, (runError, stdout, stderr) => {
        cleanup(sourceFile, outputFile);

        if (runError && !stdout) {
          resolve('❌ Runtime Error:\n' + stderr);
        } else {
          resolve(stdout || stderr || 'No output produced.');
        }
      });
    });
  });
}

module.exports = runCpp;