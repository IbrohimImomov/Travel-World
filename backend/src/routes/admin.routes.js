const express = require("express");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const authenticateToken = require("../middleware/auth.middleware");
const { supabase, bucketName } = require("../service/supabase");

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

      const bookingsWithPhotoUrls = await Promise.all(
        bookings.map(async (booking) => {
          const { customerPhotoPath, ...safeBooking } = booking;

          let customerPhotoUrl = null;

          if (customerPhotoPath) {
            const { data, error } = await supabase.storage
              .from(bucketName)
              .createSignedUrl(customerPhotoPath, 3600);

            if (error) {
              console.error("Supabase rasm havolasi xatosi:", {
                bookingId: booking.id,
                message: error.message
              });
            } else if (data && data.signedUrl) {
              customerPhotoUrl = data.signedUrl;
            }
          }

          return {
            ...safeBooking,
            customerPhotoUrl
          };
        })
      );

      return res.status(200).json({
        count: bookingsWithPhotoUrls.length,
        bookings: bookingsWithPhotoUrls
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

    if (!["CONFIRMED", "REJECTED", "RETRY_REQUESTED"].includes(status)) {
      return res.status(400).json({
        message: "Bron holati noto'g'ri."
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
            : status === "REJECTED"
              ? "Bron rad etildi."
              : "Mijozdan ma'lumotlarni qayta yuborish so'raldi.",
        booking: (() => {
          if (!booking) return booking;
          const { customerPhotoPath, ...safeBooking } = booking;
          return safeBooking;
        })()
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


// POST /api/admin/hotels/grand-samarkand
// Grand Samarkand mehmonxonasini va 3 ta xonasini xavfsiz qo'shish
router.post(
  "/hotels/grand-samarkand",
  authenticateToken,
  requireAdmin,
  async (req, res) => {
    try {
      const hotel = await runSerializable(async (tx) => {
        const existing = await tx.hotel.findFirst({
          where: {
            name: "Grand Samarkand Hotel",
            city: "Samarqand",
            country: "O'zbekiston"
          },
          select: { id: true }
        });

        if (existing) {
          throw new BookingError(
            409,
            "Grand Samarkand Hotel bazada allaqachon mavjud. Yangi yozuv qo'shilmadi."
          );
        }

        return tx.hotel.create({
          data: {
            name: "Grand Samarkand Hotel",
            city: "Samarqand",
            country: "O'zbekiston",
            description: "Samarqandda qulay dam olish uchun mehmonxona.",
            pricePerNight: 1500000,
            rating: 4.7,
            imageUrl: "/images/Grand-Samarkand-Hotel.jpg",
            rooms: {
              create: [
                {
                  nameUz: "Standard xona",
                  nameRu: "Стандартный номер",
                  nameEn: "Standard Room",
                  descriptionUz: "Qulay va shinam dam olish uchun standart xona.",
                  descriptionRu: "Стандартный номер для комфортного отдыха.",
                  descriptionEn: "A comfortable standard room for a relaxing stay.",
                  pricePerNight: 1200000,
                  capacity: 2,
                  sizeSqm: 24,
                  bedTypeUz: "Ikki kishilik karavot",
                  bedTypeRu: "Двуспальная кровать",
                  bedTypeEn: "Double bed",
                  imageUrl: "/images/rooms/hotel-9/standard.jpg",
                  amenitiesUz: ["Wi-Fi", "Konditsioner", "Televizor"],
                  amenitiesRu: ["Wi-Fi", "Кондиционер", "Телевизор"],
                  amenitiesEn: ["Wi-Fi", "Air conditioning", "TV"],
                  totalRooms: 8
                },
                {
                  nameUz: "Deluxe xona",
                  nameRu: "Номер Делюкс",
                  nameEn: "Deluxe Room",
                  descriptionUz: "Kengroq maydon va yuqori darajadagi qulayliklarga ega xona.",
                  descriptionRu: "Просторный номер с повышенным уровнем комфорта.",
                  descriptionEn: "A spacious room with enhanced comfort and amenities.",
                  pricePerNight: 1800000,
                  capacity: 2,
                  sizeSqm: 36,
                  bedTypeUz: "King-size karavot",
                  bedTypeRu: "Кровать King-size",
                  bedTypeEn: "King-size bed",
                  imageUrl: "/images/rooms/hotel-9/deluxe.jpg",
                  amenitiesUz: ["Wi-Fi", "Konditsioner", "Smart TV", "Mini-bar", "Shahar manzarasi"],
                  amenitiesRu: ["Wi-Fi", "Кондиционер", "Smart TV", "Мини-бар", "Вид на город"],
                  amenitiesEn: ["Wi-Fi", "Air conditioning", "Smart TV", "Minibar", "City view"],
                  totalRooms: 5
                },
                {
                  nameUz: "Luxury Suite",
                  nameRu: "Люкс",
                  nameEn: "Luxury Suite",
                  descriptionUz: "Keng va hashamatli xona, alohida dam olish hududi bilan.",
                  descriptionRu: "Просторный роскошный номер с отдельной зоной отдыха.",
                  descriptionEn: "A spacious luxury suite with a separate lounge area.",
                  pricePerNight: 3000000,
                  capacity: 4,
                  sizeSqm: 60,
                  bedTypeUz: "King-size karavot va divan",
                  bedTypeRu: "Кровать King-size и диван",
                  bedTypeEn: "King-size bed and sofa",
                  imageUrl: "/images/rooms/hotel-9/luxury-suite.jpg",
                  amenitiesUz: ["Wi-Fi", "Konditsioner", "Smart TV", "Mini-bar", "Mehmonxona hududi", "Premium hammom"],
                  amenitiesRu: ["Wi-Fi", "Кондиционер", "Smart TV", "Мини-бар", "Гостиная зона", "Премиальная ванная"],
                  amenitiesEn: ["Wi-Fi", "Air conditioning", "Smart TV", "Minibar", "Lounge area", "Premium bathroom"],
                  totalRooms: 2
                }
              ]
            }
          },
          include: { rooms: true }
        });
      });

      return res.status(201).json({
        message: "Grand Samarkand Hotel va uning 3 ta xonasi muvaffaqiyatli qo'shildi.",
        hotel
      });
    } catch (error) {
      if (error instanceof BookingError) {
        return res.status(error.status).json({
          message: error.message
        });
      }

      console.error("Grand Samarkand qo'shish xatosi:", error);

      return res.status(500).json({
        message:
          error.code === "P2034"
            ? "Ma'lumotlar bazasida vaqtinchalik to'qnashuv yuz berdi. Qayta urinib ko'ring."
            : "Grand Samarkand mehmonxonasini qo'shishda server xatoligi."
      });
    }
  }
);

module.exports = router;