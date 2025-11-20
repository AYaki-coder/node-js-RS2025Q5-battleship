import { Position } from '../types';

export const isPosition = (payload: unknown): payload is Position => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }

    const p = payload as Record<keyof Position, unknown>;
    if (typeof p.x !== 'number' || typeof p.y !== 'number') {
        return false;
    }

    return true;
};
