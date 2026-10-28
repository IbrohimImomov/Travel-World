const express = require("express");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const router = express.Router();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({
  adapter
});

// GET /api/destinations
router.get("/", async (req, res) => {
  try {
    const destinations = await prisma.destination.findMany({
      orderBy: {
        id: "asc"
      }
    });

    res.json(destinations);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Destinationlarni olishda xatolik"
    });
  }
});

module.exports = router;