"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameService = void 0;
exports.GameService = {
    getShipsPosition(ship) {
        const shipCells = [];
        const { position: { x: startX }, position: { y: startY }, direction, length, } = ship;
        for (let i = 0; i < length; i++) {
            let position;
            if (direction) {
                const y = startY + i;
                position = { x: startX, y };
            }
            else {
                const x = startX + i;
                position = { x, y: startY };
            }
            shipCells.push(position);
        }
        return shipCells;
    },
};
