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
  upload.single("customerPhoto")(req, res, (error) => {
    if (error) {
      const message =
        error.code === "LIMIT_FILE_SIZE"
          ? "Rasm hajmi 5 MB dan oshmasligi kerak."
          : error.message || "Rasmni yuklashda xatolik yuz berdi.";

      return res.status(400).json({ message });
    }

    if (req.file && !isValidImage(req.file.buffer, req.file.mimetype)) {
      return res.status(400).json({
        message: "Yuborilgan fayl haqiqiy rasm emas."
      });
    }

    next();
  });
}

module.exports = uploadCustomerPhoto;
