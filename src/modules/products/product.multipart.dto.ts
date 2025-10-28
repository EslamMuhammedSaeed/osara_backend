import { z } from "zod";

// Multipart form data validation for product creation
export const createProductMultipartSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  price: z.string().transform((val) => parseFloat(val)),
  originalPrice: z.string().transform((val) => parseFloat(val)),
  stock: z.string().transform((val) => parseInt(val, 10)),
  // These will be JSON strings from form-data
  sizes: z.string().transform((val) => {
    try {
      return JSON.parse(val);
    } catch {
      throw new Error("Invalid sizes format");
    }
  }),
  colors: z.string().transform((val) => {
    try {
      return JSON.parse(val);
    } catch {
      throw new Error("Invalid colors format");
    }
  }),
  currentProductImages: z
    .string()
    .optional()
    .transform((val) => {
      if (!val) return [];
      try {
        return JSON.parse(val);
      } catch {
        return [];
      }
    }),
  category: z.string().optional(),
  subCategory: z.string().optional(),
  material: z.string().optional(),
  style: z.string().optional(),
  fit: z.string().optional(),
});

export type CreateProductMultipartDto = z.infer<
  typeof createProductMultipartSchema
>;
