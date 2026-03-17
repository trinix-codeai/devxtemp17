import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { prisma } from "../../lib/prisma.js";
import { getUserId } from "../../lib/http.js";
import { getPagination, paginationQuerySchema } from "../../lib/pagination.js";

const listConnectionsQuerySchema = paginationQuerySchema.extend({
  status: z.enum(["PENDING", "ACCEPTED", "REJECTED", "BLOCKED", "EXPIRED"]).optional()
});

const createConnectionSchema = z.object({
  toUserId: z.string().min(1),
  message: z.string().max(500).optional(),
  tripId: z.string().optional()
});

const router = Router();

router.use(requireAuth);

router.get("/", validate({ query: listConnectionsQuerySchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const query = listConnectionsQuerySchema.parse(req.query);
    const { skip, take } = getPagination(query);

    const where = {
      OR: [{ fromUserId: userId }, { toUserId: userId }],
      status: query.status
    };

    const [connections, total] = await Promise.all([
      prisma.connection.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: {
          fromUser: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              profilePhoto: true,
              verificationLevel: true
            }
          },
          toUser: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              profilePhoto: true,
              verificationLevel: true
            }
          }
        }
      }),
      prisma.connection.count({ where })
    ]);

    res.status(200).json({ connections, total });
  } catch (error) {
    next(error);
  }
});

router.get("/pending", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const connections = await prisma.connection.findMany({
      where: { toUserId: userId, status: "PENDING" },
      orderBy: { createdAt: "desc" }
    });

    res.status(200).json({ connections });
  } catch (error) {
    next(error);
  }
});

router.post("/", validate({ body: createConnectionSchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);

    if (userId === req.body.toUserId) {
      res.status(400).json({ message: "Cannot connect with yourself" });
      return;
    }

    const connection = await prisma.connection.create({
      data: {
        fromUserId: userId,
        toUserId: req.body.toUserId,
        status: "PENDING",
        matchScore: 0.8,
        matchDetails: {
          source: "trip_overlap",
          tripId: req.body.tripId,
          message: req.body.message
        },
        initiatedBy: userId
      }
    });

    res.status(201).json(connection);
  } catch (error) {
    next(error);
  }
});

router.put("/:id/accept", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const connectionId = String(req.params.id);
    const connection = await prisma.connection.findUnique({ where: { id: connectionId } });
    if (!connection || connection.toUserId !== userId) {
      res.status(404).json({ message: "Connection not found" });
      return;
    }

    const updated = await prisma.connection.update({
      where: { id: connection.id },
      data: {
        status: "ACCEPTED",
        respondedAt: new Date()
      }
    });

    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
});

router.put("/:id/reject", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const connectionId = String(req.params.id);
    const connection = await prisma.connection.findUnique({ where: { id: connectionId } });
    if (!connection || connection.toUserId !== userId) {
      res.status(404).json({ message: "Connection not found" });
      return;
    }

    const updated = await prisma.connection.update({
      where: { id: connection.id },
      data: {
        status: "REJECTED",
        respondedAt: new Date()
      }
    });

    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const connectionId = String(req.params.id);
    const connection = await prisma.connection.findUnique({ where: { id: connectionId } });

    if (!connection || (connection.fromUserId !== userId && connection.toUserId !== userId)) {
      res.status(404).json({ message: "Connection not found" });
      return;
    }

    await prisma.connection.delete({ where: { id: connection.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export const connectionRouter = router;
