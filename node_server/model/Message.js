import { convID } from "../utils/utils.js";

class Message {
  constructor(/*id,*/ content, sender, receiver, timestamp) {
    //this.id = id;
    this.msgId = convID(sender, receiver);
    this.content = content;
    this.sender = sender;
    this.receiver = receiver;
    this.timestamp = timestamp;
  }
}

export default Message;
