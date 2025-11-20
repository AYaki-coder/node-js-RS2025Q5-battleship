import { reset, yellow } from './utils/colors';
import { httpServer } from './http_server';
import './ws-server/ws';
import { wsServer } from './ws-server/ws';

const HTTP_PORT = 8181;

console.log(`Start static http server on the ${HTTP_PORT} port!`);
httpServer.listen(HTTP_PORT);

process.on('SIGINT', () => {
    console.log('Received', yellow + 'SIGINT' + reset, 'shutting down...');
    wsServer.clients.forEach((ws) => {
        try {
            if (ws.readyState === WebSocket.OPEN) {
                ws.close();
            }
        } catch (err) {
            console.error('Error closing client:', err);
        }
    });

    setTimeout(async () => {
        await new Promise((resolve) => wsServer.close(resolve));
        console.log('WebSocket server closed');
        await new Promise((resolve) => httpServer.close(resolve));
        console.log('HTTP server closed');
        process.exit(0);
    }, 30);
});
