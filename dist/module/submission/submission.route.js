"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.submissionRoutes = void 0;
const express_1 = require("express");
const submission_controller_1 = require("./submission.controller");
const authmiddleware_1 = require("../../middlewares/authmiddleware");
const requireRole_1 = require("../../middlewares/requireRole");
const prisma_1 = require("../../../generated/prisma");
const router = (0, express_1.Router)();
router.post("/", authmiddleware_1.authenticate, (0, requireRole_1.requireRole)(prisma_1.Role.student), submission_controller_1.createSubmissionController);
router.get("/my", authmiddleware_1.authenticate, (0, requireRole_1.requireRole)(prisma_1.Role.student), submission_controller_1.getMySubmissionsController);
router.get("/all", authmiddleware_1.authenticate, (0, requireRole_1.requireRole)(prisma_1.Role.mentor, prisma_1.Role.admin), submission_controller_1.getAllSubmissionsController);
router.get("/:id", authmiddleware_1.authenticate, (0, requireRole_1.requireRole)(prisma_1.Role.student, prisma_1.Role.mentor, prisma_1.Role.admin), submission_controller_1.getSubmissionByIdController);
router.patch("/update/:id", authmiddleware_1.authenticate, (0, requireRole_1.requireRole)(prisma_1.Role.mentor, prisma_1.Role.admin), submission_controller_1.updateSubmissionStatusController);
exports.submissionRoutes = router;
//# sourceMappingURL=submission.route.js.map