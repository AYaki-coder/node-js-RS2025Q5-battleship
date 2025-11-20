"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createId = void 0;
const createId = (header, name) => {
    return (header +
        '-' +
        Math.floor(Math.random() * 100) +
        '-' +
        name +
        '-' +
        Math.floor(Math.random() * 100));
};
exports.createId = createId;
