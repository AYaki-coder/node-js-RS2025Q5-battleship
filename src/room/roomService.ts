import { Player, playerService, PlayerService } from '../player';
import { ServerError } from '../server-Error';
import { Room } from '../types';
import { createId } from '../utils';

export class RoomService {
    constructor(private readonly playerService: PlayerService) {}

    public async create(creatorId: string): Promise<Room> {
        const name = await this.playerService.getNameById(creatorId);

        if (!name) {
            throw new ServerError('[RoomController]: invalid room creator!');
        }

        const roomId = createId('room', name);
        this.playerService.addRoom(creatorId, roomId);

        return {
            roomId,
            roomUsers: [{ name, index: creatorId }],
        };
    }

    public async getAvailableRooms(): Promise<Array<Room>> {
        return (await this.playerService.getAll())
            .filter((player) => RoomService.playerHasRoomId(player))
            .map((playerWithRoom) => ({
                roomId: playerWithRoom.roomId,
                roomUsers: [{ name: playerWithRoom.name, index: playerWithRoom.id }],
            }));
    }

    public async getIdByRoomId(roomId: string): Promise<string> {
        return this.playerService.getIdByRoomId(roomId);
    }

    public async hasRoom(playerId: string): Promise<boolean> {
        const player = await this.playerService.getById(playerId);
        if (!player) {
            return false;
        }
        return !!player.roomId;
    }

    public async deleteRoom(id: string): Promise<void> {
        this.playerService.deleteRoom(id);
    }

    private static playerHasRoomId(
        player: Omit<Player, 'password'>,
    ): player is Player & { roomId: string } {
        return !!player.roomId;
    }
}

export const roomService = new RoomService(playerService);
