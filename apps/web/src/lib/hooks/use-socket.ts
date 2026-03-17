"use client";

import { useEffect } from "react";
import { getSocket } from "@/lib/api/socket";

export function useSocket(userId?: string): void {
  useEffect(() => {
    if (!userId) {
      return;
    }

    const socket = getSocket();
    socket.emit("user_connected", { userId });

    return () => {
      socket.emit("user_disconnected", { userId });
    };
  }, [userId]);
}