import type { Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import {
  createSubmissionService,
  getAllSubmissionsService,
  getMySubmissionsService,
  getSubmissionByIdService,
  updateSubmissionStatusService,
} from "./submission.service";
import { createSubmissionSchema } from "./submission.validation";
import type { AuthRequest } from "../../middlewares/authmiddleware";
import { Role, SubmissionStatus } from "../../../generated/prisma";
import { AppError } from "../../utils/AppError";

type UpdatableStatus = Extract<SubmissionStatus, "approved" | "rejected">;

const isUpdatableStatus = (status: unknown): status is UpdatableStatus => {
  return status === "approved" || status === "rejected";
};

export const createSubmissionController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized: User ID not found in request",
      });
      return;
    }
    const input = createSubmissionSchema.parse(req.body);

    const submission = await createSubmissionService(userId, input);

    res.status(201).json({
      success: true,
      message: "Project submitted successfully and is pending review.",
      data: submission,
    });
    return;
  },
);

export const getMySubmissionsController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized: User ID not found in request",
      });
      return;
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const status = req.query.status as string | undefined;

    const result = await getMySubmissionsService(userId, page, limit, status);

    res.status(200).json({
      success: true,
      message: "My submissions fetched successfully",
      data: result,
    });
    return;
  },
);

export const getAllSubmissionsController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized: User ID not found in request",
      });
      return;
    }

    // Query parameters from frontend (with defaults)
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const status = req.query.status as string | undefined;

    const result = await getAllSubmissionsService(page, limit, status);

    res.status(200).json({
      success: true,
      message: "Submissions fetched successfully",
      data: result,
    });
  },
);

export const getSubmissionByIdController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const submissionId = req.params.id;

    if (!submissionId) {
      res
        .status(400)
        .json({ success: false, message: "Submission ID is required" });
      return;
    }

    const submission = await getSubmissionByIdService(submissionId);

    if (
      req.user?.role === Role.student &&
      submission.userId !== req.user.id
    ) {
      throw new AppError("You do not have permission to access this resource.", 403);
    }

    res.status(200).json({
      success: true,
      message: "Submission fetched successfully",
      data: submission,
    });
  },
);

// controllers/submission.controller.ts

export const updateSubmissionStatusController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const mentorId = req.user?.id;
    const submissionId = req.params.id;
    const { status, comment } = req.body as {
      status?: SubmissionStatus;
      comment?: string;
    };

    if (!mentorId) {
      res
        .status(401)
        .json({ success: false, message: "Unauthorized: Mentor ID not found" });
      return;
    }

    if (!submissionId) {
      res
        .status(400)
        .json({ success: false, message: "Submission ID is required" });
      return;
    }

    if (!isUpdatableStatus(status)) {
      res
        .status(400)
        .json({
          success: false,
          message: "Status must be either approved or rejected",
        });
      return;
    }

    // Comment validation (খালি কমেন্ট চেক করা হচ্ছে)
    if (!comment || comment.trim().length === 0) {
      res
        .status(400)
        .json({ success: false, message: "Feedback comment is required" });
      return;
    }

    const updatedSubmission = await updateSubmissionStatusService(
      submissionId,
      mentorId,
      status!,
      comment.trim(),
    );

    res.status(200).json({
      success: true,
      message: `Submission ${status} successfully`,
      data: updatedSubmission,
    });
  },
);
