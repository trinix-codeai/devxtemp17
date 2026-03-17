import { Router } from "express";

const router = Router();

router.post("/stripe", async (_req, res) => {
  res.status(200).json({ received: true, provider: "stripe" });
});

router.post("/sendgrid", async (_req, res) => {
  res.status(200).json({ received: true, provider: "sendgrid" });
});

router.post("/twilio", async (_req, res) => {
  res.status(200).json({ received: true, provider: "twilio" });
});

router.post("/mapbox", async (_req, res) => {
  res.status(200).json({ received: true, provider: "mapbox" });
});

export const webhookRouter = router;
