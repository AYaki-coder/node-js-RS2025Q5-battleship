import { StartGame } from '../types';
import { isGameInfo } from './isGameInfo';
import { isShip } from './isShip';

export const isStartGame = (payload: unknown): payload is StartGame => {
    const p = payload as Record<keyof StartGame, unknown>;
    if (!(isGameInfo(payload) && Array.isArray(p.ships))) {
        return false;
    }
    return p.ships.every((sh) => isShip(sh));
};
