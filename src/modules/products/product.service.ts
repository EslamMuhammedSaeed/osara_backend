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

    // Parse JSON fields for all products
    const formattedProducts = products.map((product) => ({
      ...product,
      colors:
        typeof product.colors === "string"
          ? JSON.parse(product.colors)
          : product.colors,
      sizes:
        typeof product.sizes === "string"
          ? JSON.parse(product.sizes)
          : product.sizes,
      images:
        typeof product.images === "string"
          ? JSON.parse(product.images)
          : product.images,
    }));

    return {
      data: formattedProducts,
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

    // Parse JSON fields if they are strings
    return {
      ...product,
      colors:
        typeof product.colors === "string"
          ? JSON.parse(product.colors)
          : product.colors,
      sizes:
        typeof product.sizes === "string"
          ? JSON.parse(product.sizes)
          : product.sizes,
      images:
        typeof product.images === "string"
          ? JSON.parse(product.images)
          : product.images,
    };
  }

  async createProduct(data: CreateProductDto) {
    // console.log("here100", data.colors);
    const product = await prisma.product.create({
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        originalPrice: data.originalPrice,
        colors: JSON.stringify(data.colors),
        sizes: JSON.stringify(data.sizes),
        images: JSON.stringify(data.images),
        category: data.category,
        subCategory: data.subCategory,
        material: data.material,
        style: data.style,
        fit: data.fit,
        stock: data.stock,
      },
    });

    // Parse JSON fields before returning
    return {
      ...product,
      colors:
        typeof product.colors === "string"
          ? JSON.parse(product.colors)
          : product.colors,
      sizes:
        typeof product.sizes === "string"
          ? JSON.parse(product.sizes)
          : product.sizes,
      images:
        typeof product.images === "string"
          ? JSON.parse(product.images)
          : product.images,
    };
  }

  async updateProduct(id: number, data: UpdateProductDto) {
    // console.log("here200", data);
    await this.getProductById(id); // Check if exists
    const currentImages = data.currentProductImages || [];
    console.log("here400", currentImages);
    const newProductImages = data.images || [];
    // console.log("here300", currentImages);

    const images = [...currentImages, ...newProductImages];
    const { currentProductImages, ...prismaData } = data;
    const product = await prisma.product.update({
      where: { id },
      data: {
        ...prismaData,
        colors: JSON.stringify(prismaData.colors),
        sizes: JSON.stringify(prismaData.sizes),
        images: JSON.stringify(images),
      },
    });

    // Parse JSON fields before returning
    return {
      ...product,
      colors:
        typeof product.colors === "string"
          ? JSON.parse(product.colors)
          : product.colors,
      sizes:
        typeof product.sizes === "string"
          ? JSON.parse(product.sizes)
          : product.sizes,
      images:
        typeof product.images === "string"
          ? JSON.parse(product.images)
          : product.images,
    };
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
