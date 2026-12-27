const express = require('express');
const controller = require('../controllers/contacts.controller');
const { validate } = require('../middleware/validate');

const router = express.Router();

router.route('/')
  .get(controller.getAll)
  .post(validate(), controller.create);

router.route('/:id')
  .get(controller.getOne)
  .put(validate(), controller.replace)
  .patch(validate({ partial: true }), controller.update)
  .delete(controller.remove);

module.exports = router;