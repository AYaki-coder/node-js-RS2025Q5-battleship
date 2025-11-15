import { RawData } from 'ws';
import { Message } from './types';
import { isMessage } from './isMessage';

export const parse = (input: RawData): Message<unknown> => {
    const message: unknown = JSON.parse(input.toString());
    if (!isMessage(message)) {
        throw new Error(`invalid input ${message}`);
    }
    const data = JSON.parse(message.data);
    return {
        ...message,
        data,
    };
};

export const stringify = <T>(output: Message<T>): string => {
    const dataStringified = JSON.stringify(output.data);
    return JSON.stringify({ ...output, data: dataStringified });
};
