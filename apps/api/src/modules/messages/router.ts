import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { prisma } from "../../lib/prisma.js";
import { getUserId } from "../../lib/http.js";
import { getPagination, paginationQuerySchema } from "../../lib/pagination.js";

const listMessagesQuerySchema = paginationQuerySchema.extend({
  connectionId: z.string().min(1)
});

const createMessageSchema = z.object({
  receiverId: z.string().min(1),
  connectionId: z.string().min(1),
  content: z.string().min(1).max(4000),
  attachments: z.array(z.string()).optional()
});

const router = Router();

router.use(requireAuth);

router.get("/", validate({ query: listMessagesQuerySchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const query = listMessagesQuerySchema.parse(req.query);
    const { skip, take } = getPagination(query);

    const connection = await prisma.connection.findUnique({ where: { id: query.connectionId } });
    if (!connection || (connection.fromUserId !== userId && connection.toUserId !== userId)) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }

    const [messages, total] = await Promise.all([
      prisma.message.findMany({
        where: { connectionId: query.connectionId },
        skip,
        take,
        orderBy: { createdAt: "desc" }
      }),
      prisma.message.count({ where: { connectionId: query.connectionId } })
    ]);

    res.status(200).json({ messages, total });
  } catch (error) {
    next(error);
  }
});

router.get("/conversations", async (req, res, next) => {
  try {
    const userId = getUserId(req);

    const connections = await prisma.connection.findMany({
      where: {
        OR: [{ fromUserId: userId }, { toUserId: userId }],
        status: "ACCEPTED"
      },
      include: {
        messages: {
          orderBy: { createdAt: "desc" },
          take: 1
        },
        fromUser: {
          select: { id: true, firstName: true, lastName: true, profilePhoto: true }
        },
        toUser: {
          select: { id: true, firstName: true, lastName: true, profilePhoto: true }
        }
      },
      orderBy: { updatedAt: "desc" }
    });

    res.status(200).json({ conversations: connections });
  } catch (error) {
    next(error);
  }
});

router.post("/", validate({ body: createMessageSchema }), async (req, res, next) => {
  try {
    const senderId = getUserId(req);

    const connection = await prisma.connection.findUnique({ where: { id: req.body.connectionId } });
    if (!connection || connection.status !== "ACCEPTED") {
      res.status(400).json({ message: "Connection is not active" });
      return;
    }

    if (![connection.fromUserId, connection.toUserId].includes(senderId)) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }

    const message = await prisma.message.create({
      data: {
        senderId,
        receiverId: req.body.receiverId,
        connectionId: req.body.connectionId,
        content: req.body.content,
        attachments: req.body.attachments ?? []
      }
    });

    res.status(201).json(message);
  } catch (error) {
    next(error);
  }
});

router.put("/:id/read", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const messageId = String(req.params.id);
    const message = await prisma.message.findUnique({ where: { id: messageId } });
    if (!message || message.receiverId !== userId) {
      res.status(404).json({ message: "Message not found" });
      return;
    }

    await prisma.message.update({
      where: { id: message.id },
      data: { read: true, readAt: new Date() }
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const messageId = String(req.params.id);
    const message = await prisma.message.findUnique({ where: { id: messageId } });
    if (!message || message.senderId !== userId) {
      res.status(404).json({ message: "Message not found" });
      return;
    }

    await prisma.message.delete({ where: { id: message.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.get("/unread/count", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const count = await prisma.message.count({
      where: {
        receiverId: userId,
        read: false
      }
    });

    res.status(200).json({ count });
  } catch (error) {
    next(error);
  }
});

export const messageRouter = router;
