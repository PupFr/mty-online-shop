import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const category = await prisma.category.upsert({
    where: { slug: 'best-sellers' },
    update: {},
    create: {
      slug: 'best-sellers',
      name: 'Best Sellers',
      description: 'Starter seeded category'
    }
  });

  const product = await prisma.product.upsert({
    where: { slug: 'starter-product' },
    update: {},
    create: {
      slug: 'starter-product',
      title: 'Starter Product',
      description: 'Seed data placeholder',
      categoryId: category.id
    }
  });

  await prisma.productVariant.upsert({
    where: { sku: 'STARTER-001' },
    update: {},
    create: {
      productId: product.id,
      sku: 'STARTER-001',
      title: 'Starter Variant',
      priceMinor: 129900,
      inventoryAvailable: 10
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
