import prisma from "../src/lib/prisma";

async function main() {
  // Categories
  const fashion = await prisma.category.create({
    data: {
      name: "Fashion",
      slug: "fashion",
    },
  });

  const electronics = await prisma.category.create({
    data: {
      name: "Electronics",
      slug: "electronics",
    },
  });

  // Brands
  const nike = await prisma.brand.create({
    data: {
      name: "Nike",
      slug: "nike",
    },
  });

  const apple = await prisma.brand.create({
    data: {
      name: "Apple",
      slug: "apple",
    },
  });

  // Products
  const product1 = await prisma.product.create({
    data: {
      name: "Nike Air Max",
      slug: "nike-air-max",
      description: "Comfortable running shoes",
      images: ["https://via.placeholder.com/400"],
      price: 120,
      categoryId: fashion.id,
      brandId: nike.id,
      isFeatured: true,
      variants: {
        create: [
          {
            attributes: { size: "42", color: "Black" },
            stock: 10,
          },
        ],
      },
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: "iPhone 15",
      slug: "iphone-15",
      description: "Latest Apple smartphone",
      images: ["https://via.placeholder.com/400"],
      price: 999,
      categoryId: electronics.id,
      brandId: apple.id,
      isFeatured: true,
      variants: {
        create: [
          {
            attributes: { storage: "128GB" },
            stock: 5,
          },
        ],
      },
    },
  });

  console.log("✅ Seed data created");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

// async function main() {
//   const users = await Promise.all([
//     prisma.user.upsert({
//       where: { email: "alice@prisma.io" },
//       update: { name: "Alice" },
//       create: {
//         email: "alice@prisma.io",
//         name: "Alice",
//       },
//     }),
//     prisma.user.upsert({
//       where: { email: "bob@prisma.io" },
//       update: { name: "Bob" },
//       create: {
//         email: "bob@prisma.io",
//         name: "Bob",
//       },
//     }),
//   ]);

//   console.log(`Seeded ${users.length} users.`);
// }

// main()
//   .then(async () => {
//     await prisma.$disconnect();
//   })
//   .catch(async (error) => {
//     console.error(error);
//     await prisma.$disconnect();
//     process.exit(1);
//   });
