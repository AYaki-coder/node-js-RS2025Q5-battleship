"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isRoomIndex = void 0;
const isRoomIndex = (payload) => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }
    const p = payload;
    return typeof p.indexRoom === 'string';
};
exports.isRoomIndex = isRoomIndex;
