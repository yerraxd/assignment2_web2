const express = require('express');
const requestId = require('./middleware/requestId');

const app = express();

app.use(requestId);
app.use(express.json());

module.exports = app;s