import { z } from "zod";

// Order Item Schema
export const orderItemSchema = z.object({
  productId: z.number().int().positive("Product ID must be positive"),
  quantity: z.number().int().positive("Quantity must be positive"),
  size: z.string().optional(),
  color: z.array(z.string()).min(1, "At least one color is required"),
});

// Create Order DTO
export const createOrderSchema = z.object({
  items: z.array(orderItemSchema).min(1, "At least one item is required"),
  governorate: z.string().min(1, "Governorate is required"),
  city: z.string().min(1, "City is required"),
  address: z.string().min(1, "Address is required"),
  phone: z.string().min(1, "Phone is required"),
  email: z.string().email("Invalid email format"),
  name: z.string().min(1, "Name is required"),
  notes: z.string().optional(),
});

export type CreateOrderDto = z.infer<typeof createOrderSchema>;

// Update Order Status DTO
export const updateOrderStatusSchema = z.object({
  status: z.enum([
    "pending",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
  ]),
});

export type UpdateOrderStatusDto = z.infer<typeof updateOrderStatusSchema>;

// Order Query DTO
export const orderQuerySchema = z.object({
  page: z.string().optional().default("1"),
  limit: z.string().optional().default("10"),
  status: z.string().optional(),
  sortBy: z.enum(["createdAt", "totalAmount"]).optional().default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).optional().default("desc"),
});

export type OrderQueryDto = z.infer<typeof orderQuerySchema>;
