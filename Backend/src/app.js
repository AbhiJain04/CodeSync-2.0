const express = require('express');
const cors = require('cors');
const executeRoutes = require('./routes/executeRoutes');

function createApp() {
  const app = express();

  app.use(cors({
    origin: "http://localhost:5173"
  }));
  app.use(express.json());

  app.get('/', (req, res) => {
    res.send('Server is running!');
  });

  app.use('/', executeRoutes);

  return app;
}

module.exports = createApp;