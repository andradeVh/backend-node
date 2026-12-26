# backend-node

This project is a small Express API for sharing energy data. The server is defined in `server.ts` and listens on port 3000.

- `POST /api/energy` accepts energy values as JSON, checks that the required fields are valid numbers, and stores the latest record in memory.
- `GET /api/energy` returns the latest record, or a 404 response if no data has been submitted.

If the `API_KEY` environment variable is set, POST requests must include the matching `X-API-Key` header. The stored data is cleared when the server restarts.