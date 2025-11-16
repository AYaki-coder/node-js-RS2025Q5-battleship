import { blue, red, reset } from '../utils/colors';
import { WebSocket, WebSocketServer } from 'ws';
import { Controller } from '../controller';
import { playerController } from '../player/';
import { roomController } from '../room/roomController';
import { ServerError } from '../server-Error';
import { myStorage } from '../connectionStorage';

const PORT = 3000;
export const wsServer = new WebSocketServer({ port: PORT });

const controller = new Controller(playerController, roomController, myStorage);

wsServer.on('listening', () => console.log(blue + `WebSocketServer start listening on port`, PORT));
wsServer.on('open', () => console.log(blue + `Web socket server works on`, PORT));

wsServer.on('connection', (ws: WebSocket): void => {
    console.log('Ws connected: ', !ws.isPaused);

    ws.on('message', async (rawMessage) => {
        try {
            controller.handleRequest(rawMessage, ws);
        } catch (error) {
            if (error instanceof ServerError) {
                console.log(error.message);
            }
        }
    });

    ws.on('close', () => {
        console.log(red + 'Client disconnected' + reset);
    });
});

wsServer.on('error', (error) => console.log(`[Web socket] message ${error}`));
wsServer.on('close', () => console.log(red + `[Web socket] server is closed` + reset));
