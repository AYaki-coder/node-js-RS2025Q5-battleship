import { Commands, Message } from '../types';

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
