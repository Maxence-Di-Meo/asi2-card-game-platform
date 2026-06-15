interface ICard {
  name: string;
  description: string;
  family: string;
  affinity: string;
  imgUrl: string;
  smallImgUrl: string;
  id: number;
  energy: number;
  hp: number;
  defence: number;
  attack: number;
  price: number;
  userId: number;
}

export default class CardModel implements ICard {
  name: string;
  description: string;
  family: string;
  affinity: string;
  imgUrl: string;
  smallImgUrl: string;
  id: number;
  energy: number;
  hp: number;
  defence: number;
  attack: number;
  price: number;
  userId: number;

  constructor(data: ICard) {
    this.name = "";
    this.description = "";
    this.family = "";
    this.affinity = "";
    this.imgUrl = "";
    this.smallImgUrl = "";
    this.id = 0;
    this.energy = 0;
    this.hp = 0;
    this.defence = 0;
    this.attack = 0;
    this.price = 0;
    this.userId = 0;

    Object.assign(this, data);
  }
}
