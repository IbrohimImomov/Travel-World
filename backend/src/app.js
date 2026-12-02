const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const destinationRoutes = require("./routes/destination.routes");
const hotelRoutes = require("./routes/hotel.routes");
const authRoutes = require("./routes/auth.routes");
const bookingRoutes = require("./routes/booking.routes");
const adminRoutes = require("./routes/admin.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../../frontend/qr.html"));
});

app.use(express.static(path.join(__dirname, "../../frontend")));

// Server holatini tekshirish
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Travel World backend ishlayapti"
  });
});

// API marshrutlari
app.use("/api/destinations", destinationRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);

// Serverni ishga tushirish
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `Travel World API http://localhost:${PORT} da ishlayapti`
  );
});