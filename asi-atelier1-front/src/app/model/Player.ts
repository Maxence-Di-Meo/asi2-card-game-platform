interface IPlayer {
  id: number;
  login: string;
  account: number;
  cardList: number[];
  actionPoints: number;
}

export default class Player {
  id: number;
  login: string;
  account: number;
  cardList: number[];
  actionPoints: number;

  constructor(data: IPlayer) {
    this.id = 0;
    this.login = "";
    this.account = 0;
    this.cardList = [];
    this.actionPoints = 5;

    Object.assign(this, data);
  }
}
