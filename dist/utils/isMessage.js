"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isMessage = void 0;
const types_1 = require("../types");
const isMessage = (data) => {
    if (typeof data !== 'object' ||
        data === null ||
        !('type' in data) ||
        !('data' in data) ||
        !('id' in data)) {
        return false;
    }
    const message = data;
    if (!Object.values(types_1.Commands).includes(message.type) ||
        typeof message.id !== 'number' ||
        message.id !== 0) {
        return false;
    }
    return true;
};
exports.isMessage = isMessage;
