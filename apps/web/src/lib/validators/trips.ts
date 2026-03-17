import { z } from "zod";

export const createTripSchema = z.object({
  destination: z.string().min(2),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  budget: z.enum(["BUDGET", "MODERATE", "LUXURY", "FLEXIBLE"]),
  flexibility: z.enum(["FIXED", "FLEXIBLE", "VERY_FLEXIBLE"]),
  travelStyle: z.array(z.string()).min(1)
});

export type CreateTripInput = z.infer<typeof createTripSchema>;