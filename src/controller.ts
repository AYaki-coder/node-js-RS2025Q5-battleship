import { RawData, WebSocket } from 'ws';
import { AttackInput, Commands, GameInfo } from './types';
import {
    magenta,
    reset,
    isRegInput,
    parse,
    isRoomIndex,
    createId,
    isStartGame,
    isGameInfo,
} from './utils';
import { RoomController } from './room/roomController';
import { PlayerController } from './player';
import { GameController } from './game/gameController';
import { isAttack } from './utils/isAttackInput';
import { ConnectionStorage } from './connectionStorage';
import { AI_NAME } from './constants';

export class Controller {
    private readonly gameStorage = new Map<string, GameController>();
    constructor(
        private readonly playerController: PlayerController,
        private readonly roomController: RoomController,
        private readonly storage: ConnectionStorage,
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
                    this.createNewGame(players, false);
                }
                break;

            case Commands.AddShips:
                if (isStartGame(message.data)) {
                    const { gameId, indexPlayer, ships } = message.data;
                    const currentGame = this.gameStorage.get(gameId);

                    currentGame?.addPlayerData(indexPlayer, ships);
                    currentGame?.start();
                }

                break;

            case Commands.Attack:
                if (isAttack(message.data)) {
                    await this.handleAttack(message.data);
                }

                break;

            case Commands.RandomAttack:
                if (isGameInfo(message.data)) {
                    await this.handleAttack(message.data);
                }

                break;

            case Commands.SinglePlay:
                if (typeof message.data === 'string') {
                    const player = this.storage.getPlayerIdBySocket(ws);
                    await this.roomController.deleteRoom(player);
                    await this.roomController.update();
                    this.createNewGame([player, AI_NAME], true);
                }
                break;

            default:
                break;
        }
    }

    private createNewGame(players: [string, string] | null, aiMode: boolean): void {
        if (players) {
            const [leader] = players;
            const gameId = createId('game', leader);
            const game = new GameController(gameId, players, aiMode);
            this.gameStorage.set(gameId, game);
        }
    }

    private async handleAttack(data: AttackInput | GameInfo): Promise<void> {
        const { gameId, indexPlayer } = data;
        let position;
        if (isAttack(data)) {
            position = { x: data.x, y: data.y };
        }
        const currentGame = this.gameStorage.get(gameId);
        currentGame?.attack(indexPlayer, position);
        const winner = currentGame?.winner;
        if (winner) {
            this.gameStorage.delete(gameId);
            await this.playerController.addWinCount(winner);
            this.playerController.updateWinners();
        }
    }
}
