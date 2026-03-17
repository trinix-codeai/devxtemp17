import { Server } from "socket.io";
import type { Server as HttpServer } from "node:http";

type PresencePayload = {
  userId: string;
};

type MessagePayload = {
  connectionId: string;
  senderId: string;
  receiverId: string;
  content: string;
};

export function setupSocket(server: HttpServer): void {
  const io = new Server(server, {
    cors: {
      origin: ["http://localhost:3000", "https://solonotalone.com"],
      methods: ["GET", "POST"]
    }
  });

  io.on("connection", (socket) => {
    socket.on("user_connected", (payload: PresencePayload) => {
      socket.join(`user:${payload.userId}`);
      socket.broadcast.emit("user_online", payload);
    });

    socket.on("send_message", (payload: MessagePayload) => {
      io.to(`user:${payload.receiverId}`).emit("new_message", payload);
    });

    socket.on("typing_indicator", (payload: { receiverId: string; senderId: string }) => {
      io.to(`user:${payload.receiverId}`).emit("typing_indicator", payload);
    });

    socket.on("safety_checkin", (payload: { buddyId: string; userId: string }) => {
      io.to(`user:${payload.buddyId}`).emit("safety_checkin", payload);
    });

    socket.on("safety_alert", (payload: { buddyId: string; userId: string; message: string }) => {
      io.to(`user:${payload.buddyId}`).emit("safety_alert", payload);
    });

    socket.on("disconnect", () => {
      socket.broadcast.emit("user_disconnected", { socketId: socket.id });
    });
  });
}