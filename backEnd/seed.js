import mongoose from "mongoose";
import dotenv from "dotenv";
import Category from "./model/categorySkema.js";
import Product from "./model/productsSkema.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/";

const seedDatabase = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI, {
      dbName: "HGP",
    });
    console.log("Connected successfully!");

    // Clear existing data
    console.log("Clearing existing categories and products...");
    await Category.deleteMany({});
    await Product.deleteMany({});

    // 1. Seed Categories
    console.log("Seeding categories...");
    const categories = [
      { id: "c1", productName: "Free Fire", image: "https://play-lh.googleusercontent.com/NEjs0hoD3yUe_r1Kz_P3r06yQfV06sYm2l3q7bKjB2jW_oY3-YxXgYc2jD2WfK2Ubw=w240-h480-rw" },
      { id: "c2", productName: "PUBG Mobile", image: "https://play-lh.googleusercontent.com/JRd05pyBH4HTBlHCgYlN8cb0h-3z7U338uO9gGz5G3-G9gO4mOqT3cRk7aD3r8d8bK8=w240-h480-rw" },
      { id: "c3", productName: "Mobile Legends", image: "https://play-lh.googleusercontent.com/7j4Z-m0hO9YkR4j9Vn8W9p1R8tH_B3c3_Q4R9_8-F9w2F9W5a0Q0b3e5r1F1t4u2Fw=w240-h480-rw" },
      { id: "c4", productName: "Call of Duty", image: "https://play-lh.googleusercontent.com/r_zX1hC6s8Bf2s3O0YjHl0Fq4D6hM5_u4l4I8eN2m9B4P1_5O2v5U3E1v8X4Q2P1M=w240-h480-rw" },
    ];
    await Category.insertMany(categories);

    // 2. Seed Products
    console.log("Seeding products...");
    const products = [
      // Free Fire Packages
      { id: "p1", productName: "Free Fire", unit: "100 Diamonds", price: "90", ios: false },
      { id: "p2", productName: "Free Fire", unit: "210 Diamonds", price: "185", ios: false },
      { id: "p3", productName: "Free Fire", unit: "530 Diamonds", price: "450", ios: false },
      { id: "p4", productName: "Free Fire", unit: "Weekly Pass", price: "170", ios: false },
      { id: "p5", productName: "Free Fire", unit: "Monthly Pass", price: "800", ios: false },

      // PUBG Mobile Packages
      { id: "p6", productName: "PUBG Mobile", unit: "60 UC", price: "110", ios: false },
      { id: "p7", productName: "PUBG Mobile", unit: "325 UC", price: "550", ios: false },
      { id: "p8", productName: "PUBG Mobile", unit: "660 UC", price: "1050", ios: false },
      { id: "p9", productName: "PUBG Mobile", unit: "60 UC (iOS)", price: "120", ios: true },
      { id: "p10", productName: "PUBG Mobile", unit: "325 UC (iOS)", price: "580", ios: true },

      // Mobile Legends Packages
      { id: "p11", productName: "Mobile Legends", unit: "86 Diamonds", price: "150", ios: false },
      { id: "p12", productName: "Mobile Legends", unit: "172 Diamonds", price: "300", ios: false },
      { id: "p13", productName: "Mobile Legends", unit: "257 Diamonds", price: "450", ios: false },

      // Call of Duty Packages
      { id: "p14", productName: "Call of Duty", unit: "80 CP", price: "95", ios: false },
      { id: "p15", productName: "Call of Duty", unit: "420 CP", price: "470", ios: false },
      { id: "p16", productName: "Call of Duty", unit: "880 CP", price: "950", ios: false },
    ];
    await Product.insertMany(products);

    console.log("Database seeded successfully with dummy categories and products!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
