import { z } from "zod";

// Login DTO
export const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginDto = z.infer<typeof loginSchema>;

// Create Admin DTO (for initial setup/testing)
export const createAdminSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type CreateAdminDto = z.infer<typeof createAdminSchema>;
