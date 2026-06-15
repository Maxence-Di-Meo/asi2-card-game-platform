import { io } from "socket.io-client";
const URL = "http://127.0.0.1:3000";

class SocketSing {
  private static instance: SocketSing | null = null;
  private socket = io(URL);

  private constructor() {
    console.log("SocketSing instance created");
  }

  public static getInstance(): SocketSing {
    if (this.instance === null) {
      this.instance = new SocketSing();
    }
    return this.instance;
  }

  public getSocket() {
    return this.socket;
  }
}

export default SocketSing;
