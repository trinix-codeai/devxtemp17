import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { prisma } from "../../lib/prisma.js";
import { getUserId } from "../../lib/http.js";
import { getPagination, paginationQuerySchema } from "../../lib/pagination.js";

const listReviewsQuerySchema = paginationQuerySchema.extend({
  userId: z.string().optional()
});

const createReviewSchema = z.object({
  toUserId: z.string().min(1),
  tripId: z.string().optional(),
  diningEventId: z.string().optional(),
  rating: z.number().int().min(1).max(5),
  content: z.string().min(1).max(2000),
  tags: z.array(z.string()).default([]),
  photos: z.array(z.string()).optional()
});

const router = Router();

router.get("/", validate({ query: listReviewsQuerySchema }), async (req, res, next) => {
  try {
    const query = listReviewsQuerySchema.parse(req.query);
    const { skip, take } = getPagination(query);

    const where = {
      toUserId: query.userId
    };

    const [reviews, aggregate] = await Promise.all([
      prisma.review.findMany({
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
              profilePhoto: true
            }
          }
        }
      }),
      prisma.review.aggregate({ where, _avg: { rating: true } })
    ]);

    res.status(200).json({ reviews, average: aggregate._avg?.rating ?? 0 });
  } catch (error) {
    next(error);
  }
});

router.post("/", requireAuth, validate({ body: createReviewSchema }), async (req, res, next) => {
  try {
    const fromUserId = getUserId(req);

    if (fromUserId === req.body.toUserId) {
      res.status(400).json({ message: "Cannot review yourself" });
      return;
    }

    const review = await prisma.review.create({
      data: {
        fromUserId,
        toUserId: req.body.toUserId,
        tripId: req.body.tripId,
        diningEventId: req.body.diningEventId,
        rating: req.body.rating,
        content: req.body.content,
        tags: req.body.tags,
        photos: req.body.photos
      }
    });

    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
});

router.put("/:id/helpful", requireAuth, async (req, res, next) => {
  try {
    const reviewId = String(req.params.id);
    const review = await prisma.review.update({
      where: { id: reviewId },
      data: {
        helpful: {
          increment: 1
        }
      },
      select: {
        helpful: true
      }
    });

    res.status(200).json(review);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const reviewId = String(req.params.id);
    const review = await prisma.review.findUnique({ where: { id: reviewId } });

    if (!review || review.fromUserId !== userId) {
      res.status(404).json({ message: "Review not found" });
      return;
    }

    await prisma.review.delete({ where: { id: review.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export const reviewRouter = router;
