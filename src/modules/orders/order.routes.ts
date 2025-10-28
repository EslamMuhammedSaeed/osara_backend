import { Router } from "express";
import { OrderController } from "./order.controller";
import { authenticate } from "../../middlewares/auth";
import { getAllCitiesWithShippingFees } from "../../utils/shipping";

const router = Router();
const orderController = new OrderController();

// Public routes
router.post("/", (req, res, next) =>
  orderController.createOrder(req, res, next)
);

// Get shipping fees for all cities (public)
router.get("/shipping-fees", (_req, res) => {
  const cities = getAllCitiesWithShippingFees();
  res.json({
    success: true,
    data: cities,
  });
});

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
