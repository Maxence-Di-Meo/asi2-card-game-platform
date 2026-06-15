export class Card {
    constructor(data) {
      this.id = 0;
      this.name = '';
      this.description = '';
      this.family = '';
      this.affinity = '';
      this.imgUrl = '';
      this.smallImgUrl = '';
      this.energy = 0;
      this.hp = 0;
      this.defence = 0;
      this.attack = 0;
      this.price = 0;
      this.userId = 0;
  
      // Assigner les propriétés fournies dans l'objet `data` à l'instance
      Object.assign(this, data);
    }
  
    isDestroyed() {
      return this.hp <= 0;
    }
  }