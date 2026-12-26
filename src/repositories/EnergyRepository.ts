import type { EnergyRegistry } from '../types.js';

// Here we use Promises to simulate asynchronous behavior, even though the operations are synchronous in memory. This is to maintain consistency with potential future implementations that may involve I/O operations.
interface EnergyRepository {
    getLastEnergyRegistry(): Promise<EnergyRegistry | null>;
    saveEnergyRegistry(registry: EnergyRegistry): Promise<void>;
    listEnergyRegistries(limit: number): Promise<EnergyRegistry[]>;
}

export type { EnergyRepository };