import Player from "./Player";

interface IGame {
  players: Player[];
  currentTurn: number;
  log: string[];
}

export default class Game implements IGame {
  players: Player[];
  currentTurn: number;
  log: string[];

  constructor(data: IGame) {
    this.players = [];
    this.currentTurn = 0;
    this.log = [];

    Object.assign(this, data);
  }
}
