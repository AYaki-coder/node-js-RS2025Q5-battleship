"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePlayer = exports.getIdByRoomId = exports.createPlayer = exports.getById = exports.getPlayer = exports.getAllPlayers = void 0;
const Players = [];
const getAllPlayers = async () => {
    return Players.slice(0);
};
exports.getAllPlayers = getAllPlayers;
const getPlayer = async (login) => {
    const player = Players.find((el) => el.name === login);
    return player ?? null;
};
exports.getPlayer = getPlayer;
const getById = async (id) => {
    const player = Players.find((el) => el.id === id);
    if (!player) {
        return null;
    }
    return player;
};
exports.getById = getById;
const createPlayer = async (player) => {
    Players.push(player);
    return player;
};
exports.createPlayer = createPlayer;
const getIdByRoomId = async (roomId) => {
    const player = Players.find((el) => el.roomId === roomId);
    if (!player) {
        return null;
    }
    return player.id;
};
exports.getIdByRoomId = getIdByRoomId;
const updatePlayer = async (player) => {
    const foundPlayer = await (0, exports.getById)(player.id);
    if (!foundPlayer) {
        return null;
    }
    foundPlayer.wins = player.wins;
    foundPlayer.roomId = player.roomId;
    return foundPlayer;
};
exports.updatePlayer = updatePlayer;
