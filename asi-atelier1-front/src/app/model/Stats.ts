interface IStats {
  id: number;
  url: string;
  date: string;
  card: number;
}

export default class Stats implements IStats {
  id: number;
  url: string;
  date: string;
  card: number;

  constructor(data: IStats) {
    this.id = 0;
    this.url = "";
    this.date = "";
    this.card = 0;

    Object.assign(this, data);
  }
}
