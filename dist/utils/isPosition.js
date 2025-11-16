"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isPosition = void 0;
const isPosition = (payload) => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }
    const p = payload;
    if (typeof p.x !== 'number' || typeof p.y !== 'number') {
        return false;
    }
    return true;
};
exports.isPosition = isPosition;
