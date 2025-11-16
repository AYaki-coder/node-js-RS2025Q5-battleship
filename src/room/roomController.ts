import { WebSocket } from 'ws';
import { ConnectionStorage, myStorage } from '../connectionStorage';
import { RoomService, roomService } from './roomService';
import { sender, Sender } from '../sender';
import { Commands, To } from '../types';

export class RoomController {
    constructor(
        private readonly storage: ConnectionStorage,
        private readonly roomService: RoomService,
        private readonly sender: Sender,
    ) {}

    public async create(ws: WebSocket): Promise<void> {
        let creatorId = this.storage.getPlayerIdBySocket(ws);

        await this.roomService.create(creatorId);
    }

    public async update(): Promise<void> {
        const availableRooms = await this.roomService.getAvailableRooms();
        const outputMessage = this.sender.composeMessage(Commands.UpdateRoom, availableRooms);

        this.sender.send(outputMessage, To.All);
    }

    public async add(ws: WebSocket, roomIndex: string): Promise<[string, string] | null> {
        const players: [string, string] = [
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

    public async deleteRoom(playerId: string) {
        if (await this.roomService.hasRoom(playerId)) {
            this.roomService.deleteRoom(playerId);
        }
    }
}

export const roomController = new RoomController(myStorage, roomService, sender);
