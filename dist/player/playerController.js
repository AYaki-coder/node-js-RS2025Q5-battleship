"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.playerController = exports.PlayerController = void 0;
const connectionStorage_1 = require("../connectionStorage");
const sender_1 = require("../sender");
const types_1 = require("../types");
const playerService_1 = require("./playerService");
class PlayerController {
    constructor(storage, playerService, sender) {
        this.storage = storage;
        this.playerService = playerService;
        this.sender = sender;
    }
    async updateRegister(data, ws) {
        const regOutput = await this.register(data);
        this.storage.syncConnection(regOutput.index);
        const outputMessage = this.sender.composeMessage(types_1.Commands.Reg, regOutput);
        this.storage.add(regOutput.index, ws);
        this.sender.sendToSocket(outputMessage, ws);
    }
    async updateWinners() {
        const winnersOutput = await this.getWinners();
        const winnersMessage = this.sender.composeMessage(types_1.Commands.UpdateWinners, winnersOutput);
        this.sender.send(winnersMessage, types_1.To.All);
    }
    async register(data) {
        const toOutput = { name: '', index: '', error: false, errorText: '' };
        const player = await this.playerService.get(data.name);
        if (!player) {
            const newPlayer = await this.playerService.create(data);
            toOutput.name = newPlayer.name;
            toOutput.index = newPlayer.id;
            return toOutput;
        }
        if (!this.playerService.isValid(data, player)) {
            toOutput.error = true;
            toOutput.errorText = 'invalid combination of login and password';
            return toOutput;
        }
        toOutput.name = player.name;
        toOutput.index = player.id;
        return toOutput;
    }
    async getWinners() {
        const winners = await this.playerService.getAll();
        const toOutput = winners
            .map((winner) => ({
            name: winner.name,
            wins: winner.wins,
        }))
            .sort((a, b) => b.wins - a.wins);
        return toOutput;
    }
}
exports.PlayerController = PlayerController;
exports.playerController = new PlayerController(connectionStorage_1.myStorage, playerService_1.playerService, sender_1.sender);
