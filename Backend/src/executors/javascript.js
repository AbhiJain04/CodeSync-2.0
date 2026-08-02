const vm = require('vm');

function runJavaScript(code) {
  let output = '';

  const fakeConsole = {
    log: (...args) => {
      output += args.join(' ') + '\n';
    }
  };

  const context = vm.createContext({ console: fakeConsole });

  try {
    vm.runInContext(code, context, { timeout: 5000 });
    return output || 'No output produced.';
  } catch (error) {
    return '❌ Error:\n' + error.message;
  }
}

module.exports = runJavaScript;