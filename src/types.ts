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

export type { EnergyPayload, EnergyRegistry };