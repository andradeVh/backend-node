# backend-node

This project is a small Express API for sharing energy data. The server is defined in `src/server.ts` and listens on port 3000.

- `POST /api/energy` accepts JSON with numeric `energy_fe`, `capacity_fe`, and `percentage` values. `status` is optional; the server adds a timestamp.
- `GET /api/energy` returns the most recent record, or a 404 response if no data has been submitted.

Storage is accessed through the `EnergyRepository` interface in `src/repositories/EnergyRepository.ts`. The current `MemoryBufferRepository` implementation uses an in-memory circular buffer with a capacity of 300 records. This keeps storage details separate from the route handlers and allows the implementation to be replaced. Data is cleared when the server restarts.

The server also allows cross-origin requests.