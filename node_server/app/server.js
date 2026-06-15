import http from "http";
import { initializeIo } from "../SocketServer.js";

const server = http.createServer();
initializeIo(server);

server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");

  import("./userApp.js").then(() => console.log("UserApp loaded"));
  import("./chatApp.js").then(() => console.log("ChatApp loaded"));
  import("./gameApp.js").then(() => console.log("GameApp loaded"));
});
