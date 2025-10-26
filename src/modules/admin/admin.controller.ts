import { Request, Response, NextFunction } from "express";
import { AdminService } from "./admin.service";
import { loginSchema, createAdminSchema } from "./admin.dto";
import { sendSuccess } from "../../utils/response";

const adminService = new AdminService();

export class AdminController {
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const data = loginSchema.parse(req.body);
      const result = await adminService.login(data);
      sendSuccess(res, { data: result }, "Login successful");
    } catch (error) {
      next(error);
    }
  }

  async createAdmin(req: Request, res: Response, next: NextFunction) {
    try {
      const data = createAdminSchema.parse(req.body);
      const admin = await adminService.createAdmin(data);
      sendSuccess(res, { data: admin }, "Admin created successfully", 201);
    } catch (error) {
      next(error);
    }
  }

  async getDashboardStats(_req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await adminService.getDashboardStats();
      sendSuccess(res, { data: stats });
    } catch (error) {
      next(error);
    }
  }

  async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const admin = req.admin;
      sendSuccess(res, { data: admin });
    } catch (error) {
      next(error);
    }
  }
}
