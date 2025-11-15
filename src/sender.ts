import { myStorage, ConnectionStorage } from './connectionStorage';
import { Message, Commands, To } from './types';
import { cyan, reset, stringify } from './utils';
import { WebSocket } from 'ws';

export class Sender {
    constructor(private readonly storage: ConnectionStorage) {}

    public send<T>(message: Message<T>, to: To, id?: string) {
        switch (to) {
            case To.Player:
                if (!id) {
                    throw new Error('[Sender.send()]: no id for player!');
                }

                const ws = this.storage.get(id);

                if (!ws) {
                    throw new Error('[Sender.send()]: no ws found!');
                }
                this.sendToSocket(message, ws);
                break;

            default:
                this.storage
                    .getAll()
                    .forEach((wsConnection) => this.sendToSocket(message, wsConnection));
                break;
        }
    }

    public composeMessage<T>(command: Commands, data: T): Message<T> {
        return { type: command, data, id: 0 };
    }

    public sendToSocket<T>(message: Message<T>, ws: WebSocket): void {
        const output = stringify(message);
        ws.send(output);
        console.log(cyan + '[WS->] ' + reset + output);
    }
}

export const sender = new Sender(myStorage);
