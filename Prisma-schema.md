# Prisma Schema Example

model User {
  id            String   @id @default(uuid())
  firstName     String
  lastName      String
  email         String   @unique
  passwordHash  String
  role          String
  bookings      Booking[]
  createdAt     DateTime @default(now())
}

model Room {
  id             String   @id @default(uuid())
  roomName       String
  slug           String   @unique
  description    String
  roomType       String
  pricePerNight  Float
  maxGuests      Int
  bookings       Booking[]
  createdAt      DateTime @default(now())
}

model Booking {
  id               String   @id @default(uuid())
  bookingReference String   @unique
  guest             User     @relation(fields: [guestId], references: [id])
  guestId           String
  room              Room     @relation(fields: [roomId], references: [id])
  roomId            String
  checkIn           DateTime
  checkOut          DateTime
  totalPrice        Float
  status            String
  paymentStatus     String
  createdAt         DateTime @default(now())
}