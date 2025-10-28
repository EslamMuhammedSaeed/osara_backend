import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 10);

  const admin = await prisma.admin.upsert({
    where: { email: "admin@osara.com" },
    update: {},
    create: {
      email: "admin@osara.com",
      password: hashedPassword,
    },
  });

  console.log("✅ Created admin:", admin.email);

  // Create sample products
  // const products = [
  //   {
  //     name: "Classic White T-Shirt",
  //     description: "Comfortable 100% cotton t-shirt perfect for everyday wear",
  //     price: 29.99,
  //     originalPrice: 39.99,
  //     colors: ["white", "black", "gray"],
  //     sizes: ["S", "M", "L", "XL", "XXL"],
  //     images: ["tshirt-white-1.jpg", "tshirt-white-2.jpg"],
  //     category: "Clothing",
  //     subCategory: "T-Shirts",
  //     material: "100% Cotton",
  //     style: "Casual",
  //     fit: "Regular",
  //     stock: 100,
  //   },
  //   {
  //     name: "Slim Fit Jeans",
  //     description: "Modern slim fit jeans with stretch comfort",
  //     price: 79.99,
  //     originalPrice: 99.99,
  //     colors: ["blue", "black", "dark-wash"],
  //     sizes: ["28", "30", "32", "34", "36"],
  //     images: ["jeans-1.jpg", "jeans-2.jpg"],
  //     category: "Clothing",
  //     subCategory: "Jeans",
  //     material: "98% Cotton, 2% Elastane",
  //     style: "Modern",
  //     fit: "Slim",
  //     stock: 75,
  //   },
  //   {
  //     name: "Leather Jacket",
  //     description: "Premium leather jacket with classic design",
  //     price: 299.99,
  //     originalPrice: 399.99,
  //     colors: ["black", "brown"],
  //     sizes: ["S", "M", "L", "XL"],
  //     images: ["jacket-1.jpg", "jacket-2.jpg", "jacket-3.jpg"],
  //     category: "Clothing",
  //     subCategory: "Jackets",
  //     material: "Genuine Leather",
  //     style: "Classic",
  //     fit: "Regular",
  //     stock: 25,
  //   },
  //   {
  //     name: "Running Shoes",
  //     description: "Lightweight running shoes with superior cushioning",
  //     price: 89.99,
  //     originalPrice: 119.99,
  //     colors: ["black", "white", "blue", "red"],
  //     sizes: ["7", "8", "9", "10", "11", "12"],
  //     images: ["shoes-1.jpg", "shoes-2.jpg"],
  //     category: "Footwear",
  //     subCategory: "Sports Shoes",
  //     material: "Synthetic mesh upper",
  //     style: "Athletic",
  //     fit: "True to size",
  //     stock: 60,
  //   },
  //   {
  //     name: "Casual Sneakers",
  //     description: "Versatile sneakers for everyday style",
  //     price: 69.99,
  //     originalPrice: 89.99,
  //     colors: ["white", "gray", "navy"],
  //     sizes: ["7", "8", "9", "10", "11", "12"],
  //     images: ["sneakers-1.jpg", "sneakers-2.jpg"],
  //     category: "Footwear",
  //     subCategory: "Sneakers",
  //     material: "Canvas and rubber",
  //     style: "Casual",
  //     fit: "Regular",
  //     stock: 80,
  //   },
  // ];

  // for (const productData of products) {
  //   const product = await prisma.product.create({
  //     data: productData,
  //   });
  //   console.log("✅ Created product:", product.name);
  // }

  console.log("🎉 Seed completed successfully!");
  console.log("\n📋 Summary:");
  console.log(`   - Admin email: ${admin.email}`);
  console.log(`   - Admin password: admin123`);
  // console.log(`   - Products created: ${products.length}`);
  console.log("\n🚀 You can now login and start using the API!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
