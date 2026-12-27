# Assignment 2 - Web Application Architecture with Express

- **Full name:** Orynbassarov Yerassyl
- **Group:** SE-2530
- **Last digit of student ID:** 8
- **Variant:** 8 - Contacts (filter by `group`)

## Install and run

```bash
npm install
npm start
npm run dev
```

## Endpoints

- `GET /`
- `GET /api/contacts` (optional `?group=`)
- `GET /api/contacts/:id`
- `POST /api/contacts`
- `PUT /api/contacts/:id`
- `PATCH /api/contacts/:id`
- `DELETE /api/contacts/:id`

## Architecture

A request goes through the request ID, logger and `express.json()` middleware. The router matches the method and path, and runs validation for POST, PUT and PATCH. The controller reads the request, calls the model and sends a JSON response. The model is the only layer that works with `data/contacts.json`. Unknown paths go to the not-found middleware, and errors go to the centralized error handler.

## What Express replaced

- Reading and parsing the request body by hand: `express.json()`.
- Parsing the URL and `:id` by hand: `req.params` and `req.query`.
- One manual routing function: `express.Router()`.
- `writeHead` and `JSON.stringify`: `res.status().json()`.
- Catching async errors in every handler: Express 5 forwards them automatically.

AI assistance and assignment 1 was used to generate the sample contact data in `data/contacts.json` and to prepare the Postman collection for API testing.

The generated materials were reviewed and used as supporting resources for testing the application.
