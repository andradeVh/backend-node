interface EnergyPayload {
  energy_fe: number;
  capacity_fe: number;
  percentage: number;
  status?: string;
}

interface EnergyRegistry extends EnergyPayload {
  //machine_id: string;  TODO: Add machine_id to EnergyRegistry if needed in the future
  status: string;
  timestamp: string;
}

export type { EnergyPayload, EnergyRegistry };
