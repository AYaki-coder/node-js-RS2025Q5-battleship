import { ServerError } from '../server-Error';
import { RegInput } from '../types';
import { createId } from '../utils';
import {
    createPlayer,
    getAllPlayers,
    getById,
    getIdByRoomId,
    getPlayer,
    updatePlayer,
} from './inMemoryDB';
import { Player } from './types';

export class PlayerService {
    async create(player: RegInput): Promise<Omit<Player, 'password'>> {
        const id = createId('player', player.name);
        const wins = 0;
        const newPlayer = { ...player, id, wins };

        const { password, ...rest } = await createPlayer(newPlayer);

        return { ...rest };
    }

    async getAll(): Promise<Array<Omit<Player, 'password'>>> {
        return (await getAllPlayers()).map((player: Player) => {
            const { password, ...rest } = player;
            return { ...rest };
        });
    }

    async get(login: string): Promise<Player | null> {
        return getPlayer(login);
    }

    async getNameById(id: string): Promise<string | null> {
        const player = await getById(id);
        if (!player) {
            return null;
        }
        return player.name;
    }

    async getById(id: string): Promise<Player | null> {
        return await getById(id);
    }

    async updateWins(id: string, wins: number) {
        const player = await getById(id);
        if (player) {
            player.wins = wins;
            await updatePlayer(player);
        }
    }

    async addRoom(id: string, roomId: string) {
        const player = await getById(id);
        if (player) {
            player.roomId = roomId;
            await updatePlayer(player);
        }
    }

    async deleteRoom(id: string) {
        const player = await getById(id);
        if (player) {
            delete player.roomId;
            await updatePlayer(player);
        }
    }

    async getIdByRoomId(roomId: string): Promise<string> {
        const id = await getIdByRoomId(roomId);
        if (!id) {
            throw new ServerError('[getIdByRoomId]: id not found');
        }
        return id;
    }

    isValid(playerForReg: RegInput, playerFromDb: Player): boolean {
        return playerForReg.password === playerFromDb.password;
    }
}

export const playerService = new PlayerService();
