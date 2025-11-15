import { RawData, WebSocket } from "ws";
import { Commands } from "./types";
import { cyan, magenta, reset } from "./colors";

export class Controller {
    private readonly userConnections = new Map<string, WebSocket>();

    handleRequest(rawMessage: RawData, ws: WebSocket): void {
        const message = JSON.parse(rawMessage.toString());
        console.log(magenta + "[WS<-] " + reset, message);

        switch (message.type) {
            case Commands.Reg:
                const { name } = JSON.parse(message.data);
                //TODO: isUserValid
                //TODO: does connection exist
                const isValid = true;

                if (isValid) {
                    const userId = "user-" + Math.floor(Math.random() * 100); // Simulated User ID

                    const output = {
                        type: Commands.Reg,
                        data: {
                            name,
                            index: userId,
                            error: false,
                            errorText: "",
                        },
                        id: 0,
                    };
                    this.send(output, ws);
                    this.userConnections.set(userId, ws);
                    console.log("userConnections", this.userConnections);
                } else {
                    const output = {
                        type: Commands.Reg,
                        data: {
                            name,
                            index: 0,
                            error: true,
                            errorText: "not valid user",
                        },
                        id: 0,
                    };
                    this.send(output, ws);
                }

                break;

            default:
                break;
        }
    }

    private send(output: any, ws: WebSocket): void {
        const dataStringified = JSON.stringify(output.data);
        const stringifiedOutput = JSON.stringify({ ...output, data: dataStringified });
        ws.send(stringifiedOutput);
        console.log(cyan + "[WS->] " + reset + stringifiedOutput);
    }
}
