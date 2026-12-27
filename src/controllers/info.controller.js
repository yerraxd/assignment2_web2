const { student, resource } = require('../config');

function getInfo(req, res) {
  res.json({
    data: {
      fullName: student.fullName,
      group: student.group,
      variant: student.variant,
      resource,
      endpoints: [
        'GET /',
        'GET /api/contacts',
        'GET /api/contacts/:id',
        'POST /api/contacts',
        'PUT /api/contacts/:id',
        'PATCH /api/contacts/:id',
        'DELETE /api/contacts/:id',
      ],
    },
  });
}

module.exports = { getInfo };