const express = require('express');
const controller = require('../controllers/contacts.controller');
const { validate } = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();

router.route('/')
  .get(controller.getAll)
  .post(validate(), controller.create)
  .all(methodNotAllowed(['GET', 'POST']));

router.route('/:id')
  .get(controller.getOne)
  .put(validate(), controller.replace)
  .patch(validate({ partial: true }), controller.update)
  .delete(controller.remove)
  .all(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']));

module.exports = router;