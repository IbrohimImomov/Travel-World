
require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

const hotels = [
  {
    name: "Hilton Tashkent City",
    city: "Toshkent",
    country: "O'zbekiston",
    description: "Toshkent markazidagi zamonaviy mehmonxona.",
    pricePerNight: 1800000,
    rating: 4.8,
    imageUrl: "/images/hotel-tashkent.jpg"
  },
  {
    name: "Hyatt Regency Tashkent",
    city: "Toshkent",
    country: "O'zbekiston",
    description: "Toshkentda dam olish va shaharni kashf etish uchun mehmonxona.",
    pricePerNight: 2000000,
    rating: 4.8,
    imageUrl: "/images/hotel-tashkent.jpg"
  },
  {
    name: "Samarkand Regency Amir Temur",
    city: "Samarqand",
    country: "O'zbekiston",
    description: "Samarqandda qulay dam olish uchun mehmonxona.",
    pricePerNight: 1500000,
    rating: 4.7,
    imageUrl: "/images/hotel-samarkand.jpg"
  },
  {
    name: "Hilton Samarkand Regency",
    city: "Samarqand",
    country: "O'zbekiston",
    description: "Samarqanddagi zamonaviy mehmonxona.",
    pricePerNight: 1700000,
    rating: 4.7,
    imageUrl: "/images/hotel-samarkand.jpg"
  },
  {
    name: "Mercure Bukhara Old Town",
    city: "Buxoro",
    country: "O'zbekiston",
    description: "Buxoroning tarixiy muhitini o'rganish uchun qulay joy.",
    pricePerNight: 1000000,
    rating: 4.6,
    imageUrl: "/images/bukhara.jpg"
  },
  {
    name: "Hotel Malika Bukhara",
    city: "Buxoro",
    country: "O'zbekiston",
    description: "Buxoro tarixiy markaziga yaqin mehmonxona.",
    pricePerNight: 700000,
    rating: 4.4,
    imageUrl: "/images/bukhara.jpg"
  },
  {
    name: "Swissôtel The Bosphorus",
    city: "Istanbul",
    country: "Turkiya",
    description: "Istanbulning Bosfor bo'g'ozi manzaralari bilan mashhur hududidagi mehmonxona.",
    pricePerNight: 2500000,
    rating: 4.8,
    imageUrl: "/images/hotel-istanbul.jpg"
  },
  {
    name: "Four Seasons Hotel Istanbul",
    city: "Istanbul",
    country: "Turkiya",
    description: "Istanbulda yuqori darajadagi xizmat taklif qiluvchi mehmonxona.",
    pricePerNight: 3500000,
    rating: 4.9,
    imageUrl: "/images/hotel-istanbul.jpg"
  },
  {
    name: "Atlantis The Palm",
    city: "Dubai",
    country: "BAA",
    description: "Palm Jumeirah hududidagi mashhur kurort mehmonxonasi.",
    pricePerNight: 4500000,
    rating: 4.8,
    imageUrl: "/images/hotel-dubai.jpg"
  },
  {
    name: "Jumeirah Beach Hotel",
    city: "Dubai",
    country: "BAA",
    description: "Jumeirah sohilidagi dam olish maskani.",
    pricePerNight: 4000000,
    rating: 4.7,
    imageUrl: "/images/hotel-dubai.jpg"
  },
  {
    name: "Pullman Paris Tour Eiffel",
    city: "Paris",
    country: "Fransiya",
    description: "Eyfel minorasi yaqinidagi mehmonxona.",
    pricePerNight: 3000000,
    rating: 4.6,
    imageUrl: "/images/paris.jpg"
  },
  {
    name: "Novotel Paris Centre Tour Eiffel",
    city: "Paris",
    country: "Fransiya",
    description: "Parijning diqqatga sazovor joylarini o'rganish uchun qulay joy.",
    pricePerNight: 2500000,
    rating: 4.5,
    imageUrl: "/images/paris.jpg"
  }
];

async function main() {
  // Oldingi namunaviy yozuvlarni olib tashlash
  await prisma.hotel.deleteMany({
    where: {
      name: {
        in: [
          "Toshkent mehmonxonasi",
          "Samarqand mehmonxonasi",
          "Buxoro mehmonxonasi",
          "Istanbul mehmonxonasi",
          "Dubai mehmonxonasi",
          "Paris mehmonxonasi"
        ]
      }
    }
  });

  // Mehmonxonalarni takrorlamasdan qo'shish yoki yangilash
  for (const hotel of hotels) {
    const existing = await prisma.hotel.findFirst({
      where: {
        name: hotel.name,
        city: hotel.city,
        country: hotel.country
      }
    });

    if (existing) {
      await prisma.hotel.update({
        where: { id: existing.id },
        data: hotel
      });
    } else {
      await prisma.hotel.create({
        data: hotel
      });
    }
  }

  console.log("12 ta mehmonxona muvaffaqiyatli saqlandi!");
}

main()
  .catch((error) => {
    console.error("Xatolik:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });