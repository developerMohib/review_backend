import { Router } from "express";
import {
  createSubmissionController,
  getAllSubmissionsController,
  getMySubmissionsController,
  getSubmissionByIdController,
  updateSubmissionStatusController,
} from "./submission.controller";
import {
  authenticate,
} from "../../middlewares/authmiddleware";
import { requireRole } from "../../middlewares/requireRole";
import { Role } from "../../../generated/prisma";

const router = Router();

router.post(
  "/",
  authenticate,
  requireRole(Role.student),
  createSubmissionController,
);
router.get(
  "/my",
  authenticate,
  requireRole(Role.student),
  getMySubmissionsController,
);
router.get(
  "/all",
  authenticate,
  requireRole(Role.mentor, Role.admin),
  getAllSubmissionsController,
);
router.get(
  "/:id",
  authenticate,
  requireRole(Role.student, Role.mentor, Role.admin),
  getSubmissionByIdController,
);
router.patch(
  "/update/:id",
  authenticate,
  requireRole(Role.mentor, Role.admin),
  updateSubmissionStatusController,
);

export const submissionRoutes = router;
