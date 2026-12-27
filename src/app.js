const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const infoRoutes = require('./routes/info.routes');
const contactsRoutes = require('./routes/contacts.routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.use('/', infoRoutes);
app.use('/api/contacts', contactsRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;