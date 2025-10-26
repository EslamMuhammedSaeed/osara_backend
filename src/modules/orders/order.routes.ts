import { Router } from "express";
import { OrderController } from "./order.controller";
import { authenticate } from "../../middlewares/auth";

const router = Router();
const orderController = new OrderController();

// Public routes
router.post("/", (req, res, next) =>
  orderController.createOrder(req, res, next)
);

// Protected routes (admin only)
router.get("/", authenticate, (req, res, next) =>
  orderController.getAllOrders(req, res, next)
);
router.get("/:id", authenticate, (req, res, next) =>
  orderController.getOrderById(req, res, next)
);
router.patch("/:id/status", authenticate, (req, res, next) =>
  orderController.updateOrderStatus(req, res, next)
);
router.delete("/:id", authenticate, (req, res, next) =>
  orderController.deleteOrder(req, res, next)
);

export default router;
