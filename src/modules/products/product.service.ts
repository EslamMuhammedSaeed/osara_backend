import prisma from "../../config/prisma";
import { AppError } from "../../middlewares/errorHandler";
import {
  CreateProductDto,
  UpdateProductDto,
  ProductQueryDto,
} from "./product.dto";
import { Prisma } from "@prisma/client";

export class ProductService {
  async getAllProducts(query: ProductQueryDto) {
    const page = parseInt(query.page);
    const limit = parseInt(query.limit);
    const skip = (page - 1) * limit;

    // Build filter conditions
    const where: Prisma.ProductWhereInput = {};

    if (query.category) {
      where.category = query.category;
    }

    if (query.subCategory) {
      where.subCategory = query.subCategory;
    }

    if (query.minPrice || query.maxPrice) {
      where.price = {};
      if (query.minPrice) {
        where.price.gte = parseFloat(query.minPrice);
      }
      if (query.maxPrice) {
        where.price.lte = parseFloat(query.maxPrice);
      }
    }

    if (query.search) {
      where.OR = [
        { name: { contains: query.search } },
        { description: { contains: query.search } },
      ];
    }

    // Build sort order
    const orderBy: Prisma.ProductOrderByWithRelationInput = {
      [query.sortBy]: query.sortOrder,
    };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy,
      }),
      prisma.product.count({ where }),
    ]);

    return {
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getProductById(id: number) {
    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    return product;
  }

  async createProduct(data: CreateProductDto) {
    const product = await prisma.product.create({
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        originalPrice: data.originalPrice,
        colors: data.colors,
        sizes: data.sizes,
        images: data.images,
        category: data.category,
        subCategory: data.subCategory,
        material: data.material,
        style: data.style,
        fit: data.fit,
        stock: data.stock,
      },
    });

    return product;
  }

  async updateProduct(id: number, data: UpdateProductDto) {
    // console.log("here200", data);
    await this.getProductById(id); // Check if exists
    const currentImages = JSON.parse(data.currentProductImages || "[]");
    const newProductImages = data.images || [];
    // console.log("here300", currentImages);

    const images = [...currentImages, ...newProductImages];
    const { currentProductImages, ...prismaData } = data;
    const product = await prisma.product.update({
      where: { id },
      data: { ...prismaData, images },
    });

    return product;
  }

  async deleteProduct(id: number) {
    await this.getProductById(id); // Check if exists

    // Check if product is in any orders
    const orderItems = await prisma.orderItem.findFirst({
      where: { productId: id },
    });

    if (orderItems) {
      throw new AppError("Cannot delete product that has been ordered", 400);
    }

    await prisma.product.delete({
      where: { id },
    });

    return { message: "Product deleted successfully" };
  }

  async getCategories() {
    const categories = await prisma.product.groupBy({
      by: ["category"],
      _count: {
        category: true,
      },
    });

    return categories.map((c) => ({
      category: c.category,
      count: c._count.category,
    }));
  }
}
