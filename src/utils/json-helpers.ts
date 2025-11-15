import { RawData } from 'ws';
import { Message } from '../types';
import { isMessage } from './isMessage';
import { ServerError } from '../server-Error';

export const parse = (input: RawData): Message<unknown> => {
    const message: unknown = JSON.parse(input.toString());
    if (!isMessage(message)) {
        throw new ServerError(`[JSON parse]: invalid input ${message}`);
    }

    const data = message.data === '' ? '' : JSON.parse(message.data);
    return {
        ...message,
        data,
    };
};

export const stringify = <T>(output: Message<T>): string => {
    const dataStringified = JSON.stringify(output.data);
    return JSON.stringify({ ...output, data: dataStringified });
};
