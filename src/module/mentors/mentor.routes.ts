import { Router } from "express";
import {
  getAllMentorsController,
  getMentorByIdController,
  createMentorController,
  updateMentorController,
  deleteMentorController,
} from "./mentor.controller.js";
import { authenticate } from "../../middlewares/authmiddleware.js";
import { requireRole } from "../../middlewares/requireRole.js";
import { Role } from "../../../generated/prisma/index.js";
const router = Router();

router.use(authenticate);

router.get("/", getAllMentorsController);
router.get("/:id", getMentorByIdController);
router.post("/", createMentorController);
router.patch(
  "/:id",
  requireRole(Role.student, Role.mentor, Role.admin),
  updateMentorController,
);
router.delete("/:id", requireRole(Role.admin), deleteMentorController);

export const mentorRoutes = router;