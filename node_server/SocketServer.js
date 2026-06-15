import { Server } from "socket.io";

let io = null;

function initializeIo(server) {
  if (!io) {
    io = new Server(server, {
      cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
      },
    });
  }
  return io;
}

function getIo() {
  if (!io) {
    throw new Error("Socket.io is not initialized! Call initializeIo first.");
  }
  return io;
}

export { initializeIo, getIo };