"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isRegInput = void 0;
const isRegInput = (payload) => {
    if (typeof payload !== 'object' || payload === null) {
        return false;
    }
    const p = payload;
    return typeof p.name === 'string' && typeof p.password === 'string';
};
exports.isRegInput = isRegInput;
