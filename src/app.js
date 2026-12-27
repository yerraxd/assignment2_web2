const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

module.exports = app;