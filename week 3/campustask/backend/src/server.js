'use strict';

const app = require('./app');
const { loadConfig } = require('./config');

const config = loadConfig();

app.listen(config.port, () => {
  console.log(`CampusTask API running at http://localhost:${config.port} (${config.nodeEnv})`);
});
