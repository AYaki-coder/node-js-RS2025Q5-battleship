"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.myStorage = exports.ConnectionStorage = void 0;
const server_Error_1 = require("./server-Error");
class ConnectionStorage {
    constructor() {
        this.connectionList = new Map();
    }
    add(index, ws) {
        this.connectionList.set(index, ws);
    }
    get(playerId) {
        return this.connectionList.get(playerId);
    }
    getAll() {
        return Array.from(this.connectionList.values());
    }
    syncConnection(index) {
        if (this.connectionList.has(index)) {
            const firstConnection = this.connectionList.get(index);
            firstConnection?.close();
        }
    }
    getPlayerIdBySocket(ws) {
        let id = null;
        this.connectionList.forEach((wsConnection, userId) => {
            if (wsConnection === ws) {
                id = userId;
            }
        });
        if (!id) {
            throw new server_Error_1.ServerError('[getPlayerIdBySocket]: id not found');
        }
        return id;
    }
}
exports.ConnectionStorage = ConnectionStorage;
exports.myStorage = new ConnectionStorage();
