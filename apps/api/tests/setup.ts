import fs from "node:fs";
import path from "node:path";

process.env.NODE_ENV = "test";
process.env.DATABASE_URL = process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/solo_not_alone?schema=public";
process.env.REDIS_URL = process.env.REDIS_URL ?? "redis://localhost:6379";
process.env.JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET ?? "test-access-secret-123456";
process.env.JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET ?? "test-refresh-secret-123456";
process.env.JWT_ACCESS_EXPIRES_IN = process.env.JWT_ACCESS_EXPIRES_IN ?? "15m";
process.env.JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN ?? "7d";

const rootNodeModules = path.resolve(process.cwd(), "../../node_modules");
const prismaRuntimeDir = path.join(rootNodeModules, ".prisma");
const prismaClientShim = path.join(rootNodeModules, "@prisma/client/.prisma");

if (fs.existsSync(prismaRuntimeDir) && !fs.existsSync(prismaClientShim)) {
  fs.mkdirSync(path.dirname(prismaClientShim), { recursive: true });
  fs.symlinkSync(prismaRuntimeDir, prismaClientShim, "junction");
}
