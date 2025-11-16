"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const colors_1 = require("./utils/colors");
const http_server_1 = require("./http_server");
require("./ws-server/ws");
const ws_1 = require("./ws-server/ws");
const HTTP_PORT = 8181;
console.log(`Start static http server on the ${HTTP_PORT} port!`);
http_server_1.httpServer.listen(HTTP_PORT);
process.on('SIGINT', () => {
    console.log('Received', colors_1.yellow + 'SIGINT' + colors_1.reset, 'shutting down...');
    ws_1.wsServer.clients.forEach((ws) => {
        try {
            if (ws.readyState === WebSocket.OPEN) {
                ws.close();
            }
        }
        catch (err) {
            console.error('Error closing client:', err);
        }
    });
    setTimeout(async () => {
        await new Promise((resolve) => ws_1.wsServer.close(resolve));
        console.log('WebSocket server closed');
        await new Promise((resolve) => http_server_1.httpServer.close(resolve));
        console.log('HTTP server closed');
        process.exit(0);
    }, 30);
});
