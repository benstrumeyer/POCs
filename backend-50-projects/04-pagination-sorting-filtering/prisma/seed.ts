import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = ["electronics", "clothing", "books", "home", "sports"];

const productTemplates: Record<string, string[]> = {
  electronics: [
    "Wireless Headphones",
    "Bluetooth Speaker",
    "USB-C Hub",
    "Mechanical Keyboard",
    "Gaming Mouse",
    "Webcam",
    "Monitor Stand",
    "Power Bank",
    "Smart Watch",
    "Tablet Stand",
    "HDMI Cable",
    "Wireless Charger",
    "External SSD",
    "LED Desk Lamp",
    "Noise Cancelling Earbuds",
  ],
  clothing: [
    "Cotton T-Shirt",
    "Denim Jeans",
    "Wool Sweater",
    "Running Shoes",
    "Baseball Cap",
    "Leather Belt",
    "Silk Scarf",
    "Down Jacket",
    "Cargo Pants",
    "Polo Shirt",
    "Linen Shorts",
    "Fleece Hoodie",
    "Dress Socks",
    "Rain Coat",
    "Beanie Hat",
  ],
  books: [
    "TypeScript Handbook",
    "Node.js in Action",
    "Clean Code",
    "Design Patterns",
    "The Pragmatic Programmer",
    "Refactoring",
    "Domain-Driven Design",
    "System Design Interview",
    "Algorithms Unlocked",
    "Database Internals",
    "Web Development Guide",
    "API Design Patterns",
    "Microservices Architecture",
    "Testing Best Practices",
    "DevOps Handbook",
  ],
  home: [
    "Ceramic Mug",
    "Cutting Board",
    "Throw Pillow",
    "Scented Candle",
    "Wall Clock",
    "Picture Frame",
    "Door Mat",
    "Plant Pot",
    "Kitchen Scale",
    "Storage Basket",
    "Table Lamp",
    "Coaster Set",
    "Dish Towel",
    "Spice Rack",
    "Utensil Holder",
  ],
  sports: [
    "Yoga Mat",
    "Resistance Bands",
    "Jump Rope",
    "Water Bottle",
    "Foam Roller",
    "Dumbbell Set",
    "Running Armband",
    "Gym Bag",
    "Sweatband",
    "Pull-Up Bar",
    "Ab Wheel",
    "Tennis Balls",
    "Cycling Gloves",
    "Swim Goggles",
    "Ankle Weights",
  ],
};

const adjectives = [
  "Premium",
  "Deluxe",
  "Pro",
  "Ultra",
  "Classic",
  "Modern",
  "Compact",
  "Advanced",
  "Essential",
  "Elite",
  "Eco",
  "Vintage",
  "Slim",
  "Turbo",
  "Max",
];

function randomFloat(min: number, max: number): number {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const priceRanges: Record<string, [number, number]> = {
  electronics: [9.99, 299.99],
  clothing: [12.99, 149.99],
  books: [7.99, 59.99],
  home: [4.99, 89.99],
  sports: [6.99, 119.99],
};

async function main() {
  console.log("Seeding database with 1050 products...");

  await prisma.product.deleteMany();

  const products = [];

  for (let i = 0; i < 1050; i++) {
    const category = categories[i % categories.length];
    const templates = productTemplates[category];
    const baseName = templates[i % templates.length];
    const adjective = adjectives[Math.floor(i / categories.length) % adjectives.length];
    const [minPrice, maxPrice] = priceRanges[category];

    products.push({
      name: `${adjective} ${baseName}`,
      description: `High-quality ${adjective.toLowerCase()} ${baseName.toLowerCase()} for ${category} enthusiasts. Item #${i + 1}.`,
      price: randomFloat(minPrice, maxPrice),
      category,
      inStock: Math.random() > 0.15,
      createdAt: new Date(
        Date.now() - Math.floor(Math.random() * 90 * 24 * 60 * 60 * 1000)
      ),
    });
  }

  // Batch insert in chunks of 100
  for (let i = 0; i < products.length; i += 100) {
    const chunk = products.slice(i, i + 100);
    await prisma.product.createMany({ data: chunk });
  }

  const count = await prisma.product.count();
  console.log(`Seeded ${count} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
