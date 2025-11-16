"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roomService = exports.RoomService = void 0;
const player_1 = require("../player");
const server_Error_1 = require("../server-Error");
const utils_1 = require("../utils");
class RoomService {
    constructor(playerService) {
        this.playerService = playerService;
    }
    async create(creatorId) {
        const name = await this.playerService.getNameById(creatorId);
        if (!name) {
            throw new server_Error_1.ServerError('[RoomController]: invalid room creator!');
        }
        const roomId = (0, utils_1.createId)('room', name);
        this.playerService.addRoom(creatorId, roomId);
        return {
            roomId,
            roomUsers: [{ name, index: creatorId }],
        };
    }
    async getAvailableRooms() {
        return (await this.playerService.getAll())
            .filter((player) => RoomService.playerHasRoomId(player))
            .map((playerWithRoom) => ({
            roomId: playerWithRoom.roomId,
            roomUsers: [{ name: playerWithRoom.name, index: playerWithRoom.id }],
        }));
    }
    async getIdByRoomId(roomId) {
        return this.playerService.getIdByRoomId(roomId);
    }
    async hasRoom(playerId) {
        const player = await this.playerService.getById(playerId);
        if (!player) {
            return false;
        }
        return !!player.roomId;
    }
    async deleteRoom(id) {
        this.playerService.deleteRoom(id);
    }
    static playerHasRoomId(player) {
        return !!player.roomId;
    }
}
exports.RoomService = RoomService;
exports.roomService = new RoomService(player_1.playerService);
