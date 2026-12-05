const multer = require("multer");
const { isValidImage } = require("../service/image-validator");

const allowedMimeTypes = [
  "image/jpeg",
  "image/png",
  "image/webp"
];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1
  },
  fileFilter: (req, file, callback) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return callback(
        new Error("Faqat JPEG, PNG yoki WebP formatidagi rasm qabul qilinadi.")
      );
    }

    callback(null, true);
  }
});

function uploadCustomerPhoto(req, res, next) {
  upload.single("customerPhoto")(req, res, async (error) => {
    if (error) {
      const message =
        error.code === "LIMIT_FILE_SIZE"
          ? "Rasm hajmi 5 MB dan oshmasligi kerak."
          : error.message || "Rasmni yuklashda xatolik yuz berdi.";

      return res.status(400).json({ message });
    }

    try {
      if (req.file) {
        console.log("Mijoz rasmi qabul qilindi:", {
          sizeBytes: req.file.size,
          mimeType: req.file.mimetype
        });

        const valid = await isValidImage(req.file.buffer, req.file.mimetype);

        if (!valid) {
          return res.status(400).json({
            message: "Yuborilgan fayl haqiqiy rasm emas."
          });
        }
      }

      return next();
    } catch (validationError) {
      console.error("Mijoz rasmini tekshirish xatosi:", validationError);

      return res.status(400).json({
        message: "Rasmni tekshirishda xatolik yuz berdi."
      });
    }
  });
}

module.exports = uploadCustomerPhoto;
