import { z } from "zod";

// Create Product DTO
export const createProductSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  price: z.number().positive("Price must be positive"),
  originalPrice: z.number().positive("Original price must be positive"),
  colors: z.array(z.string()).min(1, "At least one color is required"),
  sizes: z.array(z.string()).min(1, "At least one size is required"),
  images: z.array(z.string()).min(1, "At least one image is required"),
  category: z.string().min(1, "Category is required"),
  subCategory: z.string().optional(),
  material: z.string().optional(),
  style: z.string().optional(),
  fit: z.string().optional(),
  stock: z.number().int().nonnegative("Stock must be non-negative").default(0),
});

export type CreateProductDto = z.infer<typeof createProductSchema>;

// Update Product DTO (all fields optional)
export const updateProductSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  price: z.number().positive("Price must be positive"),
  originalPrice: z.number().positive("Original price must be positive"),
  colors: z.array(z.string()).min(1, "At least one color is required"),
  sizes: z.array(z.string()).min(1, "At least one size is required"),
  images: z.array(z.string()).min(1, "At least one image is required"),
  currentProductImages: z.array(z.string()).optional(),
  category: z.string().min(1, "Category is required"),
  subCategory: z.string().optional(),
  material: z.string().optional(),
  style: z.string().optional(),
  fit: z.string().optional(),
  stock: z.number().int().nonnegative("Stock must be non-negative").default(0),
});

export type UpdateProductDto = z.infer<typeof updateProductSchema>;

// Query filters
export const productQuerySchema = z.object({
  page: z.string().optional().default("1"),
  limit: z.string().optional().default("10"),
  category: z.string().optional(),
  subCategory: z.string().optional(),
  minPrice: z.string().optional(),
  maxPrice: z.string().optional(),
  search: z.string().optional(),
  sortBy: z
    .enum(["createdAt", "price", "name"])
    .optional()
    .default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).optional().default("desc"),
});

export type ProductQueryDto = z.infer<typeof productQuerySchema>;
