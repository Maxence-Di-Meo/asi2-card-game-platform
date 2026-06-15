import UserDao from "../dao/UserDao.js";
import { convID } from "../utils/utils.js"; // Fonction pour construire les IDs de conversation
import Message from "../model/Message.js"; // Classe message
import { getIo } from "../SocketServer.js";
import fetch from 'node-fetch';

let messageList = [];
const apiUrl = "http://localhost:8080";

console.log("Chat server started...");

function saveMessages() {
  if (messageList.length > 0) {
    fetch(`${apiUrl}/savemessages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(messageList),
    })
      .then((res) => {
        if (res.ok) {
          console.log(`${messageList.length} Messages saved successfully.`);
        } else {
          console.error("Save failed:", res.status);
        }
      })
      .catch((err) => console.error("Error saving messages:", err));
    messageList.length = 0;
    messageList = [];
  }
}

const io = getIo();

io.on("connection", (socket) => {
  console.log("Connection in chat server:", socket.id);

  socket.on("message", (toid, msg) => {
    const message = new Message(
      msg.content,
      msg.sender,
      msg.receiver,
      msg.timestamp
    );

    console.log(`Message from ${msg.sender} to ${toid}: ${message.content}`);
    messageList.push(message);

    const recipient = UserDao.getUser({ id: toid });
    if (recipient) {
      recipient.socket.emit("new message", {
        ...message,
        sender_name: msg.sender_name,
        receiver_name: msg.receiver_name,
        id: msg.id,
      });
    } else {
      console.log(`User ${toid} is not connected.`);
    }
  });

  socket.on("history", (sender, receiver) => {
    console.log(`Fetching history for ${sender} and ${receiver}`);
    fetch(`${apiUrl}/getmessages?msgId=${convID(sender, receiver)}`)
      .then((res) => res.json())
      .then((data) => {
        socket.emit("history", data);
      })
      .catch((err) => console.error("Error fetching history:", err));
  });

  setInterval(saveMessages, 5000);
});
