import { blue, red } from "../colors";
import { WebSocket, WebSocketServer } from "ws";
import { Controller } from "../controller";

const PORT = 3000;
const wsServer = new WebSocketServer({ port: PORT });

const controller = new Controller();

wsServer.on("listening", () => console.log(blue + `WebSocketServer start listening on port`, PORT));
wsServer.on("open", () => console.log(blue + `Web socket server works on`, PORT));

wsServer.on("connection", (ws: WebSocket): void => {
    console.log("Ws connected: ", !ws.isPaused);

    ws.on("message", async (rawMessage) => {
        controller.handleRequest(rawMessage, ws);
    });

    ws.on("close", () => {
        console.log(red + "Client disconnected");
    });
});

wsServer.on("error", (error) => console.log(`[Web socket] message ${error}`));
wsServer.on("close", () => console.log(red + `[Web socket] server is closed`));
