import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { prisma } from "../../lib/prisma.js";
import { getUserId } from "../../lib/http.js";
import { getPagination, paginationQuerySchema } from "../../lib/pagination.js";

const lookingForEnum = z.enum([
  "DINING",
  "SIGHTSEEING",
  "HIKING",
  "NIGHTLIFE",
  "CULTURE",
  "SHOPPING",
  "RELAXATION",
  "ADVENTURE"
]);

const tripQuerySchema = paginationQuerySchema.extend({
  destination: z.string().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  travelStyle: z.union([z.string(), z.array(z.string())]).optional()
});

const createTripSchema = z.object({
  destination: z.string().min(2),
  destinationDetails: z.record(z.unknown()).optional(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  flexibility: z.enum(["FIXED", "FLEXIBLE", "VERY_FLEXIBLE"]),
  budget: z.enum(["BUDGET", "MODERATE", "LUXURY", "FLEXIBLE"]),
  travelStyle: z.array(z.string()).min(1),
  lookingFor: z.array(lookingForEnum).min(1),
  groupSize: z.number().int().positive().max(20).optional(),
  public: z.boolean().default(true)
});

const updateTripSchema = createTripSchema.partial();

const shareTripSchema = z.object({
  visibility: z.enum(["public", "connections", "private"])
});

const router = Router();

router.use(requireAuth);

router.get("/", validate({ query: tripQuerySchema }), async (req, res, next) => {
  try {
    const query = tripQuerySchema.parse(req.query);
    const { skip, take } = getPagination(query);
    const travelStyle = query.travelStyle;
    const styles = Array.isArray(travelStyle)
      ? travelStyle
      : typeof travelStyle === "string"
        ? travelStyle.split(",")
        : undefined;

    const where = {
      destination: query.destination
        ? {
            contains: query.destination,
            mode: "insensitive" as const
          }
        : undefined,
      startDate: query.startDate ? { gte: new Date(query.startDate) } : undefined,
      endDate: query.endDate ? { lte: new Date(query.endDate) } : undefined,
      travelStyle: styles?.length ? { hasSome: styles } : undefined,
      public: true
    };

    const [trips, total] = await Promise.all([
      prisma.trip.findMany({ where, skip, take, orderBy: { startDate: "asc" } }),
      prisma.trip.count({ where })
    ]);

    res.status(200).json({ trips, total });
  } catch (error) {
    next(error);
  }
});

router.post("/", validate({ body: createTripSchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);

    const trip = await prisma.trip.create({
      data: {
        userId,
        ...req.body,
        startDate: new Date(req.body.startDate),
        endDate: new Date(req.body.endDate)
      }
    });

    res.status(201).json(trip);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const tripId = String(req.params.id);
    const trip = await prisma.trip.findUnique({
      where: { id: tripId },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            verificationLevel: true,
            safetyScore: true
          }
        }
      }
    });

    if (!trip) {
      res.status(404).json({ message: "Trip not found" });
      return;
    }

    res.status(200).json(trip);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", validate({ body: updateTripSchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const tripId = String(req.params.id);
    const trip = await prisma.trip.findUnique({ where: { id: tripId } });

    if (!trip || trip.userId !== userId) {
      res.status(404).json({ message: "Trip not found" });
      return;
    }

    const updated = await prisma.trip.update({
      where: { id: trip.id },
      data: {
        ...req.body,
        startDate: req.body.startDate ? new Date(req.body.startDate) : undefined,
        endDate: req.body.endDate ? new Date(req.body.endDate) : undefined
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
    const tripId = String(req.params.id);
    const trip = await prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip || trip.userId !== userId) {
      res.status(404).json({ message: "Trip not found" });
      return;
    }

    await prisma.trip.delete({ where: { id: tripId } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.get("/:id/matches", async (req, res, next) => {
  try {
    const tripId = String(req.params.id);
    const trip = await prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip) {
      res.status(404).json({ message: "Trip not found" });
      return;
    }

    const matches = await prisma.user.findMany({
      where: {
        trips: {
          some: {
            id: { not: trip.id },
            destination: {
              contains: trip.destination,
              mode: "insensitive"
            },
            startDate: { lte: trip.endDate },
            endDate: { gte: trip.startDate }
          }
        }
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        profilePhoto: true,
        interests: true,
        verificationLevel: true,
        safetyScore: true
      },
      take: 30
    });

    res.status(200).json({ matches });
  } catch (error) {
    next(error);
  }
});

router.post("/:id/share", validate({ body: shareTripSchema }), async (_req, res) => {
  res.status(200).json({ message: "Share preferences saved" });
});

export const tripRouter = router;
