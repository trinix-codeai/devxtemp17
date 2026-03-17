import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { prisma } from "../../lib/prisma.js";
import { getUserId } from "../../lib/http.js";
import { getPagination, paginationQuerySchema } from "../../lib/pagination.js";

const updateMeSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  dateOfBirth: z.string().datetime().optional(),
  gender: z.string().optional(),
  nationality: z.string().optional(),
  bio: z.string().max(1000).optional(),
  interests: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  travelStyle: z.record(z.unknown()).optional()
});

const userTripsQuerySchema = paginationQuerySchema.extend({
  status: z.enum(["UPCOMING", "ONGOING", "COMPLETED", "CANCELLED"]).optional()
});

const userSearchQuerySchema = z.object({
  destination: z.string().optional(),
  dates: z.string().optional(),
  interests: z.union([z.string(), z.array(z.string())]).optional()
});

const router = Router();

router.use(requireAuth);

router.get("/me", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        dateOfBirth: true,
        gender: true,
        nationality: true,
        profilePhoto: true,
        coverPhoto: true,
        bio: true,
        travelStyle: true,
        interests: true,
        languages: true,
        verificationLevel: true,
        safetyScore: true,
        lastActive: true,
        createdAt: true,
        updatedAt: true
      }
    });

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

router.put("/me", validate({ body: updateMeSchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        ...req.body,
        dateOfBirth: req.body.dateOfBirth ? new Date(req.body.dateOfBirth) : undefined,
        lastActive: new Date()
      }
    });

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

router.post("/me/photo", async (_req, res) => {
  res.status(501).json({
    message: "Photo upload endpoint stub. Integrate multipart parser and S3 upload service.",
    photoUrl: ""
  });
});

router.get("/search", validate({ query: userSearchQuerySchema }), async (req, res, next) => {
  try {
    const query = userSearchQuerySchema.parse(req.query);
    const interestsInput = query.interests;
    const interests = Array.isArray(interestsInput)
      ? interestsInput
      : typeof interestsInput === "string"
        ? interestsInput.split(",")
        : undefined;

    const matches = await prisma.user.findMany({
      where: {
        isActive: true,
        interests: interests?.length ? { hasSome: interests } : undefined,
        trips: query.destination
          ? {
              some: {
                destination: {
                  contains: query.destination,
                  mode: "insensitive"
                }
              }
            }
          : undefined
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        profilePhoto: true,
        interests: true,
        safetyScore: true,
        verificationLevel: true
      },
      take: 50
    });

    res.status(200).json({ matches });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const userIdParam = String(req.params.id);
    const user = await prisma.user.findUnique({
      where: { id: userIdParam },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        profilePhoto: true,
        coverPhoto: true,
        bio: true,
        interests: true,
        languages: true,
        verificationLevel: true,
        safetyScore: true,
        createdAt: true
      }
    });

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

router.get("/:id/trips", validate({ query: userTripsQuerySchema }), async (req, res, next) => {
  try {
    const userIdParam = String(req.params.id);
    const query = userTripsQuerySchema.parse(req.query);
    const { skip, take } = getPagination(query);

    const [trips, total] = await Promise.all([
      prisma.trip.findMany({
        where: {
          userId: userIdParam,
          status: query.status
        },
        skip,
        take,
        orderBy: { startDate: "asc" }
      }),
      prisma.trip.count({ where: { userId: userIdParam, status: query.status } })
    ]);

    res.status(200).json({ trips, total });
  } catch (error) {
    next(error);
  }
});

router.get("/:id/reviews", validate({ query: paginationQuerySchema }), async (req, res, next) => {
  try {
    const userIdParam = String(req.params.id);
    const query = paginationQuerySchema.parse(req.query);
    const { skip, take } = getPagination(query);

    const [reviews, aggregate, total] = await Promise.all([
      prisma.review.findMany({
        where: { toUserId: userIdParam },
        skip,
        take,
        orderBy: { createdAt: "desc" }
      }),
      prisma.review.aggregate({
        where: { toUserId: userIdParam },
        _avg: { rating: true }
      }),
      prisma.review.count({ where: { toUserId: userIdParam } })
    ]);

    res.status(200).json({
      reviews,
      average: aggregate._avg?.rating ?? 0,
      total
    });
  } catch (error) {
    next(error);
  }
});

export const userRouter = router;
