const signatures = {
  "image/jpeg": [
    Buffer.from([0xFF, 0xD8, 0xFF])
  ],
  "image/png": [
    Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A])
  ]
};

function isValidImage(buffer, mimeType) {
  if (!Buffer.isBuffer(buffer)) {
    return false;
  }

  if (mimeType === "image/webp") {
    return (
      buffer.length >= 12 &&
      buffer.toString("ascii", 0, 4) === "RIFF" &&
      buffer.toString("ascii", 8, 12) === "WEBP"
    );
  }

  const allowedSignatures = signatures[mimeType];

  if (!allowedSignatures) {
    return false;
  }

  return allowedSignatures.some((signature) =>
    buffer.subarray(0, signature.length).equals(signature)
  );
}

module.exports = {
  isValidImage
};
