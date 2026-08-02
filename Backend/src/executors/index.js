const runJavaScript = require('./javascript');
const runPython = require('./python');
const runCpp = require('./cpp');

async function execute(language, code) {
  if (language === 'javascript') {
    return runJavaScript(code);
  } 
  else if (language === 'python') {
    return runPython(code);
  } 
  else if (language === 'cpp') {
    return runCpp(code);
  } 
  else {
    return `${language} not supported yet.`;
  }
}

module.exports = execute;