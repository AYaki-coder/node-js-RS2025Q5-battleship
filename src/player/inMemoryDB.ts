import { Player } from '../types';

const Players: Player[] = [];

export const getAllPlayers = async (): Promise<Player[]> => {
    return Players.slice(0);
};

export const getPlayer = async (login: string): Promise<Player | null> => {
    const player = Players.find((el) => el.name === login);

    return player ?? null;
};

export const createPlayer = async (player: Player): Promise<Player> => {
    Players.push(player);
    return player;
};
