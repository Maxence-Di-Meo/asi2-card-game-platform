import UserDao from "../dao/UserDao.js";
import User from "../model/User.js";
import { getIo } from "../SocketServer.js";

const io = getIo();

io.on("connection", (socket) => {
  console.log("New connection:", socket.id);

  socket.on("new user", (uid) => {
    if (UserDao.getUser({ id: uid })) {
      console.log(`User ${uid} already connected`);
      return;
    }
    const user = new User({ id: uid, socket: socket });
    UserDao.addUser(user);
  });

  socket.on("disconnect", () => {
    const user = UserDao.getUser({ socket: socket });
    if (user) {
      UserDao.delUser(user.id);
      console.log(`User ${user.id} disconnected`);
    }
  });
});
