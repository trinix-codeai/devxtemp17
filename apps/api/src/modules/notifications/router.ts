import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { prisma } from "../../lib/prisma.js";
import { getUserId } from "../../lib/http.js";
import { getPagination, paginationQuerySchema } from "../../lib/pagination.js";

const notificationQuerySchema = paginationQuerySchema.extend({
  unreadOnly: z
    .union([z.boolean(), z.string().transform((value) => value === "true")])
    .optional()
});

const router = Router();

router.use(requireAuth);

router.get("/", validate({ query: notificationQuerySchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const query = notificationQuerySchema.parse(req.query);
    const { skip, take } = getPagination(query);

    const unreadOnly = query.unreadOnly === true;

    const where = {
      userId,
      read: unreadOnly ? false : undefined
    };

    const [notifications, unreadCount] = await Promise.all([
      prisma.notification.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" }
      }),
      prisma.notification.count({
        where: {
          userId,
          read: false
        }
      })
    ]);

    res.status(200).json({ notifications, unreadCount });
  } catch (error) {
    next(error);
  }
});

router.put("/:id/read", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const notificationId = String(req.params.id);
    const notification = await prisma.notification.findUnique({ where: { id: notificationId } });

    if (!notification || notification.userId !== userId) {
      res.status(404).json({ message: "Notification not found" });
      return;
    }

    await prisma.notification.update({
      where: { id: notification.id },
      data: { read: true }
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.put("/read-all", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    await prisma.notification.updateMany({
      where: { userId, read: false },
      data: { read: true }
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const notificationId = String(req.params.id);
    const notification = await prisma.notification.findUnique({ where: { id: notificationId } });

    if (!notification || notification.userId !== userId) {
      res.status(404).json({ message: "Notification not found" });
      return;
    }

    await prisma.notification.delete({ where: { id: notification.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export const notificationRouter = router;
