import { sql } from "../config/db.js";

const SAMPLE_PRODUCT = [
  {
    name: "LED Gaming Moniter",
    price: 449.99,
    image:
      "https://media.istockphoto.com/id/499055499/photo/modern-monitor-isolated-on-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=uxkLGHpc-Ngdrf3Q42PuRJ3AcfBtAYFFGzdSUDR_zLc=",
  },
  {
    name: "Smart Home Speaker",
    price: 159.99,
    image:
      "https://images.unsplash.com/photo-1650682009477-52fd77302b78?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFNtYXJ0JTIwSG9tZSUyMFNwZWFrZXJ8ZW58MHx8MHx8fDA%3D",
  },
  {
    name: "Wireless Gaming Mouse",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1660491083562-d91a64d6ea9c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8V2lyZWxlc3MlMjBHYW1pbmclMjBNb3VzZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Minismaollest Backup",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QmFja3BhY2t8ZW58MHx8MHx8fDA%3D",
  },
  {
    name: "4K Ultra HD Camera",
    price: 899.99,
    image:
      "https://images.unsplash.com/photo-1617468264185-e6535390e9a4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fDRLJTIwVWx0cmElMjBIRCUyMENhbWVyYXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Smart Watch Pro",
    price: 249.99,
    image:
      "https://images.unsplash.com/photo-1655215920713-94440bf7213f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U21hcnQlMjBXYXRjaCUyMFByb3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Mechanical Gaming Keybord",
    price: 159.99,
    image:
      "https://plus.unsplash.com/premium_photo-1677870728087-2257ce93bfe9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8R2FtaW5nJTIwS2V5Ym9yZHxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Premium Wireless Headphones",
    price: 229.99,
    image:
      "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGVhZHBob25lfGVufDB8fDB8fHww",
  },

];

async function seedDatabase() {
  try {
    await sql`TRUNCATE TABLE products RESTART IDENTITY`;
    for (const product of SAMPLE_PRODUCT) {
      await sql`
        INSERT INTO products (name,price,image) 
        VALUES (${product.name},${product.price},${product.image})`;
    }
    console.log("Database seeds successfully");
    process.exit(0);
  } catch (error) {
    console.error("Error seeds Database:",error)
    process.exit(1)
  }
}


seedDatabase();