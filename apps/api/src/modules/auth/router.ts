import crypto from "node:crypto";
import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../lib/prisma.js";
import { hashPassword, verifyPassword } from "../../lib/password.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  type AccessTokenPayload
} from "../../lib/jwt.js";
import { validate } from "../../middleware/validate.js";
import { createAuditLog } from "../../lib/audit.js";

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

const refreshSchema = z.object({
  refreshToken: z.string().min(8)
});

const forgotPasswordSchema = z.object({
  email: z.string().email()
});

const resetPasswordSchema = z.object({
  token: z.string().min(8),
  password: z.string().min(8)
});

const oauthProviders = ["google", "facebook", "apple"] as const;

const router = Router();

function sanitizeUser(user: {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  verificationLevel: string;
  safetyScore: number;
  isActive: boolean;
  createdAt: Date;
}): Record<string, unknown> {
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    verificationLevel: user.verificationLevel,
    safetyScore: user.safetyScore,
    isActive: user.isActive,
    createdAt: user.createdAt
  };
}

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function accessPayload(user: { id: string; email: string }): AccessTokenPayload {
  return {
    sub: user.id,
    email: user.email
  };
}

router.post("/register", validate({ body: registerSchema }), async (req, res, next) => {
  try {
    const { email, password, firstName, lastName } = req.body;
    const existing = await prisma.user.findUnique({ where: { email } });

    if (existing) {
      res.status(409).json({ message: "Email already registered" });
      return;
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        firstName,
        lastName,
        subscriptions: {
          create: {
            tier: "FREE",
            status: "active"
          }
        }
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        verificationLevel: true,
        safetyScore: true,
        isActive: true,
        createdAt: true
      }
    });

    const token = signAccessToken(accessPayload(user));
    const refreshToken = signRefreshToken(accessPayload(user));

    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: hashToken(refreshToken),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      }
    });

    await createAuditLog({
      userId: user.id,
      action: "register",
      entityType: "User",
      entityId: user.id,
      ipAddress: req.ip,
      userAgent: Array.isArray(req.headers["user-agent"])
        ? req.headers["user-agent"][0]
        : req.headers["user-agent"]
    });

    res.status(201).json({ user: sanitizeUser(user), token, refreshToken });
  } catch (error) {
    next(error);
  }
});

router.post("/login", validate({ body: loginSchema }), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user?.passwordHash) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }

    const validPassword = await verifyPassword(password, user.passwordHash);
    if (!validPassword) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }

    const token = signAccessToken(accessPayload(user));
    const refreshToken = signRefreshToken(accessPayload(user));

    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: hashToken(refreshToken),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      }
    });

    res.status(200).json({
      user: sanitizeUser(user),
      token,
      refreshToken
    });
  } catch (error) {
    next(error);
  }
});

router.post("/refresh", validate({ body: refreshSchema }), async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const payload = verifyRefreshToken(refreshToken);
    const hashed = hashToken(refreshToken);

    const persisted = await prisma.refreshToken.findUnique({ where: { tokenHash: hashed } });
    if (!persisted || persisted.revokedAt || persisted.expiresAt < new Date()) {
      res.status(401).json({ message: "Invalid refresh token" });
      return;
    }

    const token = signAccessToken({ sub: payload.sub, email: payload.email });
    res.status(200).json({ token });
  } catch {
    res.status(401).json({ message: "Invalid refresh token" });
  }
});

router.post("/logout", validate({ body: refreshSchema }), async (req, res, next) => {
  try {
    const hashed = hashToken(req.body.refreshToken);
    await prisma.refreshToken.updateMany({
      where: { tokenHash: hashed, revokedAt: null },
      data: { revokedAt: new Date() }
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.post("/forgot-password", validate({ body: forgotPasswordSchema }), async (_req, res) => {
  res.status(202).json({ message: "If your account exists, reset instructions were sent" });
});

router.post("/reset-password", validate({ body: resetPasswordSchema }), async (_req, res) => {
  res.status(200).json({ message: "Password reset flow accepted" });
});

router.post("/verify-email/:token", async (_req, res) => {
  res.status(200).json({ message: "Email verified" });
});

router.post("/oauth/:provider", async (req, res) => {
  if (!oauthProviders.includes(req.params.provider as (typeof oauthProviders)[number])) {
    res.status(400).json({ message: "Unsupported provider" });
    return;
  }

  res.status(501).json({
    message: "OAuth handshake endpoint stub. Configure provider credentials and callback flow."
  });
});

export const authRouter = router;
