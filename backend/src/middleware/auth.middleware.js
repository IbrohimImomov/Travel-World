const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : null;

  if (!token) {
    return res.status(401).json({
      message: "Kirish talab qilinadi. JWT token yuboring."
    });
  }

  if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET .env faylida sozlanmagan.");

    return res.status(500).json({
      message: "Server autentifikatsiyasi sozlanmagan."
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!Number.isInteger(decoded.userId) || decoded.userId < 1) {
      return res.status(401).json({
        message: "JWT token ma'lumotlari noto'g'ri."
      });
    }

    req.user = {
      userId: decoded.userId,
      role: decoded.role
    };

    next();
  } catch (error) {
    return res.status(401).json({
      message: "JWT token yaroqsiz yoki muddati tugagan."
    });
  }
}

module.exports = authenticateToken;
