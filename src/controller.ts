import { RawData, WebSocket } from 'ws';
import { Commands } from './types';
import { magenta, reset, isRegInput, parse, isRoomIndex, createId } from './utils';
import { RoomController } from './room/roomController';
import { PlayerController } from './player';
import { GameController } from './game/gameController';

export class Controller {
    private readonly gameStorage = new Map<string, GameController>();
    constructor(
        private readonly playerController: PlayerController,
        private readonly roomController: RoomController,
    ) {}

    async handleRequest(rawMessage: RawData, ws: WebSocket): Promise<void> {
        const message = parse(rawMessage);
        console.log(magenta + '[WS<-] ' + reset, message);

        switch (message.type) {
            case Commands.Reg:
                if (isRegInput(message.data)) {
                    await this.playerController.updateRegister(message.data, ws);
                    await this.roomController.update();
                    await this.playerController.updateWinners();
                }
                break;

            case Commands.CreateRoom:
                if (typeof message.data === 'string') {
                    await this.roomController.create(ws);
                    await this.roomController.update();
                }

                break;

            case Commands.AddToRoom:
                if (isRoomIndex(message.data)) {
                    const { indexRoom } = message.data;
                    const players = await this.roomController.add(ws, indexRoom);
                    if (players) {
                        const [leader] = players;
                        const gameId = createId('game', leader);
                        const game = new GameController(gameId, players);
                        this.gameStorage.set(gameId, game);
                        game.start();
                    }
                }
                break;

            default:
                break;
        }
    }
}
