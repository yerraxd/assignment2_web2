const express = require('express');
const controller = require('../controllers/contacts.controller');

const router = express.Router();

router.route('/').get(controller.getAll);

router.route('/:id').get(controller.getOne);

module.exports = router;