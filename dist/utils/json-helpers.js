"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stringify = exports.parse = void 0;
const isMessage_1 = require("./isMessage");
const server_Error_1 = require("../server-Error");
const parse = (input) => {
    const message = JSON.parse(input.toString());
    if (!(0, isMessage_1.isMessage)(message)) {
        throw new server_Error_1.ServerError(`[JSON parse]: invalid input ${message}`);
    }
    const data = message.data === '' ? '' : JSON.parse(message.data);
    return {
        ...message,
        data,
    };
};
exports.parse = parse;
const stringify = (output) => {
    const dataStringified = JSON.stringify(output.data);
    return JSON.stringify({ ...output, data: dataStringified });
};
exports.stringify = stringify;
