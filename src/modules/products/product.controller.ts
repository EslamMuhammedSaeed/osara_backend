import { Request, Response, NextFunction } from "express";
import { ProductService } from "./product.service";
import {
  createProductSchema,
  // updateProductSchema,
  productQuerySchema,
} from "./product.dto";
import { createProductMultipartSchema } from "./product.multipart.dto";
import { sendSuccess, sendError } from "../../utils/response";

const productService = new ProductService();

export class ProductController {
  async getAllProducts(req: Request, res: Response, next: NextFunction) {
    try {
      const query = productQuerySchema.parse(req.query);
      const result = await productService.getAllProducts(query);
      sendSuccess(res, result);
    } catch (error) {
      next(error);
    }
  }

  async getProductById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);
      const product = await productService.getProductById(id);
      sendSuccess(res, { data: product });
    } catch (error) {
      next(error);
    }
  }

  async createProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const data = createProductSchema.parse(req.body);
      const product = await productService.createProduct(data);
      sendSuccess(res, { data: product }, "Product created successfully", 201);
    } catch (error) {
      next(error);
    }
  }

  // Handle multipart/form-data with file uploads
  async createProductWithImages(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      // Check if files were uploaded
      if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
        sendError(res, "At least one image is required", 400);
        return;
      }

      // Parse and validate form data
      const formData = createProductMultipartSchema.parse(req.body);

      // Get uploaded file paths (files is array of Multer files)
      const files = req.files as Express.Multer.File[];
      const imagePaths = files.map(
        (file) => `/uploads/products/${file.filename}`
      );

      // Prepare product data
      const productData = {
        name: formData.name,
        description: formData.description,
        price: formData.price,
        originalPrice: formData.originalPrice,
        colors: formData.colors,
        sizes: formData.sizes,
        images: imagePaths,
        category: formData.category || "Uncategorized",
        subCategory: formData.subCategory,
        material: formData.material,
        style: formData.style,
        fit: formData.fit,
        stock: formData.stock,
      };

      const product = await productService.createProduct(productData);
      sendSuccess(res, { data: product }, "Product created successfully", 201);
    } catch (error) {
      next(error);
    }
  }

  async updateProduct(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      // Check if files were uploaded
      // if (
      //   req &&
      //   (!req.files || !Array.isArray(req.files) || req.files.length === 0)
      // ) {
      //   sendError(res, "At least one image is required", 400);
      //   return;
      // }
      // console.log("here 700", req.body);
      // Parse and validate form data
      const formData = createProductMultipartSchema.parse(req.body);

      if (
        JSON.parse(formData.currentProductImages || "[]").length === 0 &&
        (!req.files || !Array.isArray(req.files) || req.files.length === 0)
      ) {
        sendError(res, "At least one image is required", 400);
        return;
      }

      // Get uploaded file paths (files is array of Multer files)
      const files = req.files as Express.Multer.File[];
      const imagePaths = files.map(
        (file) => `/uploads/products/${file.filename}`
      );

      // Prepare product data
      const productData = {
        name: formData.name,
        description: formData.description,
        price: formData.price,
        originalPrice: formData.originalPrice,
        colors: formData.colors,
        sizes: formData.sizes,
        images: imagePaths,
        currentProductImages: formData.currentProductImages,
        category: formData.category || "Uncategorized",
        subCategory: formData.subCategory,
        material: formData.material,
        style: formData.style,
        fit: formData.fit,
        stock: formData.stock,
      };

      const product = await productService.updateProduct(id, productData);
      sendSuccess(res, { data: product }, "Product updated successfully", 201);
    } catch (error) {
      next(error);
    }
  }

  // async updateProduct(req: Request, res: Response, next: NextFunction) {
  //   try {
  //     const id = parseInt(req.params.id);
  //     const data = updateProductSchema.parse(req.body);
  //     const product = await productService.updateProduct(id, data);
  //     sendSuccess(res, { data: product }, "Product updated successfully");
  //   } catch (error) {
  //     next(error);
  //   }
  // }

  async deleteProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);
      const result = await productService.deleteProduct(id);
      sendSuccess(res, { data: result }, "Product deleted successfully");
    } catch (error) {
      next(error);
    }
  }

  async getCategories(_req: Request, res: Response, next: NextFunction) {
    try {
      const categories = await productService.getCategories();
      sendSuccess(res, { data: categories });
    } catch (error) {
      next(error);
    }
  }
}
