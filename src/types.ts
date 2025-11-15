export enum Commands {
    Reg = 'reg',
    CreateGame = 'create_game',
    AddShips = 'add_ships',
    StartGame = 'start_game',
    Turn = 'turn',
    Attack = 'attack',
    Finnish = 'finish',
    CreateRoom = 'create_room',
    UpdateRoom = 'update_room',
    AddToRoom = 'add_user_to_room',
    UpdateWinners = 'update_winners',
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
    Room = 'room',
    Player = 'player',
}
