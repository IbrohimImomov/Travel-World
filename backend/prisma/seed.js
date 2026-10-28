require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({
  adapter
});

async function main() {
  await prisma.destination.createMany({
    data: [
      {
        name: "Toshkent",
        country: "O'zbekiston",
        description: "O'zbekistonning zamonaviy poytaxti.",
        imageUrl: "/images/tashkent.jpg"
      },
      {
        name: "Samarqand",
        country: "O'zbekiston",
        description: "Tarixiy obidalar va qadimiy me'morchilik shahri.",
        imageUrl: "/images/samarkand.jpg"
      },
      {
        name: "Buxoro",
        country: "O'zbekiston",
        description: "Qadimiy tarix va Sharq me'morchiligi bilan mashhur shahar.",
        imageUrl: "/images/bukhara.jpg"
      },
      {
        name: "Istanbul",
        country: "Turkiya",
        description: "Osiyo va Yevropani bog'lab turuvchi mashhur shahar.",
        imageUrl: "/images/istanbul.jpg"
      },
      {
        name: "Dubai",
        country: "BAA",
        description: "Zamonaviy arxitektura va hashamatli sayohatlar shahri.",
        imageUrl: "/images/dubai.jpg"
      },
      {
        name: "Paris",
        country: "Fransiya",
        description: "San'at, moda va tarix bilan mashhur Yevropa shahri.",
        imageUrl: "/images/paris.jpg"
      }
    ]
  });

  console.log("Destinations muvaffaqiyatli qo'shildi!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });