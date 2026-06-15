export default class Player {
  constructor(data) {
    this.id = 0;
    this.login = "";
    this.account = 0;
    this.cardList = [];
    this.socketId = undefined;
    this.actionPoints = 5;

    Object.assign(this, data);
  }
}
