import { Ship } from '../types';

export const isShip = (payload: unknown): payload is Ship => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }

    const p = payload as Record<keyof Ship, unknown>;
    if (
        typeof p.direction !== 'boolean' ||
        typeof p.length !== 'number' ||
        !('position' in payload) ||
        !('type' in payload)
    ) {
        return false;
    }

    return true;
};
