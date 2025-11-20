import { AI_NAME } from '../constants';
import { sender } from '../sender';
import { AttackOutput, CellStatus, Commands, Position, Ship, Status, To } from '../types';
import {
    calcPosition,
    changeCellStatus,
    createBoard,
    getCellValue,
    getNeighborCells,
    getShipsPosition,
    getShotShip,
    isShipKilled,
    locateShips,
} from './gameService';

export class GameController {
    public winner: string | null = null;
    private readonly playerData: { [player: string]: Position[][] } = {};
    private readonly boards: { [player: string]: CellStatus[][] } = {};
    private currentPlayer: string;
    private opponent: string;

    constructor(
        private readonly id: string,
        private readonly playerList: [string, string],
        private readonly aiMode: boolean,
    ) {
        const createMessage = this.playerList.map((p) => ({ idGame: this.id, idPlayer: p }));
        this.send(Commands.CreateGame, createMessage);
        const [player1, player2] = playerList;
        this.currentPlayer = Math.random() < 0.5 ? player1 : player2;
        this.opponent = this.currentPlayer === player1 ? player2 : player1;
    }

    public addPlayerData(id: string, shipInput: Ship[]): void {
        const ships = shipInput.map((ship) => getShipsPosition(ship));
        this.playerData[id] = ships;
        this.boards[id] = createBoard();
    }

    public start(): void {
        if (this.aiMode) {
            this.playerData[AI_NAME] = locateShips();
            this.boards[AI_NAME] = createBoard();
        }
        if (this.isReady()) {
            const startMessage = this.playerList.map((p) => ({
                data: this.playerData[p],
                currentPlayerIndex: p,
            }));
            this.send(Commands.StartGame, startMessage);
            this.send(Commands.Turn, {
                currentPlayer: this.currentPlayer,
            });
        }
        this.attackAI();
    }

    public attack(indexPlayer: string, position?: Position): void {
        if (indexPlayer === this.currentPlayer) {
            const opponentShips = this.playerData[this.opponent];
            const opponentBoard = this.boards[this.opponent];
            if (!opponentShips || !opponentBoard) {
                return;
            }
            const cell = position ?? calcPosition(opponentBoard);
            const cellValue = getCellValue(cell, opponentBoard);

            if (cellValue !== 'untouched') {
                return;
            }
            this.handleShot(indexPlayer, cell, opponentShips, opponentBoard);
            if (!this.winner) {
                this.send(Commands.Turn, {
                    currentPlayer: this.currentPlayer,
                });
            }
            this.attackAI();
        }
    }

    private attackAI(): void {
        if (this.aiMode && this.currentPlayer === AI_NAME && !this.winner) {
            setTimeout(() => this.attack(this.currentPlayer), 2000);
        }
    }

    private handleShot(
        indexPlayer: string,
        position: Position,
        opponentShips: Position[][],
        opponentBoard: CellStatus[][],
    ): void {
        let status: Status;
        const shotShip = getShotShip(position, opponentShips);
        if (!shotShip) {
            status = Status.Miss;
            changeCellStatus(status, opponentBoard, position);
            const attackFeedback: AttackOutput = {
                position,
                currentPlayer: indexPlayer,
                status,
            };
            this.send(Commands.Attack, attackFeedback);
        } else {
            status = Status.Shot;
            changeCellStatus(status, opponentBoard, position);
            if (isShipKilled(shotShip, opponentBoard)) {
                status = Status.Killed;
                shotShip.forEach((cell) => changeCellStatus(status, opponentBoard, cell));
                const neighborCells = getNeighborCells(shotShip, opponentBoard);

                shotShip.forEach((position) => {
                    const attackFeedback: AttackOutput = {
                        position,
                        currentPlayer: indexPlayer,
                        status,
                    };
                    this.send(Commands.Attack, attackFeedback);
                });

                neighborCells.forEach((position) => {
                    const attackFeedback: AttackOutput = {
                        position,
                        currentPlayer: indexPlayer,
                        status: Status.Miss,
                    };
                    this.send(Commands.Attack, attackFeedback);
                });
                this.handleEnd(shotShip, opponentShips, indexPlayer);
            } else {
                const attackFeedback: AttackOutput = {
                    position,
                    currentPlayer: indexPlayer,
                    status,
                };
                this.send(Commands.Attack, attackFeedback);
            }
        }

        if (status === Status.Miss) {
            this.switchTurns();
        }
    }

    private handleEnd(shotShip: Position[], opponentShips: Position[][], indexPlayer: string) {
        const index = opponentShips.findIndex((ship) => ship === shotShip);
        if (index !== -1) {
            opponentShips.splice(index, 1);
        }

        if (opponentShips.length === 0) {
            this.winner = indexPlayer;
            const winner = {
                winPlayer: indexPlayer,
            };
            this.send(Commands.Finnish, winner);
            return;
        }
    }

    private isReady(): boolean {
        return Object.values(this.playerData).length === 2;
    }

    private switchTurns(): void {
        const nextPlayer = this.opponent;
        this.opponent = this.currentPlayer;
        this.currentPlayer = nextPlayer;
    }

    private send<T>(command: Commands, data: T | T[]): void {
        if (this.aiMode) {
            const [player] = this.playerList;
            const toSend = Array.isArray(data) ? data[0] : data;
            const message = sender.composeMessage(command, toSend);
            sender.send(message, To.Player, player);
        } else {
            this.playerList.forEach((p, i) => {
                const toSend = Array.isArray(data) ? data[i] : data;

                const message = sender.composeMessage(command, toSend);
                sender.send(message, To.Player, p);
            });
        }
    }
}
