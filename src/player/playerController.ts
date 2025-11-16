import { ConnectionStorage, myStorage } from '../connectionStorage';
import { sender, Sender } from '../sender';
import { Commands, RegInput, RegOutput, To, WinnerOutput } from '../types';
import { playerService, PlayerService } from './playerService';
import { WebSocket } from 'ws';

export class PlayerController {
    constructor(
        private readonly storage: ConnectionStorage,
        private readonly playerService: PlayerService,
        private readonly sender: Sender,
    ) {}

    public async updateRegister(data: RegInput, ws: WebSocket): Promise<void> {
        const regOutput = await this.register(data);

        this.storage.syncConnection(regOutput.index);

        const outputMessage = this.sender.composeMessage(Commands.Reg, regOutput);
        this.storage.add(regOutput.index, ws);
        this.sender.sendToSocket(outputMessage, ws);
    }

    public async updateWinners(): Promise<void> {
        const winnersOutput = await this.getWinners();
        const winnersMessage = this.sender.composeMessage(Commands.UpdateWinners, winnersOutput);
        this.sender.send(winnersMessage, To.All);
    }

    public async addWinCount(id: string): Promise<void> {
        this.playerService.updateWins(id);
    }

    private async register(data: RegInput): Promise<RegOutput> {
        const toOutput: RegOutput = { name: '', index: '', error: false, errorText: '' };
        const player = await this.playerService.get(data.name);

        if (!player) {
            const newPlayer = await this.playerService.create(data);
            toOutput.name = newPlayer.name;
            toOutput.index = newPlayer.id;
            return toOutput;
        }

        if (!this.playerService.isValid(data, player)) {
            toOutput.error = true;
            toOutput.errorText = 'invalid combination of login and password';
            return toOutput;
        }

        toOutput.name = player.name;
        toOutput.index = player.id;

        return toOutput;
    }

    private async getWinners(): Promise<WinnerOutput> {
        const winners = await this.playerService.getAll();
        const toOutput: WinnerOutput = winners
            .map((winner) => ({
                name: winner.name,
                wins: winner.wins,
            }))
            .sort((a, b) => b.wins - a.wins);

        return toOutput;
    }
}

export const playerController = new PlayerController(myStorage, playerService, sender);
