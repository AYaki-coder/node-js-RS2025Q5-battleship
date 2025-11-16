"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShipType = exports.To = exports.Commands = void 0;
var Commands;
(function (Commands) {
    Commands["Reg"] = "reg";
    Commands["CreateGame"] = "create_game";
    Commands["AddShips"] = "add_ships";
    Commands["StartGame"] = "start_game";
    Commands["Turn"] = "turn";
    Commands["Attack"] = "attack";
    Commands["Finnish"] = "finish";
    Commands["CreateRoom"] = "create_room";
    Commands["UpdateRoom"] = "update_room";
    Commands["AddToRoom"] = "add_user_to_room";
    Commands["UpdateWinners"] = "update_winners";
})(Commands || (exports.Commands = Commands = {}));
var To;
(function (To) {
    To["All"] = "all";
    To["Room"] = "room";
    To["Player"] = "player";
})(To || (exports.To = To = {}));
var ShipType;
(function (ShipType) {
    ShipType["Small"] = "small";
    ShipType["Medium"] = "medium";
    ShipType["Large"] = "large";
    ShipType["Huge"] = "huge";
})(ShipType || (exports.ShipType = ShipType = {}));
