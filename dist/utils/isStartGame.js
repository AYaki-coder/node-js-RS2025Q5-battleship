"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isStartGame = void 0;
const isGameInfo_1 = require("./isGameInfo");
const isShip_1 = require("./isShip");
const isStartGame = (payload) => {
    const p = payload;
    if (!((0, isGameInfo_1.isGameInfo)(payload) && Array.isArray(p.ships))) {
        return false;
    }
    return p.ships.every((sh) => (0, isShip_1.isShip)(sh));
};
exports.isStartGame = isStartGame;
