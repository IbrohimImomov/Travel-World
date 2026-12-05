const express = require("express");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const authenticateToken = require("../middleware/auth.middleware");
const uploadCustomerPhoto = require("../middleware/upload.middleware");
const { validateCustomerDetails } = require("../service/customer-validator");
const {
  uploadCustomerPhoto: saveCustomerPhoto,
  deleteCustomerPhoto
} = require("../service/storage.service");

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

// YYYY-MM-DD sanasini tekshirish
function parseDate(dateString) {
  if (
    typeof dateString !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(dateString)
  ) {
    return null;
  }

  const date = new Date(`${dateString}T00:00:00.000Z`);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== dateString
  ) {
    return null;
  }

  return date;
}

// Mijozga maxfiy Supabase fayl yo'lini qaytarmaslik.
function hideCustomerPhotoPath(booking) {
  if (!booking) return booking;

  const { customerPhotoPath, ...safeBooking } = booking;
  return safeBooking;
}

// Tranzaksiyani serializable rejimida bajarish va
// PostgreSQL/Prisma to'qnashuvlarida uch martagacha urinish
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

// GET /api/bookings/my
// Foydalanuvchining bronlarini olish
router.get("/my", authenticateToken, async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: {
        userId: req.user.userId
      },
      include: {
        hotel: true,
        room: true,
        tour: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    return res.status(200).json({
      count: bookings.length,
      bookings: bookings.map(hideCustomerPhotoPath)
    });
  } catch (error) {
    console.error("Bronlarni olish xatosi:", error);

    return res.status(500).json({
      message: "Bronlarni olishda server xatoligi."
    });
  }
});

// POST /api/bookings
// Yangi tur yoki mehmonxona broni yaratish
router.post("/", authenticateToken, uploadCustomerPhoto, async (req, res) => {
  let uploadedPhotoPath = null;

  try {
    const { tourId, hotelId, roomId, people, startDate, endDate } = req.body;

    const customerValidation = validateCustomerDetails(req.body);

    if (!customerValidation.valid) {
      return res.status(400).json({
        message: customerValidation.message
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Mijoz rasmini yuklash majburiy."
      });
    }

    const customerDetails = customerValidation.data;

    const userId = req.user.userId;
    const parsedPeople = Number(people);

    const parsedTourId =
      tourId == null || tourId === "" ? null : Number(tourId);

    const parsedHotelId =
      hotelId == null || hotelId === "" ? null : Number(hotelId);

    const parsedRoomId =
      roomId == null || roomId === "" ? null : Number(roomId);

    if (
      !Number.isInteger(parsedPeople) ||
      parsedPeople < 1 ||
      parsedPeople > 20
    ) {
      return res.status(400).json({
        message: "Mehmonlar soni 1 dan 20 gacha bo'lishi kerak."
      });
    }

    if ((parsedTourId === null) === (parsedHotelId === null)) {
      return res.status(400).json({
        message: "Tur yoki mehmonxonadan bittasini tanlang."
      });
    }

    const start = parseDate(startDate);

    if (!start) {
      return res.status(400).json({
        message: "Kelish sanasi noto'g'ri. YYYY-MM-DD formatidan foydalaning."
      });
    }

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    if (start < today) {
      return res.status(400).json({
        message: "O'tgan sanaga bron qilib bo'lmaydi."
      });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true }
    });

    if (!user) {
      return res.status(401).json({
        message: "Foydalanuvchi topilmadi. Qayta tizimga kiring."
      });
    }

    let bookingData;

    // TUR BRONI
    if (parsedTourId !== null) {
      if (!Number.isInteger(parsedTourId) || parsedTourId < 1) {
        return res.status(400).json({
          message: "Tur ID raqami noto'g'ri."
        });
      }

      const tour = await prisma.tour.findUnique({
        where: { id: parsedTourId }
      });

      if (!tour) {
        return res.status(404).json({
          message: "Tur topilmadi."
        });
      }

      const totalPrice = Number(tour.price) * parsedPeople;

      if (!Number.isFinite(totalPrice) || totalPrice <= 0) {
        return res.status(400).json({
          message: "Tur narxi noto'g'ri sozlangan."
        });
      }

      // Rasm barcha bron tekshiruvlaridan keyin saqlanadi.
      uploadedPhotoPath = await saveCustomerPhoto(req.file);

      // Joylar PENDING vaqtida kamaytirilmaydi.
      // Joylar faqat administrator tasdiqlaganda band qilinadi.
      bookingData = {
        userId,
        tourId: tour.id,
        people: parsedPeople,
        totalPrice,
        startDate: start,
        status: "PENDING",
        ...customerDetails,
        customerPhotoPath: uploadedPhotoPath
      };

      const booking = await prisma.booking.create({
        data: bookingData,
        include: {
          hotel: true,
          room: true,
          tour: true
        }
      });

      return res.status(201).json({
        message: "Bron muvaffaqiyatli yaratildi.",
        booking: hideCustomerPhotoPath(booking)
      });
    }

    // MEHMONXONA BRONI
    if (!Number.isInteger(parsedHotelId) || parsedHotelId < 1) {
      return res.status(400).json({
        message: "Mehmonxona ID raqami noto'g'ri."
      });
    }

    const end = parseDate(endDate);

    if (!end || end <= start) {
      return res.status(400).json({
        message: "Chiqish sanasi kelish sanasidan keyin bo'lishi kerak."
      });
    }

    const millisecondsPerDay = 24 * 60 * 60 * 1000;
    const nights =
      (end.getTime() - start.getTime()) / millisecondsPerDay;

    if (!Number.isInteger(nights) || nights < 1 || nights > 90) {
      return res.status(400).json({
        message: "Mehmonxonani 1 dan 90 kechagacha bron qilish mumkin."
      });
    }

    const hotel = await prisma.hotel.findUnique({
      where: { id: parsedHotelId }
    });

    if (!hotel) {
      return res.status(404).json({
        message: "Mehmonxona topilmadi."
      });
    }

    if (!Number.isInteger(parsedRoomId) || parsedRoomId < 1) {
      return res.status(400).json({
        message: "Bron qilish uchun xonani tanlang."
      });
    }

    const room = await prisma.room.findUnique({
      where: { id: parsedRoomId }
    });

    if (!room || room.hotelId !== hotel.id) {
      return res.status(404).json({
        message: "Tanlangan xona ushbu mehmonxonaga tegishli emas."
      });
    }

    if (parsedPeople > room.capacity) {
      return res.status(400).json({
        message: `Tanlangan xona ko'pi bilan ${room.capacity} kishiga mo'ljallangan.`
      });
    }

    const pricePerNight = Number(room.pricePerNight);

    if (!Number.isFinite(pricePerNight) || pricePerNight <= 0) {
      return res.status(400).json({
        message: "Xona narxi noto'g'ri sozlangan."
      });
    }

    const totalPrice = pricePerNight * nights;

    bookingData = {
      userId,
      hotelId: hotel.id,
      roomId: room.id,
      people: parsedPeople,
      totalPrice,
      startDate: start,
      endDate: end,
      status: "PENDING"
    };

    uploadedPhotoPath = await saveCustomerPhoto(req.file);

    Object.assign(bookingData, customerDetails, {
      customerPhotoPath: uploadedPhotoPath
    });

    // Sanalar to'qnashuvini tekshirish va bron yaratish
    // bitta serializable tranzaksiyada bajariladi.
    const booking = await runSerializable(async (tx) => {
      // Tanlangan xona turidagi band bronlar va eski,
      // xona tanlanmagan mehmonxona bronlari hisobga olinadi.
      const occupiedRooms = await tx.booking.count({
        where: {
          hotelId: hotel.id,
          status: { in: ["PENDING", "CONFIRMED"] },
          startDate: { lt: end },
          endDate: { gt: start },
          OR: [
            { roomId: room.id },
            { roomId: null }
          ]
        }
      });

      if (occupiedRooms >= room.totalRooms) {
        throw new BookingError(
          409,
          "Bu xona turi tanlangan sanalarda band. Boshqa xona yoki sanalarni tanlang."
        );
      }

      return tx.booking.create({
        data: bookingData,
        include: {
          hotel: true,
          room: true,
          tour: true
        }
      });
    });

    return res.status(201).json({
      message: "Bron muvaffaqiyatli yaratildi.",
      booking: hideCustomerPhotoPath(booking)
    });
  } catch (error) {
    if (uploadedPhotoPath) {
      await deleteCustomerPhoto(uploadedPhotoPath).catch(() => {});
    }

    if (error instanceof BookingError) {
      return res.status(error.status).json({
        message: error.message
      });
    }

    console.error("Bron yaratish xatosi:", error);

    return res.status(500).json({
      message:
        error.code === "P2034"
          ? "Bron bir vaqtda boshqa so'rov bilan to'qnashdi. Qayta urinib ko'ring."
          : "Bron yaratishda server xatoligi."
    });
  }
});

// PATCH /api/bookings/:id/cancel
// Faqat foydalanuvchining o'z bronini bekor qilish
router.patch("/:id/cancel", authenticateToken, async (req, res) => {
  try {
    const bookingId = Number(req.params.id);

    if (!Number.isInteger(bookingId) || bookingId < 1) {
      return res.status(400).json({
        message: "Bron ID raqami noto'g'ri."
      });
    }

    const updatedBooking = await runSerializable(async (tx) => {
      const booking = await tx.booking.findUnique({
        where: { id: bookingId }
      });

      if (!booking) {
        throw new BookingError(404, "Bron topilmadi.");
      }

      if (booking.userId !== req.user.userId) {
        throw new BookingError(
          403,
          "Faqat o'zingizning broningizni bekor qilishingiz mumkin."
        );
      }

      if (!["PENDING", "CONFIRMED"].includes(booking.status)) {
        throw new BookingError(
          409,
          "Faqat kutilayotgan yoki tasdiqlangan bronni bekor qilish mumkin."
        );
      }

      // Tasdiqlangan tur bronida joylarni qaytarish.
      // Bu o'zgarish bron bekor qilinishi bilan bir tranzaksiyada bajariladi.
      if (booking.status === "CONFIRMED" && booking.tourId) {
        await tx.tour.update({
          where: { id: booking.tourId },
          data: {
            availableSeats: {
              increment: booking.people
            }
          }
        });
      }

      const result = await tx.booking.updateMany({
        where: {
          id: bookingId,
          userId: req.user.userId,
          status: booking.status
        },
        data: {
          status: "CANCELLED"
        }
      });

      if (result.count !== 1) {
        throw new BookingError(
          409,
          "Bron holati o'zgargan. Sahifani yangilab qayta urinib ko'ring."
        );
      }

      return tx.booking.findUnique({
        where: { id: bookingId },
        include: {
          hotel: true,
          room: true,
          tour: true
        }
      });
    });

    return res.status(200).json({
      message: "Bron muvaffaqiyatli bekor qilindi.",
      booking: hideCustomerPhotoPath(updatedBooking)
    });
  } catch (error) {
    if (error instanceof BookingError) {
      return res.status(error.status).json({
        message: error.message
      });
    }

    console.error("Bronni bekor qilish xatosi:", error);

    return res.status(500).json({
      message:
        error.code === "P2034"
          ? "Bron bir vaqtda boshqa so'rov bilan to'qnashdi. Qayta urinib ko'ring."
          : "Bronni bekor qilishda server xatoligi."
    });
  }
});


// Mijoz faqat qayta yuborish so'ralgan o'z bronini yangilashi mumkin.
router.patch("/:id/resubmit", authenticateToken, uploadCustomerPhoto, async (req, res) => {
  let uploadedPhotoPath = null;
  let databaseUpdated = false;

  try {
    const bookingId = Number(req.params.id);

    if (!Number.isInteger(bookingId) || bookingId < 1) {
      return res.status(400).json({
        message: "Bron ID raqami noto'g'ri."
      });
    }

    const customerValidation = validateCustomerDetails(req.body);

    if (!customerValidation.valid) {
      return res.status(400).json({
        message: customerValidation.message || "Mijoz ma'lumotlarini to'g'ri kiriting."
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Yangi mijoz suratini yuklash majburiy."
      });
    }

    uploadedPhotoPath = await saveCustomerPhoto(req.file);

    const result = await runSerializable(async (tx) => {
      const booking = await tx.booking.findUnique({
        where: { id: bookingId }
      });

      if (!booking) {
        throw new BookingError(404, "Bron topilmadi.");
      }

      if (booking.userId !== req.user.userId) {
        throw new BookingError(
          403,
          "Faqat o'zingizning broningizni yangilashingiz mumkin."
        );
      }

      if (booking.status !== "RETRY_REQUESTED") {
        throw new BookingError(
          409,
          "Bu bron uchun qayta ma'lumot yuborish so'ralmagan."
        );
      }

      const updated = await tx.booking.updateMany({
        where: {
          id: bookingId,
          userId: req.user.userId,
          status: "RETRY_REQUESTED"
        },
        data: {
          customerFirstName: customerValidation.data.customerFirstName,
          customerLastName: customerValidation.data.customerLastName,
          customerEmail: customerValidation.data.customerEmail,
          customerPhotoPath: uploadedPhotoPath,
          status: "PENDING"
        }
      });

      if (updated.count !== 1) {
        throw new BookingError(
          409,
          "Bron holati o'zgargan. Sahifani yangilab qayta urinib ko'ring."
        );
      }

      const updatedBooking = await tx.booking.findUnique({
        where: { id: bookingId },
        include: {
          hotel: true,
          room: true,
          tour: true
        }
      });

      return {
        booking: updatedBooking,
        oldPhotoPath: booking.customerPhotoPath
      };
    });

    databaseUpdated = true;

    if (result.oldPhotoPath) {
      try {
        await deleteCustomerPhoto(result.oldPhotoPath);
      } catch (cleanupError) {
        console.error("Eski mijoz suratini o'chirishda xatolik:", cleanupError);
      }
    }

    return res.status(200).json({
      message: "Ma'lumotlaringiz qayta yuborildi. Bron yana ko'rib chiqish uchun yuborildi.",
      booking: hideCustomerPhotoPath(result.booking)
    });
  } catch (error) {
    if (uploadedPhotoPath && !databaseUpdated) {
      try {
        await deleteCustomerPhoto(uploadedPhotoPath);
      } catch (cleanupError) {
        console.error("Yangi mijoz suratini tozalashda xatolik:", cleanupError);
      }
    }

    if (error instanceof BookingError) {
      return res.status(error.status).json({
        message: error.message
      });
    }

    console.error("Bron ma'lumotlarini qayta yuborish xatosi:", error);

    return res.status(500).json({
      message:
        error.code === "P2034"
          ? "Bron bir vaqtda boshqa so'rov bilan to'qnashdi. Qayta urinib ko'ring."
          : "Ma'lumotlarni qayta yuborishda server xatoligi."
    });
  }
});

module.exports = router;