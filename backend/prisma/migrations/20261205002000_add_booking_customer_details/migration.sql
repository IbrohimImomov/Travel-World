-- Add optional customer details to Booking.
-- Existing bookings remain unchanged because all columns are nullable.

ALTER TABLE "Booking"
ADD COLUMN "customerFirstName" TEXT,
ADD COLUMN "customerLastName" TEXT,
ADD COLUMN "customerEmail" TEXT,
ADD COLUMN "customerPhotoPath" TEXT;
