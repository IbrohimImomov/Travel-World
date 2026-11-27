
const express = require("express");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const router = express.Router();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

// GET /api/hotels
// Barcha mehmonxonalarni olish
router.get("/", async (req, res) => {
  try {
    const { city } = req.query;

    const hotels = await prisma.hotel.findMany({
      where: city
        ? {
            city: {
              equals: city,
              mode: "insensitive"
            }
          }
        : {},
      orderBy: {
        id: "asc"
      },
      include: {
        rooms: {
          orderBy: {
            id: "asc"
          }
        }
      }
    });

    res.json(hotels);
  } catch (error) {
    console.error("Mehmonxonalarni olishda xatolik:", error);

    res.status(500).json({
      message: "Mehmonxonalarni olishda xatolik"
    });
  }
});

// GET /api/hotels/:id
// Bitta mehmonxonani olish
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        message: "Mehmonxona ID raqami noto‘g‘ri"
      });
    }

    const hotel = await prisma.hotel.findUnique({
      where: { id },
      include: {
        rooms: {
          orderBy: {
            id: "asc"
          }
        }
      }
    });

    if (!hotel) {
      return res.status(404).json({
        message: "Mehmonxona topilmadi"
      });
    }

    res.json(hotel);
  } catch (error) {
    console.error("Mehmonxonani olishda xatolik:", error);

    res.status(500).json({
      message: "Mehmonxonani olishda xatolik"
    });
  }
});

module.exports = router;