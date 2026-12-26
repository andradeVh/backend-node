import express, { type Request, type Response } from "express";
import type { EnergyPayload, EnergyRegistry } from './types.js';
import { MemoryBufferRepository } from './repositories/MemoryBufferRepository.js';
import type { EnergyRepository } from './repositories/EnergyRepository.js';

const app = express();
const PORT = 8080;
const HOST = '0.0.0.0';
const BUFFER_SIZE = 300

const repository: EnergyRepository = new MemoryBufferRepository(BUFFER_SIZE);

// Define a custom JSON parser middleware with a size limit of 64kb
app.use(express.json({
    limit: '64kb',
}));

app.use(express.static("public"));

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-API-Key');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    
    next();
});

// Validate the incoming request body to ensure it matches the EnergyPayload structure
function isValidEnergyPayload(body: any): body is EnergyPayload {
    if (typeof body !== 'object' || body === null) return false;
    const b = body as Record<string, unknown>;
    return typeof b.energy_fe === 'number' &&
           Number.isFinite(b.energy_fe) &&
           typeof b.capacity_fe === 'number' &&
           Number.isFinite(b.capacity_fe) &&
           typeof b.percentage === 'number' &&
           Number.isFinite(b.percentage);
}



app.post("/api/energy", async (req: express.Request, res: express.Response) => {

    if (!isValidEnergyPayload(req.body)) {
        return res.status(400).json({ ok: false, error: "Invalid payload" });
    }

    const registry: EnergyRegistry = {
        energy_fe: req.body.energy_fe,
        capacity_fe: req.body.capacity_fe,
        percentage: req.body.percentage,
        status: typeof req.body.status === 'string' ? req.body.status : 'OK',
        timestamp: new Date().toISOString(),
    };
    await repository.saveEnergyRegistry(registry);
    return res.json({ ok: true });
});

app.get("/api/energy", async (_req: express.Request, res: express.Response) => {
    const lastEnergyRegistry = await repository.getLastEnergyRegistry();
    if (!lastEnergyRegistry) {
        return res.status(404).json({ ok: false, error: "No energy data available" });
    }
    return res.json(lastEnergyRegistry);
});

app.listen(PORT, HOST, () => {
    console.log(`Server is running on http://${HOST}:${PORT}`);
});
