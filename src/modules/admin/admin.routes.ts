import { Router } from "express";
import { AdminController } from "./admin.controller";
import { authenticate } from "../../middlewares/auth";
import { authLimiter } from "../../middlewares/rateLimiter";

const router = Router();
const adminController = new AdminController();

// Public routes
router.post("/login", authLimiter, (req, res, next) =>
  // res.send("Hello World"),
  adminController.login(req, res, next)
);
router.post("/register", authLimiter, (req, res, next) =>
  adminController.createAdmin(req, res, next)
);

// Protected routes
router.get("/profile", authenticate, (req, res, next) =>
  adminController.getProfile(req, res, next)
);
router.get("/dashboard/stats", authenticate, (req, res, next) =>
  adminController.getDashboardStats(req, res, next)
);

export default router;
