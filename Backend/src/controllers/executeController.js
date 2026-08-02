const execute = require('../executors');

async function executeCode(req, res) {
  const { code, language } = req.body;
  const output = await execute(language, code);
  res.json({ output });
}

module.exports = { executeCode };