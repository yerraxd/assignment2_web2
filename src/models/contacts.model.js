const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'contacts.json');
const FIELDS = ['name', 'email', 'phone', 'group'];
const GROUPS = ['family', 'friends', 'work'];

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

const checks = {
  name(value) {
    return isNonEmptyString(value) ? null : 'name must be a non-empty string';
  },
  email(value) {
    return typeof value === 'string' && value.includes('@')
      ? null
      : 'email must be a string containing "@"';
  },
  phone(value) {
    return isNonEmptyString(value) ? null : 'phone must be a non-empty string';
  },
  group(value) {
    return GROUPS.includes(value)
      ? null
      : `group must be one of: ${GROUPS.join(', ')}`;
  },
};

function validateContact(body, partial = false) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['body must be a JSON object'], data: {} };
  }

  const errors = [];
  const data = {};

  for (const field of FIELDS) {
    const value = body[field];

    if (value === undefined) {
      if (!partial) {
        errors.push(`${field} is required`);
      }
      continue;
    }

    const error = checks[field](value);
    if (error) {
      errors.push(error);
    } else {
      data[field] = typeof value === 'string' ? value.trim() : value;
    }
  }

  return { errors, data };
}

async function readAll() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') {
      await writeAll([]);
      return [];
    }
    throw err;
  }
}

async function writeAll(records) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), 'utf-8');
}

async function findAll({ group } = {}) {
  const contacts = await readAll();
  if (group === undefined) {
    return contacts;
  }
  return contacts.filter(
    (c) => String(c.group).toLowerCase() === String(group).toLowerCase()
  );
}

async function findById(id) {
  const contacts = await readAll();
  return contacts.find((c) => c.id === id) || null;
}

async function create(data) {
  const now = new Date().toISOString();
  const contact = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  const contacts = await readAll();
  contacts.push(contact);
  await writeAll(contacts);
  return contact;
}

async function replace(id, data) {
  const contacts = await readAll();
  const index = contacts.findIndex((c) => c.id === id);
  if (index === -1) {
    return null;
  }

  const existing = contacts[index];
  contacts[index] = {
    id: existing.id,
    ...data,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(contacts);
  return contacts[index];
}

async function update(id, data) {
  const contacts = await readAll();
  const index = contacts.findIndex((c) => c.id === id);
  if (index === -1) {
    return null;
  }

  contacts[index] = {
    ...contacts[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(contacts);
  return contacts[index];
}

async function remove(id) {
  const contacts = await readAll();
  const index = contacts.findIndex((c) => c.id === id);
  if (index === -1) {
    return false;
  }

  contacts.splice(index, 1);
  await writeAll(contacts);
  return true;
}

module.exports = {
  validateContact,
  findAll,
  findById,
  create,
  replace,
  update,
  remove,
};