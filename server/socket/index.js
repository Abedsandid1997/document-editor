import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import registerDocumentHandlers from "./documentHandlers.js";
import registerCommentHandlers from "./commentHandlers.js";

export const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: process.env.APP_URL || "http://localhost:3001",
      credentials: true,
    },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error("Authentication error"));

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded;
      console.log("Authenticated:", decoded.email || decoded.id);
      next();
    } catch (err) {
      console.log("Invalid token:", err.message);
      next(new Error("Authentication error"));
    }
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });

    socket.on("create", (room) => socket.join(room));

    registerDocumentHandlers(io, socket);
    registerCommentHandlers(io, socket);
  });

  return io;
};
