const contactsModel = require('../models/contacts.model');

function validate({ partial = false } = {}) {
  return (req, res, next) => {
    const { errors, data } = contactsModel.validateContact(req.body, partial);

    if (errors.length > 0) {
      return res.status(400).json({
        error: { status: 400, message: 'Validation failed', details: errors },
      });
    }

    req.body = data;
    next();
  };
}

module.exports = { validate };