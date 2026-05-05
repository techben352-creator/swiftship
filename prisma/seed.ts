import { PrismaClient, PackageStatus, ServiceType } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const connectionString = process.env.DATABASE_URL ?? "";
const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin
  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || "Swift@Admin2026",
    12
  );

  await prisma.admin.upsert({
    where: { email: "admin@swiftship.com" },
    update: {},
    create: {
      email: "admin@swiftship.com",
      password: hashedPassword,
      name: "SwiftShip Admin",
    },
  });

  console.log("✅ Admin created");

  // Seed packages
  const packages = [
    {
      trackingCode: "SWF-84291-KA",
      status: PackageStatus.IN_TRANSIT,
      productName: "Apple MacBook Pro M4",
      productType: "Electronics",
      weight: "2.1 kg",
      dimensions: "36 × 25 × 2 cm",
      declaredValue: "$2,499",
      senderName: "TechWorld Inc.",
      senderAddress: "350 5th Ave",
      senderCity: "New York",
      senderCountry: "USA",
      recipientName: "James Okafor",
      recipientAddress: "14 Baker Street",
      recipientCity: "London",
      recipientCountry: "UK",
      recipientPhone: "+44 7911 123456",
      recipientEmail: "james.okafor@email.com",
      origin: "New York, USA",
      destination: "London, UK",
      serviceType: ServiceType.EXPRESS,
      currentLocation: "Mid-Atlantic Ocean",
      currentLat: 45.5,
      currentLng: -28.0,
      estimatedDelivery: "2026-05-03",
      history: {
        create: [
          {
            status: "Package Picked Up",
            location: "New York, USA",
            description: "Package collected from sender. Ready for dispatch.",
            lat: 40.7128,
            lng: -74.006,
          },
          {
            status: "Departed Origin",
            location: "JFK Airport, New York",
            description: "Package departed JFK International Airport.",
            lat: 40.6413,
            lng: -73.7781,
          },
          {
            status: "In Transit",
            location: "Mid-Atlantic Ocean",
            description: "Package is airborne and on route to destination.",
            lat: 45.5,
            lng: -28.0,
          },
        ],
      },
    },
    {
      trackingCode: "SWF-37164-PM",
      status: PackageStatus.OUT_FOR_DELIVERY,
      productName: "Milan Fashion Collection",
      productType: "Clothing & Accessories",
      weight: "4.5 kg",
      dimensions: "60 × 40 × 30 cm",
      declaredValue: "$890",
      senderName: "Milan Fashion House",
      senderAddress: "Via Montenapoleone 21",
      senderCity: "Milan",
      senderCountry: "Italy",
      recipientName: "Aisha Mohammed",
      recipientAddress: "45 Al Wasl Road",
      recipientCity: "Dubai",
      recipientCountry: "UAE",
      recipientPhone: "+971 50 123 4567",
      recipientEmail: "aisha.m@email.com",
      origin: "Milan, Italy",
      destination: "Dubai, UAE",
      serviceType: ServiceType.STANDARD,
      currentLocation: "Dubai, UAE",
      currentLat: 25.2048,
      currentLng: 55.2708,
      estimatedDelivery: "2026-04-28",
      history: {
        create: [
          {
            status: "Package Picked Up",
            location: "Milan, Italy",
            description: "Package collected from Milan Fashion House.",
            lat: 45.4654,
            lng: 9.1859,
          },
          {
            status: "Departed Origin",
            location: "Malpensa Airport, Milan",
            description: "Package departed Milan Malpensa Airport.",
            lat: 45.6306,
            lng: 8.7281,
          },
          {
            status: "Arrived at Hub",
            location: "Dubai International Airport",
            description: "Package arrived at Dubai hub. Customs cleared.",
            lat: 25.2532,
            lng: 55.3657,
          },
          {
            status: "Out for Delivery",
            location: "Dubai, UAE",
            description: "Package loaded onto delivery vehicle. En route to recipient.",
            lat: 25.2048,
            lng: 55.2708,
          },
        ],
      },
    },
    {
      trackingCode: "SWF-10573-RC",
      status: PackageStatus.DELIVERED,
      productName: "Legal Documents Set",
      productType: "Documents",
      weight: "0.3 kg",
      dimensions: "32 × 24 × 1 cm",
      declaredValue: "Confidential",
      senderName: "Global Law Partners LLP",
      senderAddress: "88 Wood Street",
      senderCity: "London",
      senderCountry: "UK",
      recipientName: "Carlos Reyes",
      recipientAddress: "Av. Reforma 296",
      recipientCity: "Mexico City",
      recipientCountry: "Mexico",
      recipientPhone: "+52 55 1234 5678",
      recipientEmail: "c.reyes@lawfirm.mx",
      origin: "London, UK",
      destination: "Mexico City, Mexico",
      serviceType: ServiceType.OVERNIGHT,
      currentLocation: "Mexico City, Mexico",
      currentLat: 19.4326,
      currentLng: -99.1332,
      estimatedDelivery: "2026-04-26",
      history: {
        create: [
          {
            status: "Package Picked Up",
            location: "London, UK",
            description: "Documents collected from Global Law Partners.",
            lat: 51.5074,
            lng: -0.1278,
          },
          {
            status: "Departed Origin",
            location: "Heathrow Airport, London",
            description: "Package departed Heathrow Airport.",
            lat: 51.47,
            lng: -0.4543,
          },
          {
            status: "Transit Hub",
            location: "Miami, USA",
            description: "Package transiting through Miami International.",
            lat: 25.7617,
            lng: -80.1918,
          },
          {
            status: "Delivered",
            location: "Mexico City, Mexico",
            description: "Package successfully delivered. Signed by C. Reyes.",
            lat: 19.4326,
            lng: -99.1332,
          },
        ],
      },
    },
  ];

  for (const pkg of packages) {
    await prisma.package.upsert({
      where: { trackingCode: pkg.trackingCode },
      update: {},
      create: pkg,
    });
  }

  console.log("✅ Packages seeded");
  console.log("✅ Database ready");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });