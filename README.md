# backend-node

This project monitors energy levels using an Express server, a web dashboard, and a ComputerCraft sender.

## Server and API

The server in `src/server.ts` listens on port 8080 and serves the dashboard from `public/`.

- `POST /api/energy` accepts JSON containing numeric `energy_fe`, `capacity_fe`, and `percentage` values. `status` is optional; the server adds a timestamp.
- `GET /api/energy` returns the latest energy record, or a 404 response if no data has been received.

The `EnergyRepository` interface separates storage from the API routes. Its current implementation, `MemoryBufferRepository`, stores up to 300 records in an in-memory circular buffer. Data is lost when the server restarts.

## Dashboard and ComputerCraft

The dashboard polls the API every three seconds. The ComputerCraft script in `computercraft/energy_web.lua` reads energy and capacity from the peripheral on its right, calculates the percentage and status, then sends the data to the API every three seconds.