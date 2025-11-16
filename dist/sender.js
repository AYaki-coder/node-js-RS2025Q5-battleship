"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sender = exports.Sender = void 0;
const connectionStorage_1 = require("./connectionStorage");
const types_1 = require("./types");
const utils_1 = require("./utils");
class Sender {
    constructor(storage) {
        this.storage = storage;
    }
    send(message, to, id) {
        switch (to) {
            case types_1.To.Player:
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
    composeMessage(command, data) {
        return { type: command, data, id: 0 };
    }
    sendToSocket(message, ws) {
        const output = (0, utils_1.stringify)(message);
        ws.send(output);
        console.log(utils_1.cyan + '[WS->] ' + utils_1.reset + output);
    }
}
exports.Sender = Sender;
exports.sender = new Sender(connectionStorage_1.myStorage);
