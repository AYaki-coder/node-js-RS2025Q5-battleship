"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isGameInfo = void 0;
const isGameInfo = (payload) => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }
    const p = payload;
    if (typeof p.gameId !== 'string' || typeof p.indexPlayer !== 'string') {
        return false;
    }
    return true;
};
exports.isGameInfo = isGameInfo;
