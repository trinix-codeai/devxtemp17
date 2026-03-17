import bcrypt from "bcryptjs";
import { PrismaClient, VerificationLevel } from "@prisma/client";

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const passwordHash = await bcrypt.hash("Password123!", 12);

  await prisma.user.upsert({
    where: { email: "demo@solonotalone.com" },
    update: {},
    create: {
      email: "demo@solonotalone.com",
      passwordHash,
      firstName: "Demo",
      lastName: "Traveler",
      verificationLevel: VerificationLevel.EMAIL,
      interests: ["hiking", "culture", "food"],
      languages: ["English"]
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });