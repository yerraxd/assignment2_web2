const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const contactsRoutes = require('./routes/contacts.routes');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.use('/api/contacts', contactsRoutes);

module.exports = app;