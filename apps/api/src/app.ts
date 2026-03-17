import "./config/load-env.js";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import passport from "./config/passport.js";
import { env } from "./config/env.js";
import { apiRouter } from "./routes/index.js";
import { errorHandler } from "./middleware/error-handler.js";
import { requestIdMiddleware } from "./middleware/request-id.js";

const app = express();

app.set("trust proxy", 1);

app.use(requestIdMiddleware);
app.use(helmet());
app.use(
  cors({
    origin: ["http://localhost:3000", "https://solonotalone.com"],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization", "x-request-id"]
  })
);

const publicLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false
});

const authLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false
});

const safetyLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false
});

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: false }));
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(passport.initialize());

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "solo-not-alone-api",
    timestamp: new Date().toISOString()
  });
});

app.use("/api/v1", publicLimiter, apiRouter({ authLimiter, safetyLimiter }));
app.use(errorHandler);

export { app };