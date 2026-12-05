const { randomUUID } = require("crypto");
const { supabase, bucketName } = require("./supabase");
const { isValidImage } = require("./image-validator");

const fileExtensions = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp"
};

async function uploadCustomerPhoto(file) {
  if (!file || !Buffer.isBuffer(file.buffer)) {
    throw new Error("Mijoz rasmi yuborilmadi.");
  }

  const extension = fileExtensions[file.mimetype];

  if (!extension || !(await isValidImage(file.buffer, file.mimetype))) {
    throw new Error("Rasm buzilgan yoki formati haqiqiy emas.");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Rasm hajmi 5 MB dan oshmasligi kerak.");
  }

  const filePath = `customer-photos/${randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from(bucketName)
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
      upsert: false
    });

  if (error) {
    console.error("Supabase mijoz rasmini yuklash xatosi:", error.message);
    throw new Error("Mijoz rasmini saqlashda xatolik yuz berdi.");
  }

  return filePath;
}

async function deleteCustomerPhoto(filePath) {
  if (
    typeof filePath !== "string" ||
    !filePath.startsWith("customer-photos/")
  ) {
    return;
  }

  const { error } = await supabase.storage
    .from(bucketName)
    .remove([filePath]);

  if (error) {
    throw new Error("Mijoz rasmini o'chirishda xatolik yuz berdi.");
  }
}

module.exports = {
  uploadCustomerPhoto,
  deleteCustomerPhoto
};
