import express = require('express');

interface EnergyPayload { 
    energy_fe: number;
    capacity_fe: number;
    percentage: number;
    status?: string;
}

interface EnergyRegistry extends EnergyPayload {
    status: string;
    timestamp: string;
}

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';
const API_KEY = process.env.API_KEY;

let lastEnergyRegistry: EnergyRegistry | null = null;

app.use(express.json({
    limit: '64kb',
}));

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-API-Key');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    
    next();
});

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

app.post("/api/energy", (req: express.Request, res: express.Response) => {
    if (API_KEY && req.header("X-API-Key") !== API_KEY) {
        return res.status(401).json({ ok: false, error: "Unauthorized" });
    }

    if (!isValidEnergyPayload(req.body)) {
        return res.status(400).json({ ok: false, error: "Invalid payload" });
    }

    lastEnergyRegistry = {
        energy_fe: req.body.energy_fe,
        capacity_fe: req.body.capacity_fe,
        percentage: req.body.percentage,
        status: typeof req.body.status === 'string' ? req.body.status : 'OK',
        timestamp: new Date().toISOString(),
    };
    return res.json({ ok: true });
});

app.get("/api/energy", (req: express.Request, res: express.Response) => {
    if (!lastEnergyRegistry) {
        return res.status(404).json({ ok: false, error: "No energy data available" });
    }
    return res.json(lastEnergyRegistry);
});

app.listen(PORT, HOST, () => {
    console.log(`Server is running on http://${HOST}:${PORT}`);
});