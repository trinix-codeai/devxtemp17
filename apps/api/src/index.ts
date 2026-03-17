import { createServer } from "node:http";
import { app } from "./app.js";
import { env } from "./config/env.js";
import { redis } from "./lib/redis.js";
import { setupSocket } from "./socket/index.js";

async function bootstrap(): Promise<void> {
  try {
    if (!redis.isOpen) {
      await redis.connect();
    }
  } catch (error) {
    console.warn("[redis] startup skipped", error);
  }

  const server = createServer(app);
  setupSocket(server);

  server.listen(env.PORT, () => {
    console.log(`[api] listening on http://localhost:${env.PORT}`);
  });
}

bootstrap().catch((error) => {
  console.error("failed to bootstrap API", error);
  process.exit(1);
});