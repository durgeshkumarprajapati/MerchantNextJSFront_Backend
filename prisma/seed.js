const { PrismaClient, TransactionStatus } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.transaction.deleteMany();
  await prisma.merchant.deleteMany();

  const merchant1 = await prisma.merchant.create({
    data: {
      name: "Alpha Store",
      email: "alpha@example.com"
    }
  });

  const merchant2 = await prisma.merchant.create({
    data: {
      name: "Beta Shop",
      email: "beta@example.com"
    }
  });

  const merchant3 = await prisma.merchant.create({
    data: {
      name: "Gamma Mart",
      email: "gamma@example.com"
    }
  });

  const merchants = [merchant1, merchant2, merchant3];

  for (const m of merchants) {
    await prisma.transaction.createMany({
      data: [
        {
          merchantId: m.id,
          amount: 1000.5,
          status: TransactionStatus.SUCCESS,
          currency: "INR"
        },
        {
          merchantId: m.id,
          amount: 250.0,
          status: TransactionStatus.FAILED,
          currency: "INR"
        },
        {
          merchantId: m.id,
          amount: 700.0,
          status: TransactionStatus.PENDING,
          currency: "INR"
        }
      ]
    });
  }

  console.log("Seed data inserted");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
