export enum Commands {
    Reg = 'reg',
    CreateGame = 'create_game',
    StartGame = 'start_game',
    Turn = 'turn',
    Attack = 'attack',
    Finnish = 'finish',
    CreateRoom = 'create_room',
    UpdateRoom = 'update_room',
    UpdateWinners = 'update_winners',
}

export interface Player {
    id: string;
    name: string;
    password: string;
    wins: number;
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

export interface RegOutput {
    name: string;
    index: string;
    error: boolean;
    errorText: string;
}

export interface Winner {
    name: string;
    wins: number;
}

export type WinnerOutput = Array<Winner>;
