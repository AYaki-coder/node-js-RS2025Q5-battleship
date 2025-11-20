import { Player } from './types';

const Players: Player[] = [];

export const getAllPlayers = async (): Promise<Player[]> => {
    return Players.slice(0);
};

export const getPlayer = async (login: string): Promise<Player | null> => {
    const player = Players.find((el) => el.name === login);

    return player ?? null;
};

export const getById = async (id: string): Promise<Player | null> => {
    const player = Players.find((el) => el.id === id);

    if (!player) {
        return null;
    }

    return player;
};

export const createPlayer = async (player: Player): Promise<Player> => {
    Players.push(player);
    return player;
};

export const getIdByRoomId = async (roomId: string): Promise<string | null> => {
    const player = Players.find((el) => el.roomId === roomId);

    if (!player) {
        return null;
    }

    return player.id;
};

export const updatePlayer = async (player: Player): Promise<Player | null> => {
    const foundPlayer = await getById(player.id);

    if (!foundPlayer) {
        return null;
    }

    foundPlayer.wins = player.wins;
    foundPlayer.roomId = player.roomId;

    return foundPlayer;
};
