"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.playerService = exports.PlayerService = void 0;
const server_Error_1 = require("../server-Error");
const utils_1 = require("../utils");
const inMemoryDB_1 = require("./inMemoryDB");
class PlayerService {
    async create(player) {
        const id = (0, utils_1.createId)('player', player.name);
        const wins = 0;
        const newPlayer = { ...player, id, wins };
        const { password, ...rest } = await (0, inMemoryDB_1.createPlayer)(newPlayer);
        return { ...rest };
    }
    async getAll() {
        return (await (0, inMemoryDB_1.getAllPlayers)()).map((player) => {
            const { password, ...rest } = player;
            return { ...rest };
        });
    }
    async get(login) {
        return (0, inMemoryDB_1.getPlayer)(login);
    }
    async getNameById(id) {
        const player = await (0, inMemoryDB_1.getById)(id);
        if (!player) {
            return null;
        }
        return player.name;
    }
    async getById(id) {
        return await (0, inMemoryDB_1.getById)(id);
    }
    async updateWins(id, wins) {
        const player = await (0, inMemoryDB_1.getById)(id);
        if (player) {
            player.wins = wins;
            await (0, inMemoryDB_1.updatePlayer)(player);
        }
    }
    async addRoom(id, roomId) {
        const player = await (0, inMemoryDB_1.getById)(id);
        if (player) {
            player.roomId = roomId;
            await (0, inMemoryDB_1.updatePlayer)(player);
        }
    }
    async deleteRoom(id) {
        const player = await (0, inMemoryDB_1.getById)(id);
        if (player) {
            delete player.roomId;
            await (0, inMemoryDB_1.updatePlayer)(player);
        }
    }
    async getIdByRoomId(roomId) {
        const id = await (0, inMemoryDB_1.getIdByRoomId)(roomId);
        if (!id) {
            throw new server_Error_1.ServerError('[getIdByRoomId]: id not found');
        }
        return id;
    }
    isValid(playerForReg, playerFromDb) {
        return playerForReg.password === playerFromDb.password;
    }
}
exports.PlayerService = PlayerService;
exports.playerService = new PlayerService();
