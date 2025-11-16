import { CellStatus, Position, Ship, Status } from '../types';

export function getShipsPosition(ship: Ship): Position[] {
    const shipCells: Position[] = [];
    const {
        position: { x: startX },
        position: { y: startY },
        direction,
        length,
    } = ship;

    for (let i = 0; i < length; i++) {
        let position: Position;
        if (direction) {
            const y = startY + i;
            position = { x: startX, y };
        } else {
            const x = startX + i;
            position = { x, y: startY };
        }
        shipCells.push(position);
    }

    return shipCells;
}

export function getShotShip(shot: Position, opponentShips: Position[][]): Position[] | undefined {
    return opponentShips.find((ship) =>
        ship.some((position) => position.x === shot.x && position.y === shot.y),
    );
}

export function createBoard(): CellStatus[][] {
    const size = 10;
    const field: CellStatus[][] = [];

    for (let i = 0; i < size; i++) {
        const arr = new Array(size).fill('untouched');
        field.push(arr);
    }

    return field;
}

export function changeCellStatus(status: Status, board: CellStatus[][], position: Position) {
    console.log({ position, status });
    const { x, y } = position;
    const row = board[y];
    if (!row) return;
    row.splice(x, 1, status);
}

export function isShipKilled(shotShip: Position[], board: CellStatus[][]): boolean {
    return shotShip.every((cell) => isCellShot(cell, board));
}

export function isCellShot(cell: Position, board: CellStatus[][]): boolean {
    const value = getCellValue(cell, board);
    if (!value) {
        return false;
    }
    return value === Status.Shot;
}

export function getCellValue(position: Position, board: CellStatus[][]): CellStatus | undefined {
    const { x, y } = position;
    return board[y]?.[x];
}

export function getNeighborCells(killedShip: Position[], board: CellStatus[][]): Position[] {
    const cellList: Position[] = [];
    if (killedShip.length > 0) {
        const firstCell = killedShip[0]!;
        const lastCell = killedShip[killedShip.length - 1]!;

        const startX = Math.max(firstCell.x - 1, 0);
        const lastX = Math.min(lastCell.x + 1, 9);
        const startY = Math.max(firstCell.y - 1, 0);
        const lastY = Math.min(lastCell.y + 1, 9);

        console.log({ startX, lastX, startY, lastY, firstCell, lastCell });
        for (let y = startY; y <= lastY; y++) {
            for (let x = startX; x <= lastX; x++) {
                const cell = { x, y };
                if (getCellValue(cell, board) === 'untouched') {
                    changeCellStatus(Status.Miss, board, cell);
                    cellList.push(cell);
                }
            }
        }
    }

    return cellList;
}

export function calcPosition(board: CellStatus[][]): Position {
    let position: Position;
    do {
        position = {
            x: Math.floor(Math.random() * 10),
            y: Math.floor(Math.random() * 10),
        };
    } while (getCellValue(position, board) !== 'untouched');
    return position;
}
