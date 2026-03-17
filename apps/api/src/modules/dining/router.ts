import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { prisma } from "../../lib/prisma.js";
import { getUserId } from "../../lib/http.js";
import { getPagination, paginationQuerySchema } from "../../lib/pagination.js";

const listEventsQuerySchema = paginationQuerySchema.extend({
  destination: z.string().optional(),
  date: z.string().datetime().optional(),
  cuisine: z.string().optional()
});

const createDiningEventSchema = z.object({
  destination: z.string().min(2),
  restaurant: z.record(z.unknown()),
  dateTime: z.string().datetime(),
  maxParticipants: z.number().int().min(2).max(20).default(8),
  cuisine: z.string().min(2),
  priceRange: z.string().min(1),
  notes: z.string().max(1000).optional()
});

const joinDiningSchema = z.object({
  dietaryRestrictions: z.string().optional()
});

const restaurantSearchQuerySchema = z.object({
  destination: z.string().min(2),
  cuisine: z.string().optional(),
  priceRange: z.string().optional()
});

const router = Router();

router.use(requireAuth);

router.get("/events", validate({ query: listEventsQuerySchema }), async (req, res, next) => {
  try {
    const query = listEventsQuerySchema.parse(req.query);
    const { skip, take } = getPagination(query);

    const where = {
      destination: query.destination
        ? { contains: query.destination, mode: "insensitive" as const }
        : undefined,
      cuisine: query.cuisine
        ? { contains: query.cuisine, mode: "insensitive" as const }
        : undefined,
      dateTime: query.date ? { gte: new Date(query.date) } : undefined,
      status: "OPEN" as const
    };

    const [events, total] = await Promise.all([
      prisma.diningEvent.findMany({
        where,
        skip,
        take,
        include: {
          host: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              verificationLevel: true
            }
          }
        },
        orderBy: { dateTime: "asc" }
      }),
      prisma.diningEvent.count({ where })
    ]);

    res.status(200).json({ events, total });
  } catch (error) {
    next(error);
  }
});

router.post("/events", validate({ body: createDiningEventSchema }), async (req, res, next) => {
  try {
    const hostId = getUserId(req);

    const event = await prisma.diningEvent.create({
      data: {
        hostId,
        destination: req.body.destination,
        restaurant: req.body.restaurant,
        dateTime: new Date(req.body.dateTime),
        maxParticipants: req.body.maxParticipants,
        cuisine: req.body.cuisine,
        priceRange: req.body.priceRange,
        notes: req.body.notes,
        participants: {
          create: {
            userId: hostId,
            status: "CONFIRMED"
          }
        }
      }
    });

    res.status(201).json(event);
  } catch (error) {
    next(error);
  }
});

router.get("/events/:id", async (req, res, next) => {
  try {
    const eventId = String(req.params.id);
    const event = await prisma.diningEvent.findUnique({
      where: { id: eventId },
      include: {
        host: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            profilePhoto: true,
            verificationLevel: true
          }
        },
        participants: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                profilePhoto: true
              }
            }
          }
        }
      }
    });

    if (!event) {
      res.status(404).json({ message: "Dining event not found" });
      return;
    }

    res.status(200).json(event);
  } catch (error) {
    next(error);
  }
});

router.post("/events/:id/join", validate({ body: joinDiningSchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const eventId = String(req.params.id);
    const event = await prisma.diningEvent.findUnique({ where: { id: eventId } });

    if (!event || event.status !== "OPEN") {
      res.status(404).json({ message: "Dining event not available" });
      return;
    }

    if (event.currentParticipants >= event.maxParticipants) {
      res.status(400).json({ message: "Dining event is full" });
      return;
    }

    const participant = await prisma.$transaction(async (transaction) => {
      const row = await transaction.diningParticipant.create({
        data: {
          diningEventId: event.id,
          userId,
          dietaryRestrictions: req.body.dietaryRestrictions,
          status: "CONFIRMED"
        }
      });

      await transaction.diningEvent.update({
        where: { id: event.id },
        data: {
          currentParticipants: { increment: 1 },
          status: event.currentParticipants + 1 >= event.maxParticipants ? "FULL" : "OPEN"
        }
      });

      return row;
    });

    res.status(201).json(participant);
  } catch (error) {
    next(error);
  }
});

router.post("/events/:id/cancel", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const eventId = String(req.params.id);
    const event = await prisma.diningEvent.findUnique({ where: { id: eventId } });

    if (!event || event.hostId !== userId) {
      res.status(404).json({ message: "Dining event not found" });
      return;
    }

    await prisma.diningEvent.update({
      where: { id: event.id },
      data: {
        status: "CANCELLED"
      }
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.get("/restaurants/search", validate({ query: restaurantSearchQuerySchema }), async (req, res) => {
  const query = restaurantSearchQuerySchema.parse(req.query);

  res.status(200).json({
    restaurants: [
      {
        id: "demo-1",
        name: "Community Table",
        destination: query.destination,
        cuisine: query.cuisine ?? "International",
        priceRange: query.priceRange ?? "$$",
        rating: 4.5
      }
    ]
  });
});

export const diningRouter = router;
