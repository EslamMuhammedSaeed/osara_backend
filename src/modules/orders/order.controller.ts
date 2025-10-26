import { Request, Response, NextFunction } from "express";
import { OrderService } from "./order.service";
import {
  createOrderSchema,
  updateOrderStatusSchema,
  orderQuerySchema,
} from "./order.dto";
import { sendSuccess } from "../../utils/response";

const orderService = new OrderService();

export class OrderController {
  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const data = createOrderSchema.parse(req.body);
      const order = await orderService.createOrder(data);
      sendSuccess(res, { data: order }, "Order created successfully", 201);
    } catch (error) {
      next(error);
    }
  }

  async getAllOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const query = orderQuerySchema.parse(req.query);
      const result = await orderService.getAllOrders(query);
      sendSuccess(res, { data: result });
    } catch (error) {
      next(error);
    }
  }

  async getOrderById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);
      const order = await orderService.getOrderById(id);
      sendSuccess(res, { data: order });
    } catch (error) {
      next(error);
    }
  }

  async updateOrderStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);
      const data = updateOrderStatusSchema.parse(req.body);
      const order = await orderService.updateOrderStatus(id, data);
      sendSuccess(res, { data: order }, "Order status updated successfully");
    } catch (error) {
      next(error);
    }
  }

  async deleteOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);
      const result = await orderService.deleteOrder(id);
      sendSuccess(res, { data: result }, "Order deleted successfully");
    } catch (error) {
      next(error);
    }
  }
}
