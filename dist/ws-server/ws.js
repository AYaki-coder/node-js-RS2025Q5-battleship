"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wsServer = void 0;
const colors_1 = require("../utils/colors");
const ws_1 = require("ws");
const controller_1 = require("../controller");
const player_1 = require("../player/");
const roomController_1 = require("../room/roomController");
const server_Error_1 = require("../server-Error");
const PORT = 3000;
exports.wsServer = new ws_1.WebSocketServer({ port: PORT });
const controller = new controller_1.Controller(player_1.playerController, roomController_1.roomController);
exports.wsServer.on('listening', () => console.log(colors_1.blue + `WebSocketServer start listening on port`, PORT));
exports.wsServer.on('open', () => console.log(colors_1.blue + `Web socket server works on`, PORT));
exports.wsServer.on('connection', (ws) => {
    console.log('Ws connected: ', !ws.isPaused);
    ws.on('message', async (rawMessage) => {
        try {
            controller.handleRequest(rawMessage, ws);
        }
        catch (error) {
            if (error instanceof server_Error_1.ServerError) {
                console.log(error.message);
            }
        }
    });
    ws.on('close', () => {
        console.log(colors_1.red + 'Client disconnected' + colors_1.reset);
    });
});
exports.wsServer.on('error', (error) => console.log(`[Web socket] message ${error}`));
exports.wsServer.on('close', () => console.log(colors_1.red + `[Web socket] server is closed` + colors_1.reset));
