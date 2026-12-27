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

async function create(req, res) {
  const contact = await contactsModel.create(req.body);
  res.set('Location', `/api/contacts/${contact.id}`);
  res.status(201).json({ data: contact });
}

async function replace(req, res) {
  const contact = await contactsModel.replace(req.params.id, req.body);
  if (!contact) {
    return sendNotFound(res);
  }
  res.json({ data: contact });
}

async function update(req, res) {
  const contact = await contactsModel.update(req.params.id, req.body);
  if (!contact) {
    return sendNotFound(res);
  }
  res.json({ data: contact });
}

async function remove(req, res) {
  const removed = await contactsModel.remove(req.params.id);
  if (!removed) {
    return sendNotFound(res);
  }
  res.status(204).end();
}

module.exports = { getAll, getOne, create, replace, update, remove };
