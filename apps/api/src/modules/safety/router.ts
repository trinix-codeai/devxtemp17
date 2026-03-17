import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { prisma } from "../../lib/prisma.js";
import { getUserId } from "../../lib/http.js";

const createBuddySchema = z.object({
  buddyId: z.string().min(1),
  tripId: z.string().optional(),
  checkInFrequency: z.number().int().positive().max(72).default(12)
});

const checkInSchema = z.object({
  location: z.record(z.unknown()).optional(),
  status: z.string().min(1).max(100)
});

const alertSchema = z.object({
  type: z.string().min(1),
  message: z.string().min(1)
});

const createContactSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(6),
  email: z.string().email().optional(),
  relationship: z.string().min(1)
});

const router = Router();

router.use(requireAuth);

router.get("/buddies", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const buddies = await prisma.safetyBuddy.findMany({
      where: { userId },
      include: {
        buddy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            profilePhoto: true,
            verificationLevel: true
          }
        },
        trip: {
          select: {
            id: true,
            destination: true,
            startDate: true,
            endDate: true
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    res.status(200).json({ buddies });
  } catch (error) {
    next(error);
  }
});

router.post("/buddies", validate({ body: createBuddySchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);

    const buddy = await prisma.safetyBuddy.create({
      data: {
        userId,
        buddyId: req.body.buddyId,
        tripId: req.body.tripId,
        checkInFrequency: req.body.checkInFrequency,
        nextCheckInDue: new Date(Date.now() + req.body.checkInFrequency * 60 * 60 * 1000)
      }
    });

    res.status(201).json(buddy);
  } catch (error) {
    next(error);
  }
});

router.put("/buddies/:id/check-in", validate({ body: checkInSchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const buddyId = String(req.params.id);
    const buddy = await prisma.safetyBuddy.findUnique({ where: { id: buddyId } });

    if (!buddy || buddy.userId !== userId) {
      res.status(404).json({ message: "Safety buddy not found" });
      return;
    }

    const updated = await prisma.safetyBuddy.update({
      where: { id: buddy.id },
      data: {
        lastCheckIn: new Date(),
        missedCheckIns: 0,
        status: "ACTIVE",
        nextCheckInDue: new Date(Date.now() + buddy.checkInFrequency * 60 * 60 * 1000)
      }
    });

    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
});

router.post("/buddies/:id/alert", validate({ body: alertSchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const buddyId = String(req.params.id);
    const buddy = await prisma.safetyBuddy.findUnique({ where: { id: buddyId } });

    if (!buddy || buddy.userId !== userId) {
      res.status(404).json({ message: "Safety buddy not found" });
      return;
    }

    await prisma.safetyBuddy.update({
      where: { id: buddy.id },
      data: { status: "ALERT_TRIGGERED" }
    });

    await prisma.notification.create({
      data: {
        userId: buddy.buddyId,
        type: "safety_alert",
        title: "Safety Alert Triggered",
        body: req.body.message,
        metadata: {
          type: req.body.type,
          fromUserId: userId,
          safetyBuddyId: buddy.id
        }
      }
    });

    res.status(202).json({ message: "Safety alert sent" });
  } catch (error) {
    next(error);
  }
});

router.get("/contacts", async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const contacts = await prisma.emergencyContact.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" }
    });

    res.status(200).json({ contacts });
  } catch (error) {
    next(error);
  }
});

router.post("/contacts", validate({ body: createContactSchema }), async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const contact = await prisma.emergencyContact.create({
      data: {
        userId,
        ...req.body
      }
    });

    res.status(201).json(contact);
  } catch (error) {
    next(error);
  }
});

router.get("/destination-info/:destination", async (req, res) => {
  res.status(200).json({
    safetyTips: [
      "Share your live location with at least one trusted contact.",
      "Use licensed transport at night.",
      "Keep digital copies of your identity documents."
    ],
    emergencyNumbers: {
      police: "112",
      ambulance: "112"
    },
    hospitals: [],
    travelAdvisories: {
      destination: req.params.destination,
      source: "placeholder"
    }
  });
});

export const safetyRouter = router;
