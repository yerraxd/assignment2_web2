const express = require('express');
const controller = require('../controllers/info.controller');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();

router.route('/')
  .get(controller.getInfo)
  .all(methodNotAllowed(['GET']));

module.exports = router;