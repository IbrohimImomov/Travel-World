const sharp = require("sharp");

const allowedFormats = {
  "image/jpeg": "jpeg",
  "image/png": "png",
  "image/webp": "webp"
};

async function isValidImage(buffer, mimeType) {
  try {
    if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
      return false;
    }

    if (buffer.length > 5 * 1024 * 1024) {
      return false;
    }

    const expectedFormat = allowedFormats[mimeType];

    if (!expectedFormat) {
      return false;
    }

    const options = {
      limitInputPixels: 40000000,
      failOn: "truncated"
    };

    const metadata = await sharp(buffer, options).metadata();

    if (
      metadata.format !== expectedFormat ||
      !metadata.width ||
      !metadata.height ||
      metadata.width < 100 ||
      metadata.height < 100
    ) {
      return false;
    }

    await sharp(buffer, options)
      .raw()
      .toBuffer();

    return true;
  } catch (error) {
    return false;
  }
}

module.exports = {
  isValidImage
};
