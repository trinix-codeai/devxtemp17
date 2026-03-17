import type { NextFunction, Request, Response } from "express";

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (error && typeof error === "object" && "name" in error && error.name === "ZodError") {
    res.status(400).json({
      error: "ValidationError",
      message: "Invalid request payload",
      details: (error as { issues?: unknown }).issues ?? []
    });
    return;
  }

  console.error(error);
  res.status(500).json({
    error: "InternalServerError",
    message: "Something went wrong"
  });
}