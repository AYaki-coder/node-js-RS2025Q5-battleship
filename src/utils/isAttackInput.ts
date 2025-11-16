import { AttackInput } from '../types';
import { isGameInfo } from './isGameInfo';
import { isPosition } from './isPosition';

export const isAttack = (payload: unknown): payload is AttackInput => {
    if (!(isPosition(payload) && isGameInfo(payload))) {
        return false;
    }

    return true;
};
