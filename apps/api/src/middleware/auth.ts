import type { Request, Response, NextFunction } from "express";
import passport from "passport";

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  passport.authenticate("jwt", { session: false }, (error: unknown, user: Express.User | false) => {
    if (error) {
      next(error);
      return;
    }

    if (!user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    req.user = user;
    next();
  })(req, res, next);
}