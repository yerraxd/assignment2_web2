const contactsModel = require('../models/contacts.model');

function sendNotFound(res) {
  res.status(404).json({ error: { status: 404, message: 'Contact not found' } });
}

async function getAll(req, res) {
  const contacts = await contactsModel.findAll({ group: req.query.group });
  res.json({ count: contacts.length, data: contacts });
}

async function getOne(req, res) {
  const contact = await contactsModel.findById(req.params.id);
  if (!contact) {
    return sendNotFound(res);
  }
  res.json({ data: contact });
}

module.exports = { getAll, getOne };