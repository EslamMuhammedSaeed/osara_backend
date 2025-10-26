import prisma from "../../config/prisma";
import { AppError } from "../../middlewares/errorHandler";
import {
  CreateOrderDto,
  UpdateOrderStatusDto,
  OrderQueryDto,
} from "./order.dto";
import { Prisma } from "@prisma/client";

export class OrderService {
  async createOrder(data: CreateOrderDto) {
    // Validate products and calculate total
    let totalAmount = 0;
    const orderItemsData: {
      productId: number;
      quantity: number;
      price: number;
      size?: string;
      color?: string;
    }[] = [];

    for (const item of data.items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        throw new AppError(`Product with ID ${item.productId} not found`, 404);
      }

      if (product.stock < item.quantity) {
        throw new AppError(
          `Insufficient stock for product: ${product.name}`,
          400
        );
      }

      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;

      orderItemsData.push({
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
        size: item.size,
        color: item.color,
      });
    }

    // Create order with items in a transaction
    const order = await prisma.$transaction(async (tx) => {
      const createdOrder = await tx.order.create({
        data: {
          totalAmount,
          governorate: data.governorate,
          city: data.city,
          address: data.address,
          phone: data.phone,
          email: data.email,
          name: data.name,
          notes: data.notes,
          items: {
            create: orderItemsData,
          },
        },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      });

      // Update product stock
      for (const item of data.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });
      }

      return createdOrder;
    });

    return order;
  }

  async getAllOrders(query: OrderQueryDto) {
    const page = parseInt(query.page);
    const limit = parseInt(query.limit);
    const skip = (page - 1) * limit;

    const where: Prisma.OrderWhereInput = {};

    if (query.status) {
      where.status = query.status;
    }

    const orderBy: Prisma.OrderOrderByWithRelationInput = {
      [query.sortBy]: query.sortOrder,
    };

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      }),
      prisma.order.count({ where }),
    ]);

    return {
      data: orders,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getOrderById(id: number) {
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!order) {
      throw new AppError("Order not found", 404);
    }

    return order;
  }

  async updateOrderStatus(id: number, data: UpdateOrderStatusDto) {
    await this.getOrderById(id); // Check if exists

    const order = await prisma.order.update({
      where: { id },
      data: {
        status: data.status,
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return order;
  }

  async deleteOrder(id: number) {
    const order = await this.getOrderById(id);

    // Only allow deletion of pending or cancelled orders
    if (!["pending", "cancelled"].includes(order.status)) {
      throw new AppError("Can only delete pending or cancelled orders", 400);
    }

    // Delete order items first, then order
    await prisma.$transaction([
      prisma.orderItem.deleteMany({
        where: { orderId: id },
      }),
      prisma.order.delete({
        where: { id },
      }),
    ]);

    return { message: "Order deleted successfully" };
  }
}
