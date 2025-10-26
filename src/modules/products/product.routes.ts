import { Router } from "express";
import { ProductController } from "./product.controller";
import { authenticate } from "../../middlewares/auth";
import { uploadProductImages } from "../../middlewares/upload";

const router = Router();
const productController = new ProductController();

// Public routes
router.get("/", (req, res, next) =>
  productController.getAllProducts(req, res, next)
);
router.get("/categories", (req, res, next) =>
  productController.getCategories(req, res, next)
);
router.get("/:id", (req, res, next) =>
  productController.getProductById(req, res, next)
);

// Protected routes (admin only)
// New route for multipart/form-data with images
router.post(
  "/",
  authenticate,
  uploadProductImages.array("images", 10), // Max 10 images
  (req, res, next) => productController.createProductWithImages(req, res, next)
);

router.post(
  "/:id",
  authenticate,
  uploadProductImages.array("images", 10),
  (req, res, next) => productController.updateProduct(req, res, next)
);
router.delete("/:id", authenticate, (req, res, next) =>
  productController.deleteProduct(req, res, next)
);

export default router;
