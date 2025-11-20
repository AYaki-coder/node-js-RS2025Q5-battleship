"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAttack = void 0;
const isGameInfo_1 = require("./isGameInfo");
const isPosition_1 = require("./isPosition");
const isAttack = (payload) => {
    if ((0, isPosition_1.isPosition)(payload) && (0, isGameInfo_1.isGameInfo)(payload)) {
        return false;
    }
    return true;
};
exports.isAttack = isAttack;
