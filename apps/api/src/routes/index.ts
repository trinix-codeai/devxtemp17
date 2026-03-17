import { Router, type RequestHandler } from "express";
import { authRouter } from "../modules/auth/router.js";
import { userRouter } from "../modules/users/router.js";
import { tripRouter } from "../modules/trips/router.js";
import { connectionRouter } from "../modules/connections/router.js";
import { messageRouter } from "../modules/messages/router.js";
import { safetyRouter } from "../modules/safety/router.js";
import { diningRouter } from "../modules/dining/router.js";
import { reviewRouter } from "../modules/reviews/router.js";
import { notificationRouter } from "../modules/notifications/router.js";
import { webhookRouter } from "../modules/webhooks/router.js";

export function apiRouter(input: { authLimiter: RequestHandler; safetyLimiter: RequestHandler }): Router {
  const router = Router();

  router.use("/auth", input.authLimiter, authRouter);
  router.use("/users", userRouter);
  router.use("/trips", tripRouter);
  router.use("/connections", connectionRouter);
  router.use("/messages", messageRouter);
  router.use("/safety", input.safetyLimiter, safetyRouter);
  router.use("/dining", diningRouter);
  router.use("/reviews", reviewRouter);
  router.use("/notifications", notificationRouter);
  router.use("/webhooks", webhookRouter);

  return router;
}