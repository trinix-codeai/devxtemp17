import type { Request } from "express";

export function getUserId(req: Request): string {
  if (!req.user) {
    throw new Error("Authenticated user missing");
  }
  return req.user.id;
}