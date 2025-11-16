"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roomController = exports.RoomController = void 0;
const connectionStorage_1 = require("../connectionStorage");
const roomService_1 = require("./roomService");
const sender_1 = require("../sender");
const types_1 = require("../types");
class RoomController {
    constructor(storage, roomService, sender) {
        this.storage = storage;
        this.roomService = roomService;
        this.sender = sender;
    }
    async create(ws) {
        let creatorId = this.storage.getPlayerIdBySocket(ws);
        await this.roomService.create(creatorId);
    }
    async update() {
        const availableRooms = await this.roomService.getAvailableRooms();
        const outputMessage = this.sender.composeMessage(types_1.Commands.UpdateRoom, availableRooms);
        this.sender.send(outputMessage, types_1.To.All);
    }
    async add(ws, roomIndex) {
        const players = [
            await this.roomService.getIdByRoomId(roomIndex),
            this.storage.getPlayerIdBySocket(ws),
        ];
        const [roomCreatorId, roomJoiner] = players;
        if (roomCreatorId === roomJoiner) {
            return null;
        }
        if (await this.roomService.hasRoom(roomJoiner)) {
            this.roomService.deleteRoom(roomJoiner);
        }
        this.roomService.deleteRoom(roomCreatorId);
        await this.update();
        return players;
    }
}
exports.RoomController = RoomController;
exports.roomController = new RoomController(connectionStorage_1.myStorage, roomService_1.roomService, sender_1.sender);
