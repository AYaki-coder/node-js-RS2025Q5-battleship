import { RoomIndex } from '../types';

export const isRoomIndex = (payload: unknown): payload is RoomIndex => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }

    const p = payload as Record<keyof RoomIndex, unknown>;
    return typeof p.indexRoom === 'string';
};
