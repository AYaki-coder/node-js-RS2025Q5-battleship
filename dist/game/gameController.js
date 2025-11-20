"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameController = void 0;
const sender_1 = require("../sender");
const types_1 = require("../types");
const gameService_1 = require("./gameService");
class GameController {
    constructor(id, playerList) {
        this.id = id;
        this.playerList = playerList;
        this.playerData = {};
        const createMessage = this.playerList.map((p) => ({ idGame: this.id, idPlayer: p }));
        this.send(types_1.Commands.CreateGame, createMessage);
        this.turn = Math.random() < 0.5 ? true : false;
        this.currentPlayer = this.getCurrentPlayer();
    }
    addPlayerData(id, shipInput) {
        const ships = shipInput.map((ship) => gameService_1.GameService.getShipsPosition(ship));
        this.playerData[id] = ships;
    }
    start() {
        if (this.isReady()) {
            const startMessage = this.playerList.map((p) => ({
                data: this.playerData[p],
                currentPlayerIndex: p,
            }));
            this.send(types_1.Commands.StartGame, startMessage);
            this.send(types_1.Commands.Turn, {
                currentPlayer: this.currentPlayer,
            });
        }
    }
    attack(indexPlayer, position) {
        console.log('attack');
        if (indexPlayer === this.currentPlayer) {
            console.log('indexPlayer === this.currentPlayer');
            const attackInfo = { gameId: this.id, ...position, indexPlayer };
            this.send(types_1.Commands.Attack, attackInfo);
            {
                // type: "attack",
                // data:
                //     {
                //         gameId: <number | string>,
                //         x: <number>,
                //         y: <number>,
                //         indexPlayer: <number | string>, /* id of the player in the current game session */
                //     },
                // id: 0,
            }
        }
    }
    isReady() {
        return Object.values(this.playerData).length === 2;
    }
    getCurrentPlayer() {
        const index = Number(this.turn);
        if (index === 0) {
            return this.playerList[index];
        }
        return this.playerList[1];
    }
    send(command, data) {
        this.playerList.forEach((p, i) => {
            const toSend = Array.isArray(data) ? data[i] : data;
            const message = sender_1.sender.composeMessage(command, toSend);
            sender_1.sender.send(message, types_1.To.Player, p);
        });
    }
}
exports.GameController = GameController;
