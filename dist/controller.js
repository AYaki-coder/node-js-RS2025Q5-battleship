"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Controller = void 0;
const types_1 = require("./types");
const utils_1 = require("./utils");
const gameController_1 = require("./game/gameController");
const isAttackInput_1 = require("./utils/isAttackInput");
class Controller {
    constructor(playerController, roomController) {
        this.playerController = playerController;
        this.roomController = roomController;
        this.gameStorage = new Map();
    }
    async handleRequest(rawMessage, ws) {
        const message = (0, utils_1.parse)(rawMessage);
        console.log(utils_1.magenta + '[WS<-] ' + utils_1.reset, message);
        switch (message.type) {
            case types_1.Commands.Reg:
                if ((0, utils_1.isRegInput)(message.data)) {
                    await this.playerController.updateRegister(message.data, ws);
                    await this.roomController.update();
                    await this.playerController.updateWinners();
                }
                break;
            case types_1.Commands.CreateRoom:
                if (typeof message.data === 'string') {
                    await this.roomController.create(ws);
                    await this.roomController.update();
                }
                break;
            case types_1.Commands.AddToRoom:
                if ((0, utils_1.isRoomIndex)(message.data)) {
                    const { indexRoom } = message.data;
                    const players = await this.roomController.add(ws, indexRoom);
                    this.createNewGame(players);
                }
                break;
            case types_1.Commands.AddShips:
                if ((0, utils_1.isStartGame)(message.data)) {
                    const { gameId, indexPlayer, ships } = message.data;
                    const currentGame = this.gameStorage.get(gameId);
                    currentGame?.addPlayerData(indexPlayer, ships);
                    currentGame?.start();
                }
                break;
            case types_1.Commands.Attack:
                console.log('command attack');
                if ((0, isAttackInput_1.isAttack)(message.data)) {
                    console.log('command attack');
                    const { gameId, indexPlayer, ...position } = message.data;
                    const currentGame = this.gameStorage.get(gameId);
                    currentGame?.attack(indexPlayer, position);
                }
                break;
            // case Commands.AddShips:
            //     if (isStartGame(message.data)) {
            //         const { gameId, indexPlayer, ships } = message.data;
            //         const currentGame = this.gameStorage.get(gameId);
            //         currentGame?.addPlayerData(indexPlayer, ships);
            //         if (currentGame?.isReady()) {
            //             currentGame?.start();
            //         }
            //     }
            //     break;
            default:
                break;
        }
    }
    createNewGame(players) {
        if (players) {
            const [leader] = players;
            const gameId = (0, utils_1.createId)('game', leader);
            const game = new gameController_1.GameController(gameId, players);
            this.gameStorage.set(gameId, game);
        }
    }
}
exports.Controller = Controller;
