"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mentorRoutes = void 0;
const express_1 = require("express");
const mentor_controller_js_1 = require("./mentor.controller.js");
const authmiddleware_js_1 = require("../../middlewares/authmiddleware.js");
const requireRole_js_1 = require("../../middlewares/requireRole.js");
const index_js_1 = require("../../../generated/prisma/index.js");
const router = (0, express_1.Router)();
router.use(authmiddleware_js_1.authenticate);
router.get("/", mentor_controller_js_1.getAllMentorsController);
router.get("/:id", mentor_controller_js_1.getMentorByIdController);
router.post("/", mentor_controller_js_1.createMentorController);
router.patch("/:id", (0, requireRole_js_1.requireRole)(index_js_1.Role.student, index_js_1.Role.mentor, index_js_1.Role.admin), mentor_controller_js_1.updateMentorController);
router.delete("/:id", (0, requireRole_js_1.requireRole)(index_js_1.Role.admin), mentor_controller_js_1.deleteMentorController);
exports.mentorRoutes = router;
//# sourceMappingURL=mentor.routes.js.map