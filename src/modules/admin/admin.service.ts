import prisma from "../../config/prisma";
import { hashPassword, comparePassword } from "../../utils/hash";
import { generateToken } from "../../utils/jwt";
import { AppError } from "../../middlewares/errorHandler";
import { LoginDto, CreateAdminDto } from "./admin.dto";

export class AdminService {
  async login(data: LoginDto) {
    const admin = await prisma.admin.findUnique({
      where: { email: data.email },
    });

    if (!admin) {
      throw new AppError("Invalid credentials", 401);
    }

    const isPasswordValid = await comparePassword(
      data.password,
      admin.password
    );

    if (!isPasswordValid) {
      throw new AppError("Invalid credentials", 401);
    }

    const token = generateToken({
      id: admin.id,
      email: admin.email,
    });

    return {
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        createdAt: admin.createdAt,
      },
    };
  }

  async createAdmin(data: CreateAdminDto) {
    const hashedPassword = await hashPassword(data.password);

    const admin = await prisma.admin.create({
      data: {
        email: data.email,
        password: hashedPassword,
      },
      select: {
        id: true,
        email: true,
        createdAt: true,
      },
    });

    return admin;
  }

  async getDashboardStats() {
    const [totalOrders, pendingOrders, totalProducts, revenueData] =
      await Promise.all([
        prisma.order.count(),
        prisma.order.count({ where: { status: "pending" } }),
        prisma.product.count(),
        prisma.order.aggregate({
          _sum: {
            totalAmount: true,
          },
        }),
      ]);

    const totalRevenue = revenueData._sum.totalAmount || 0;

    // Get recent orders
    const recentOrders = await prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        totalAmount: true,
        status: true,
        name: true,
        createdAt: true,
      },
    });

    return {
      totalOrders,
      pendingOrders,
      totalProducts,
      totalRevenue,
      recentOrders,
    };
  }
}
