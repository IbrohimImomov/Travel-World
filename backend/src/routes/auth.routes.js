const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const router = express.Router();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

function createToken(user) {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET sozlanmagan");
  }

  return jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  );
}

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        message: "Ism, email va parolni kiriting."
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2 || cleanName.length > 100) {
      return res.status(400).json({
        message: "Ism 2 dan 100 belgigacha bo'lishi kerak."
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        message: "Email manzili noto'g'ri."
      });
    }

    if (password.length < 8 || password.length > 72) {
      return res.status(400).json({
        message: "Parol 8 dan 72 belgigacha bo'lishi kerak."
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: cleanEmail }
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Bu email allaqachon ro'yxatdan o'tgan."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name: cleanName,
        email: cleanEmail,
        password: hashedPassword
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    return res.status(201).json({
      message: "Ro'yxatdan o'tish muvaffaqiyatli.",
      user,
      token: createToken(user)
    });
  } catch (error) {
    console.error("Register xatosi:", error);

    if (error.code === "P2002") {
      return res.status(409).json({
        message: "Bu email allaqachon ishlatilgan."
      });
    }

    return res.status(500).json({
      message: "Ro'yxatdan o'tishda server xatosi."
    });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: "Email va parolni kiriting."
      });
    }

    const user = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() }
    });

    if (!user) {
      return res.status(401).json({
        message: "Email yoki parol noto'g'ri."
      });
    }

    const matches = await bcrypt.compare(password, user.password);

    if (!matches) {
      return res.status(401).json({
        message: "Email yoki parol noto'g'ri."
      });
    }

    const publicUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    return res.json({
      message: "Tizimga kirish muvaffaqiyatli.",
      user: publicUser,
      token: createToken(publicUser)
    });
  } catch (error) {
    console.error("Login xatosi:", error);

    return res.status(500).json({
      message: "Tizimga kirishda server xatosi."
    });
  }
});

module.exports = router;
