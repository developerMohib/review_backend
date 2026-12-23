"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoutes = void 0;
const express_1 = require("express");
const user_controller_js_1 = require("./user.controller.js");
const authmiddleware_js_1 = require("../../middlewares/authmiddleware.js");
const requireRole_js_1 = require("../../middlewares/requireRole.js");
const index_js_1 = require("../../../generated/prisma/index.js");
const router = (0, express_1.Router)();
router.get("/", authmiddleware_js_1.authenticate, (0, requireRole_js_1.requireRole)(index_js_1.Role.admin), user_controller_js_1.getAllUsersController);
router.get("/:id", authmiddleware_js_1.authenticate, (0, requireRole_js_1.requireRole)(index_js_1.Role.student, index_js_1.Role.mentor, index_js_1.Role.admin), user_controller_js_1.getUserByIdController);
router.patch("/:id", authmiddleware_js_1.authenticate, (0, requireRole_js_1.requireRole)(index_js_1.Role.student, index_js_1.Role.mentor, index_js_1.Role.admin), user_controller_js_1.updateUserController);
router.delete("/:id", authmiddleware_js_1.authenticate, (0, requireRole_js_1.requireRole)(index_js_1.Role.admin), user_controller_js_1.deleteUserController);
exports.userRoutes = router;
//# sourceMappingURL=user.route.js.map