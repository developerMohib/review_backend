import { Router } from "express";
import {
  getAllUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserController,
} from "./user.controller.js";
import { authenticate } from "../../middlewares/authmiddleware.js";
import { requireRole } from "../../middlewares/requireRole.js";
import { Role } from "../../../generated/prisma/index.js";
const router = Router();

router.get("/", authenticate, requireRole(Role.admin), getAllUsersController);

router.get(
  "/:id",
  authenticate,
  requireRole(Role.student, Role.mentor, Role.admin),
  getUserByIdController,
);

router.patch(
  "/:id",
  authenticate,
  requireRole(Role.student, Role.mentor, Role.admin),
  updateUserController,
);

router.delete(
  "/:id",
  authenticate,
  requireRole(Role.admin),
  deleteUserController,
);
export const userRoutes = router;
