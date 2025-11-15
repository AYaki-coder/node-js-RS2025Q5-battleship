import { RegInput, RegOutput, WinnerOutput } from '../types';
import { playerService, PlayerService } from './playerService';

export class PlayerController {
    constructor(private readonly playerService: PlayerService) {}

    public async getWinners(): Promise<WinnerOutput> {
        const winners = await this.playerService.getAll();
        const toOutput: WinnerOutput = winners
            .map((winner) => ({
                name: winner.name,
                wins: winner.wins,
            }))
            .sort((a, b) => b.wins - a.wins);

        return toOutput;
    }

    public async register(data: RegInput): Promise<RegOutput> {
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
}

export const playerController = new PlayerController(playerService);
