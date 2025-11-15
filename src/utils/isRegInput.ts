import { RegInput } from '../types';

export const isRegInput = (payload: unknown): payload is RegInput => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }

    const p = payload as Record<keyof RegInput, unknown>;
    return typeof p.name === 'string' && typeof p.password === 'string';
};
