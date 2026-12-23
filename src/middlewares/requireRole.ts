import type { NextFunction, Response } from "express";
import { Role } from "../../generated/prisma";
import { AppError } from "../utils/AppError";
import type { AuthRequest } from "./authmiddleware";

export const requireRole =
  (...allowedRoles: Role[]) =>
  (req: AuthRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(new AppError("Authentication required. Please log in.", 401));
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      next(
        new AppError(
          "You do not have permission to access this resource.",
          403,
        ),
      );
      return;
    }

    next();
  };
