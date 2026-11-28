const express = require("express");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const authenticateToken = require("../middleware/auth.middleware");

const router = express.Router();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

class BookingError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Serializable tranzaksiyani vaqtinchalik to'qnashuvlarda qayta urinish
async function runSerializable(operation) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await prisma.$transaction(operation, {
        isolationLevel: "Serializable"
      });
    } catch (error) {
      if (error.code === "P2034" && attempt < 2) {
        continue;
      }
      throw error;
    }
  }
}

// Administrator huquqini tekshirish
async function requireAdmin(req, res, next) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: { id: true, role: true }
    });

    if (!user || user.role !== "ADMIN") {
      return res.status(403).json({
        message: "Bu amal faqat administrator uchun."
      });
    }

    next();
  } catch (error) {
    console.error("Administratorni tekshirish xatosi:", error);

    return res.status(500).json({
      message: "Server xatoligi."
    });
  }
}

// GET /api/admin/bookings
// Barcha bronlarni ko'rish
router.get(
  "/bookings",
  authenticateToken,
  requireAdmin,
  async (req, res) => {
    try {
      const bookings = await prisma.booking.findMany({
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true
            }
          },
          hotel: true,
          tour: true
        },
        orderBy: {
          createdAt: "desc"
        }
      });

      return res.status(200).json({
        count: bookings.length,
        bookings
      });
    } catch (error) {
      console.error("Bronlarni olish xatosi:", error);

      return res.status(500).json({
        message: "Bronlarni olishda server xatoligi."
      });
    }
  }
);

// PATCH /api/admin/bookings/:id/status
// Bronni tasdiqlash yoki rad etish
router.patch(
  "/bookings/:id/status",
  authenticateToken,
  requireAdmin,
  async (req, res) => {
    const bookingId = Number(req.params.id);
    const { status } = req.body;

    if (!Number.isInteger(bookingId) || bookingId < 1) {
      return res.status(400).json({
        message: "Bron ID raqami noto'g'ri."
      });
    }

    if (!["CONFIRMED", "REJECTED"].includes(status)) {
      return res.status(400).json({
        message: "Holat CONFIRMED yoki REJECTED bo'lishi kerak."
      });
    }

    try {
      const booking = await runSerializable(async (tx) => {
        const existingBooking = await tx.booking.findUnique({
          where: { id: bookingId }
        });

        if (!existingBooking) {
          throw new BookingError(404, "Bron topilmadi.");
        }

        if (existingBooking.status !== "PENDING") {
          throw new BookingError(
            409,
            "Faqat kutilayotgan bronni o'zgartirish mumkin."
          );
        }

        // Tur bronini tasdiqlashda joylarni band qilish
        if (status === "CONFIRMED" && existingBooking.tourId) {
          const seats = await tx.tour.updateMany({
            where: {
              id: existingBooking.tourId,
              availableSeats: {
                gte: existingBooking.people
              }
            },
            data: {
              availableSeats: {
                decrement: existingBooking.people
              }
            }
          });

          if (seats.count !== 1) {
            throw new BookingError(
              409,
              "Turda yetarli bo'sh joy qolmagan. Bron tasdiqlanmadi."
            );
          }
        }

        // Mehmonxona broni tasdiqlanishidan oldin sanalarni tekshirish
        if (
          status === "CONFIRMED" &&
          existingBooking.hotelId &&
          existingBooking.startDate &&
          existingBooking.endDate
        ) {
          const conflict = await tx.booking.findFirst({
            where: {
              id: { not: bookingId },
              hotelId: existingBooking.hotelId,
              status: { in: ["PENDING", "CONFIRMED"] },
              startDate: { lt: existingBooking.endDate },
              endDate: { gt: existingBooking.startDate }
            },
            select: { id: true }
          });

          if (conflict) {
            throw new BookingError(
              409,
              "Bu sanalarda mehmonxona uchun boshqa faol bron mavjud."
            );
          }
        }

        // Holatni faqat bron hali PENDING bo'lsa yangilash
        const updated = await tx.booking.updateMany({
          where: {
            id: bookingId,
            status: "PENDING"
          },
          data: { status }
        });

        if (updated.count !== 1) {
          throw new BookingError(
            409,
            "Bron holati o'zgargan. Sahifani yangilab qayta tekshiring."
          );
        }

        return tx.booking.findUnique({
          where: { id: bookingId },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            hotel: true,
            tour: true
          }
        });
      });

      return res.status(200).json({
        message:
          status === "CONFIRMED"
            ? "Bron tasdiqlandi."
            : "Bron rad etildi.",
        booking
      });
    } catch (error) {
      if (error instanceof BookingError) {
        return res.status(error.status).json({
          message: error.message
        });
      }

      console.error("Bron holatini o'zgartirish xatosi:", error);

      return res.status(500).json({
        message:
          error.code === "P2034"
            ? "Bronlar bir vaqtda o'zgartirildi. Qayta urinib ko'ring."
            : "Bron holatini o'zgartirishda server xatoligi."
      });
    }
  }
);


// PATCH /api/admin/hotels/:id/image
// Faqat administrator mehmonxona rasmini yangilashi mumkin
router.patch(
  "/hotels/:id/image",
  authenticateToken,
  requireAdmin,
  async (req, res) => {
    const hotelId = Number(req.params.id);
    const { imageUrl } = req.body;

    if (!Number.isInteger(hotelId) || hotelId < 1) {
      return res.status(400).json({
        message: "Mehmonxona ID raqami noto'g'ri."
      });
    }

    if (
      typeof imageUrl !== "string" ||
      !/^\/images\/[a-zA-Z0-9._-]+$/.test(imageUrl)
    ) {
      return res.status(400).json({
        message: "Rasm manzili noto'g'ri."
      });
    }

    try {
      const hotel = await prisma.hotel.update({
        where: { id: hotelId },
        data: { imageUrl }
      });

      return res.status(200).json({
        message: "Mehmonxona rasmi muvaffaqiyatli yangilandi.",
        hotel: {
          id: hotel.id,
          name: hotel.name,
          imageUrl: hotel.imageUrl
        }
      });
    } catch (error) {
      if (error.code === "P2025") {
        return res.status(404).json({
          message: "Mehmonxona topilmadi."
        });
      }

      console.error("Mehmonxona rasmini yangilash xatosi:", error);

      return res.status(500).json({
        message: "Mehmonxona rasmini yangilashda server xatoligi."
      });
    }
  }
);

module.exports = router;