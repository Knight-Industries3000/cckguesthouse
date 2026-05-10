import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Super Admin ─────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash('Admin@1234!', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@cckovernightstay.com' },
    update: {},
    create: {
      firstName: 'CCK',
      lastName: 'Admin',
      email: 'admin@cckovernightstay.com',
      passwordHash: adminPassword,
      role: 'SUPER_ADMIN',
      isVerified: true,
    },
  });
  console.log(`✅ Admin: ${admin.email}`);

  // ─── Sample Rooms ─────────────────────────────────────────────────────────
  const rooms = [
    {
      roomName: 'The Garden Suite',
      slug: 'the-garden-suite',
      description:
        'A serene haven surrounded by manicured gardens. Features a king bed, private patio, and a deep-soaking tub. Morning light fills the room through floor-to-ceiling windows, creating an atmosphere of pure tranquility.',
      roomType: 'SUITE',
      maxGuests: 2,
      pricePerNight: 3500,
      amenities: ['King Bed', 'Private Patio', 'Deep Soaking Tub', 'Garden View', 'WiFi', 'Mini Bar', 'Air Conditioning'],
      featuredImage: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920',
      gallery: [
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
        'https://images.unsplash.com/photo-1560185009-dddecae3f37f?w=800',
      ],
    },
    {
      roomName: 'The Ivory Loft',
      slug: 'the-ivory-loft',
      description:
        'Our premium penthouse-level suite with panoramic views. An expansive open-plan living space, a private rooftop terrace, and a rainfall shower define this exclusive retreat.',
      roomType: 'PENTHOUSE',
      maxGuests: 4,
      pricePerNight: 6500,
      amenities: ['King Bed', 'Rooftop Terrace', 'Rainfall Shower', 'Panoramic Views', 'Butler Service', 'WiFi', 'Jacuzzi', 'Mini Kitchen'],
      featuredImage: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920',
      gallery: [
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
      ],
    },
    {
      roomName: 'The Amber Room',
      slug: 'the-amber-room',
      description:
        'A warmly decorated deluxe room infused with earthy tones. Featuring a queen bed, a spacious writing desk, and an en-suite bathroom with premium toiletries.',
      roomType: 'DELUXE',
      maxGuests: 2,
      pricePerNight: 2200,
      amenities: ['Queen Bed', 'En-suite Bathroom', 'Writing Desk', 'WiFi', 'Air Conditioning', 'Premium Toiletries'],
      featuredImage: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=1920',
      gallery: [],
    },
    {
      roomName: 'The Meadow Room',
      slug: 'the-meadow-room',
      description:
        'Our welcoming standard room, thoughtfully designed for the discerning solo traveller or couple. Clean lines, a comfortable bed, and all the essentials done beautifully.',
      roomType: 'STANDARD',
      maxGuests: 2,
      pricePerNight: 1500,
      amenities: ['Double Bed', 'En-suite Bathroom', 'WiFi', 'Air Conditioning', 'Smart TV'],
      featuredImage: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1920',
      gallery: [],
    },
    {
      roomName: 'The Family Homestead',
      slug: 'the-family-homestead',
      description:
        'Spacious and welcoming, our family suite features two bedrooms, a shared living area, and a kitchenette — perfect for families seeking comfort and privacy.',
      roomType: 'FAMILY',
      maxGuests: 6,
      pricePerNight: 4200,
      amenities: ['2 Bedrooms', 'Living Area', 'Kitchenette', 'WiFi', 'Air Conditioning', 'Garden Access', 'Smart TV'],
      featuredImage: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1920',
      gallery: [],
    },
  ];

  for (const room of rooms) {
    await prisma.room.upsert({
      where: { slug: room.slug },
      update: {},
      create: {
        ...room,
        amenities: JSON.stringify(room.amenities),
        gallery: JSON.stringify(room.gallery),
      },
    });
    console.log(`✅ Room: ${room.roomName}`);
  }

  console.log('\n✨ Seeding complete!');
  console.log('\nAdmin credentials:');
  console.log('  Email: admin@cckovernightstay.com');
  console.log('  Password: Admin@1234!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
