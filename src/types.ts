export enum Commands {
    Reg = 'reg',
    CreateGame = 'create_game',
    AddShips = 'add_ships',
    StartGame = 'start_game',
    Turn = 'turn',
    Attack = 'attack',
    RandomAttack = 'randomAttack',
    Finnish = 'finish',
    CreateRoom = 'create_room',
    UpdateRoom = 'update_room',
    AddToRoom = 'add_user_to_room',
    UpdateWinners = 'update_winners',
    SinglePlay = 'single_play',
}

export interface Message<T> {
    type: Commands;
    data: T;
    id: 0;
}

export interface RegInput {
    name: string;
    password: string;
}

export interface LoggedInPlayer {
    name: string;
    index: string;
}

export interface RegOutput extends LoggedInPlayer {
    error: boolean;
    errorText: string;
}

export interface Winner {
    name: string;
    wins: number;
}

export type WinnerOutput = Array<Winner>;

export interface Room {
    roomId: string;
    roomUsers: LoggedInPlayer[];
}

export interface RoomIndex {
    indexRoom: string;
}

export enum To {
    All = 'all',
    Player = 'player',
}

export enum ShipType {
    Small = 'small',
    Medium = 'medium',
    Large = 'large',
    Huge = 'huge',
}

export enum Status {
    Miss = 'miss',
    Killed = 'killed',
    Shot = 'shot',
}

export type CellStatus = Status | 'untouched';

export interface Position {
    x: number;
    y: number;
}

export interface Ship {
    position: Position;
    direction: boolean;
    length: number;
    type: ShipType;
}

export interface GameInfo {
    gameId: string;
    indexPlayer: string;
}

export interface StartGame extends GameInfo {
    ships: Ship[];
}

export interface AttackInput extends GameInfo, Position {}

export interface AttackOutput {
    position: Position;
    currentPlayer: string;
    status: Status;
}
