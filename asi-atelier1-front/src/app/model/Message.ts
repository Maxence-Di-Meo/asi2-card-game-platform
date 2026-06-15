interface IMessage {
  id: number;
  content: string;
  sender: number;
  sender_name: string;
  receiver_name: string;
  receiver: number;
  timestamp: string;
}

export default class Message implements IMessage {
  id: number;
  content: string;
  sender: number;
  sender_name: string;
  receiver_name: string;
  receiver: number;
  timestamp: string;

  constructor(data: IMessage) {
    this.id = 0;
    this.content = "";
    this.sender = 0;
    this.sender_name = "";
    this.receiver_name = "";
    this.receiver = 0;
    this.timestamp = "";

    Object.assign(this, data);
  }
}
