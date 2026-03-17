import type { VerificationLevel } from "@prisma/client";

declare global {
  namespace Express {
    interface User {
      id: string;
      email: string;
      firstName: string;
      lastName: string;
      verificationLevel: VerificationLevel;
      safetyScore: number;
      isActive: boolean;
    }
  }
}

export {};