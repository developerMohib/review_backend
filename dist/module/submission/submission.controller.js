"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSubmissionStatusController = exports.getSubmissionByIdController = exports.getAllSubmissionsController = exports.getMySubmissionsController = exports.createSubmissionController = void 0;
const asyncHandler_1 = require("../../utils/asyncHandler");
const submission_service_1 = require("./submission.service");
const submission_validation_1 = require("./submission.validation");
const prisma_1 = require("../../../generated/prisma");
const AppError_1 = require("../../utils/AppError");
const isUpdatableStatus = (status) => {
    return status === "approved" || status === "rejected";
};
exports.createSubmissionController = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const userId = req.user?.id;
    if (!userId) {
        res.status(401).json({
            success: false,
            message: "Unauthorized: User ID not found in request",
        });
        return;
    }
    const input = submission_validation_1.createSubmissionSchema.parse(req.body);
    const submission = await (0, submission_service_1.createSubmissionService)(userId, input);
    res.status(201).json({
        success: true,
        message: "Project submitted successfully and is pending review.",
        data: submission,
    });
    return;
});
exports.getMySubmissionsController = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const userId = req.user?.id;
    if (!userId) {
        res.status(401).json({
            success: false,
            message: "Unauthorized: User ID not found in request",
        });
        return;
    }
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;
    const result = await (0, submission_service_1.getMySubmissionsService)(userId, page, limit, status);
    res.status(200).json({
        success: true,
        message: "My submissions fetched successfully",
        data: result,
    });
    return;
});
exports.getAllSubmissionsController = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const userId = req.user?.id;
    if (!userId) {
        res.status(401).json({
            success: false,
            message: "Unauthorized: User ID not found in request",
        });
        return;
    }
    // Query parameters from frontend (with defaults)
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;
    const result = await (0, submission_service_1.getAllSubmissionsService)(page, limit, status);
    res.status(200).json({
        success: true,
        message: "Submissions fetched successfully",
        data: result,
    });
});
exports.getSubmissionByIdController = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const submissionId = req.params.id;
    if (!submissionId) {
        res
            .status(400)
            .json({ success: false, message: "Submission ID is required" });
        return;
    }
    const submission = await (0, submission_service_1.getSubmissionByIdService)(submissionId);
    if (req.user?.role === prisma_1.Role.student &&
        submission.userId !== req.user.id) {
        throw new AppError_1.AppError("You do not have permission to access this resource.", 403);
    }
    res.status(200).json({
        success: true,
        message: "Submission fetched successfully",
        data: submission,
    });
});
// controllers/submission.controller.ts
exports.updateSubmissionStatusController = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const mentorId = req.user?.id;
    const submissionId = req.params.id;
    const { status, comment } = req.body;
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
    const updatedSubmission = await (0, submission_service_1.updateSubmissionStatusService)(submissionId, mentorId, status, comment.trim());
    res.status(200).json({
        success: true,
        message: `Submission ${status} successfully`,
        data: updatedSubmission,
    });
});
//# sourceMappingURL=submission.controller.js.map