interface IUser {
  id: number;
  login: string;
  pwd: string;
  account: number;
  lastName: string;
  surName: string;
  email: string;
  cardList: number[];
}

export default class User {
  id: number;
  login: string;
  pwd: string;
  account: number;
  lastName: string;
  surName: string;
  email: string;
  cardList: number[];

  constructor(data: IUser) {
    this.id = 0;
    this.login = "";
    this.pwd = "";
    this.account = 0;
    this.lastName = "";
    this.surName = "";
    this.email = "";
    this.cardList = [];

    Object.assign(this, data);
  }

  setCardList(cardList: number[]) {
    this.cardList = cardList;
  }
}
