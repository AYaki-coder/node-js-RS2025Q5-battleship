import { GameInfo } from '../types';

export const isGameInfo = (payload: unknown): payload is GameInfo => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }

    const p = payload as Record<keyof GameInfo, unknown>;
    if (typeof p.gameId !== 'string' || typeof p.indexPlayer !== 'string') {
        return false;
    }

    return true;
};
