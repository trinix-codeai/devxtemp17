import passport from "passport";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import { env } from "./env.js";
import { prisma } from "../lib/prisma.js";

type JwtPayload = {
  sub: string;
  email: string;
};

passport.use(
  new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: env.JWT_ACCESS_SECRET,
      algorithms: ["HS256"]
    },
    async (payload: JwtPayload, done) => {
      try {
        const user = await prisma.user.findUnique({
          where: { id: payload.sub },
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            verificationLevel: true,
            safetyScore: true,
            isActive: true
          }
        });

        if (!user || !user.isActive) {
          done(null, false);
          return;
        }

        done(null, user);
      } catch (error) {
        done(error as Error, false);
      }
    }
  )
);

export default passport;