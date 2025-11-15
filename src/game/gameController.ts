import { sender } from '../sender';
import { Commands, To } from '../types';

export class GameController {
    constructor(
        private readonly id: string,
        private readonly playerList: [string, string],
    ) {}

    public start() {
        this.playerList.forEach((p) => {
            const message = sender.composeMessage(Commands.CreateGame, {
                data: this.id,
                idPlayer: p,
            });
            sender.send(message, To.Player, p);
        });
    }
}
