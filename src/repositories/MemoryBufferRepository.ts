import type { EnergyRegistry } from '../types.js';
import type { EnergyRepository } from './EnergyRepository.js';

class MemoryBufferRepository implements EnergyRepository {
    private buffer: EnergyRegistry[] = [];
    private capacity: number;
    private head: number = 0;
    private totalCount: number = 0;

    constructor(capacity = 300) {
        if (!Number.isInteger(capacity) || capacity <= 0) {
            throw new Error("Capacity must be a positive integer");
        }
        this.capacity = capacity;
        this.buffer = new Array<EnergyRegistry>(capacity);
    }

    // Retrieve the last energy registry from the buffer, or null if the buffer is empty
    async getLastEnergyRegistry(): Promise<EnergyRegistry | null> {
        if (this.totalCount === 0) {
            return null;
        }
        const lastIndex = (this.head - 1 + this.capacity) % this.capacity;
        return this.buffer[lastIndex] ?? null;
    }

    // Save a new energy registry to the buffer, overwriting the oldest entry if the buffer is full
    async saveEnergyRegistry(registry: EnergyRegistry): Promise<void> {
        this.buffer[this.head] = registry;
        this.head = (this.head + 1) % this.capacity;
        if (this.totalCount < this.capacity) {
            this.totalCount++;
        }
    }

    // List the last `limit` energy registries, starting from the most recent
    async listEnergyRegistries(limit: number): Promise<EnergyRegistry[]> {
        if (!Number.isInteger(limit) || limit <= 0) {
            throw new Error("Limit must be a positive integer");
        }

        if (this.totalCount === 0) {
            return [];
        }

        const quantity = limit === undefined ? this.totalCount : Math.max(0, Math.min(limit, this.totalCount));
        const result: EnergyRegistry[] = [];
        const startIndex = (this.head - this.totalCount + this.capacity) % this.capacity;

        for (let i = 0; i < this.totalCount; i++) {
            const index = this.buffer[(startIndex + i) % this.capacity];
            if (index) result.push(index);
        }

        return quantity < result.length ? result.slice(-quantity) : result;
    }
}

export { MemoryBufferRepository };

