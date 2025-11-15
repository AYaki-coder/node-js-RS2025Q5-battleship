import { Commands, Message, RegInput, RegOutput, Winner, WinnerOutput } from './types';

export const isMessage = (data: unknown): data is Message<string> => {
    if (
        typeof data !== 'object' ||
        data === null ||
        !('type' in data) ||
        !('data' in data) ||
        !('id' in data)
    ) {
        return false;
    }

    const message = data as Record<keyof Message<unknown>, unknown>;
    if (
        !Object.values(Commands).includes(message.type as Commands) ||
        typeof message.id !== 'number' ||
        message.id !== 0
    ) {
        return false;
    }

    return true;
};

export const isRegOutput = (payload: unknown): payload is RegOutput => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }

    const p = payload as Record<keyof RegOutput, unknown>;
    return (
        typeof p.name === 'string' &&
        typeof p.index === 'string' &&
        typeof p.error === 'boolean' &&
        typeof p.errorText === 'string'
    );
};

export const isRegInput = (payload: unknown): payload is RegInput => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }

    const p = payload as Record<keyof RegInput, unknown>;
    return typeof p.name === 'string' && typeof p.password === 'string';
};

export const isWinnerOutput = (payload: unknown): payload is WinnerOutput => {
    if (!Array.isArray(payload)) return false;
    return payload.every((item) => {
        if (typeof item !== 'object' || item === null) return false;
        const w = item as Record<keyof Winner, unknown>;
        return typeof w.name === 'string' && typeof w.wins === 'number';
    });
};
