"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isShip = void 0;
const isShip = (payload) => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }
    const p = payload;
    if (typeof p.direction !== 'boolean' ||
        typeof p.length !== 'number' ||
        !('position' in payload) ||
        !('type' in payload)) {
        return false;
    }
    return true;
};
exports.isShip = isShip;
