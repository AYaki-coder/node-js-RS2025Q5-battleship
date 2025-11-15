import { Player, RegInput } from '../types';
import { createPlayer, getAllPlayers, getPlayer } from './inMemoryDB';

export class PlayerService {
    async create(player: RegInput): Promise<Omit<Player, 'password'>> {
        const id =
            'player-' +
            Math.floor(Math.random() * 100) +
            '-' +
            player.name +
            '-' +
            Math.floor(Math.random() * 100);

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

    isValid(playerForReg: RegInput, playerFromDb: Player): boolean {
        return playerForReg.password === playerFromDb.password;
    }
}

export const playerService = new PlayerService();
