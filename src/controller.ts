import { RawData, WebSocket } from 'ws';
import { Commands, Message, RegInput } from './types';
import { cyan, magenta, reset } from './colors';
import { parse, stringify } from './json-helpers';
import { isRegInput } from './isMessage';
import { PlayerController } from './player/playerController';

export class Controller {
    private readonly userConnections = new Map<string, WebSocket>();

    constructor(private readonly playerController: PlayerController) {}

    async handleRequest(rawMessage: RawData, ws: WebSocket): Promise<void> {
        const message = parse(rawMessage);
        console.log(magenta + '[WS<-] ' + reset, message);

        switch (message.type) {
            case Commands.Reg:
                if (isRegInput(message.data)) {
                    await this.updateRegister(message.data, ws);
                    await this.updateWinners();
                }
                break;

            case Commands.CreateRoom:
                break;

            default:
                break;
        }
    }

    private composeMessage<T>(command: Commands, data: T): Message<T> {
        return { type: command, data, id: 0 };
    }

    private send<T>(message: Message<T>, ws: WebSocket): void {
        const output = stringify(message);
        ws.send(output);
        console.log(cyan + '[WS->] ' + reset + output);
    }

    private async updateRegister(data: RegInput, ws: WebSocket): Promise<void> {
        const regOutput = await this.playerController.register(data);

        if (this.userConnections.has(regOutput.index)) {
            const firstConnection = this.userConnections.get(regOutput.index);
            firstConnection?.close();
        }

        const outputMessage = this.composeMessage(Commands.Reg, regOutput);
        this.userConnections.set(regOutput.index, ws);
        this.send(outputMessage, ws);
    }

    private async updateWinners(): Promise<void> {
        const winnersOutput = await this.playerController.getWinners();
        const winnersMessage = this.composeMessage(Commands.UpdateWinners, winnersOutput);
        this.userConnections.forEach((c) => this.send(winnersMessage, c));
    }
}
