// server.js
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import { v2 as cloudinary } from "cloudinary";
import multer from "multer";

import User from "./model/userSkema.js";
import categoryName from "./model/categorySkema.js";
import ProductModel from "./model/productsSkema.js"; // product model
import Banner from "./model/bannerSkema.js";
import orderInfo from "./model/orderinfoSkema.js";
import OrderReport from "./model/orderReport.js";
import copon from "./model/coponSkema.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer (memory storage)
const upload = multer({ storage: multer.memoryStorage() });

// Middlewares

const allowedOrigins = [
  "https://hasibulgamepoint.com",
  "https://adminhasibul445.hasibulgamepoint.com",
  "http://localhost:5173",
  "https://www.hasibulgamepoint.com",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) === -1) {
        const msg = `The CORS policy for this site does not allow access from the specified Origin: ${origin}`;
        return callback(new Error(msg), false);
      }
      return callback(null, true);
    },
    credentials: true, 
  })
);
app.use(express.json());
app.use(cookieParser());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "HGP",
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

/* ---------- Helper: cloudinary upload from buffer ---------- */
const uploadBufferToCloudinary = (buffer, folder = "product_images") =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });

/* ---------- ROUTES ---------- */

// REGISTER USER
app.post("/register", async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const newUser = new User({ name, email, phone });
    await newUser.save();
    res
      .status(201)
      .json({ message: "User registered successfully", user: newUser });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Something went wrong. Please try again later." });
  }
});

// FIND USER BY EMAIL (query ?email=)
app.get("/users", async (req, res) => {
  try {
    const email = req.query.email;
    if (!email) return res.status(400).json({ error: "Email is required" });
    const foundUser = await User.findOne({ email });
    if (!foundUser) return res.status(404).json({ error: "User not found" });
    res.json(foundUser);
  } catch (err) {
    res.status(500).json({ message: "Network Error." });
  }
});

// VERIFY OR CREATE
app.post("/verifyuser", async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });
    let foundUser = await User.findOne({ email });
    if (!foundUser) {
      foundUser = new User({ name, email, phone });
      await foundUser.save();
    }
    res.json(foundUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// UPDATE USER
app.put("/updateuser/:email", async (req, res) => {
  try {
    const { email } = req.params;
    const { name, phone } = req.body;
    const updatedUser = await User.findOneAndUpdate(
      { email },
      { name, phone },
      { new: true }
    );
    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });
    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

/* ---------- Create category with optional image upload ---------- */
/**
 * POST /product
 * Accepts multipart/form-data:
 *  - productName (text)
 *  - image (file) optional
 *
 * Saves category document with image URL (if provided).
 */
app.post("/product", upload.single("image"), async (req, res) => {
  try {
    const { productName } = req.body;
    if (!productName)
      return res.status(400).json({ error: "Product name is required" });

    const generateId = () =>
      `P${Date.now()}${Math.floor(Math.random() * 1000)}`;

    let imageUrl = null;
    if (req.file && req.file.buffer) {
      // Upload buffer to cloudinary
      const result = await uploadBufferToCloudinary(
        req.file.buffer,
        "product_images"
      );
      imageUrl = result.secure_url;
    }

    const newProduct = new categoryName({
      id: generateId(),
      productName,
      image: imageUrl || null,
    });

    await newProduct.save();

    res
      .status(201)
      .json({ message: "Product added successfully", product: newProduct });
  } catch (err) {
    console.error("Error saving product:", err);
    res.status(500).json({ error: "Failed to save product" });
  }
});

// GET ALL CATEGORIES
app.get("/products", async (req, res) => {
  try {
    const categories = await categoryName.find().sort({ createdAt: -1 });
    res.status(200).json(categories);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// DELETE category by id
app.delete("/delete/category/:id", async (req, res) => {
  console.log(req.params);
  try {
    const deletedCategory = await categoryName.findOneAndDelete({
      id: req.params.id,
    });
    if (!deletedCategory)
      return res.status(404).json({ error: "Category not found" });
    res.status(200).json({
      message: "Category deleted successfully",
      category: deletedCategory,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete category" });
  }
});

/* ---------- Create a product (unit/price/ios) ---------- */
app.post("/create/product", async (req, res) => {
  try {
    const { productName, unit, price, ios } = req.body;

    // ios can be true or false; check for undefined
    if (!productName || !unit || !price || ios === undefined) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const generateId = () =>
      `P${Date.now()}${Math.floor(Math.random() * 1000)}`;

    const newProduct = new ProductModel({
      id: generateId(),
      productName,
      unit,
      price,
      ios,
    });

    await newProduct.save();

    return res
      .status(201)
      .json({ message: "Product created successfully", product: newProduct });
  } catch (err) {
    console.error("Error creating product:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// GET all products
app.get("/getall/products", async (req, res) => {
  try {
    const products = await ProductModel.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// GET by category name (productName)
app.get("/getCategory/product/:name", async (req, res) => {
  try {
    const products = await ProductModel.find({ productName: req.params.name });
    if (!products || products.length === 0)
      return res.status(404).json({ error: "Product not found" });
    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

// GET single product by id
app.get("/get/product/:id", async (req, res) => {
  try {
    const found = await ProductModel.findOne({ id: req.params.id });
    if (!found) return res.status(404).json({ error: "Product not found" });
    res.status(200).json(found);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

// UPDATE product by id
app.put("/update/product/:id", async (req, res) => {
  try {
    const { productName, unit, price, ios } = req.body;
    if (!productName || !unit || !price || ios === undefined) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const updatedProduct = await ProductModel.findOneAndUpdate(
      { id: req.params.id },
      { productName, unit, price, ios },
      { new: true }
    );

    if (!updatedProduct)
      return res.status(404).json({ error: "Product not found" });

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update product" });
  }
});

// DELETE product by id
app.delete("/delete/product/:id", async (req, res) => {
  try {
    const deletedProduct = await ProductModel.findOneAndDelete({
      id: req.params.id,
    });
    if (!deletedProduct)
      return res.status(404).json({ error: "Product not found" });
    res.status(200).json({
      message: "Product deleted successfully",
      product: deletedProduct,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete product" });
  }
});

//banner
app.post("/banner", upload.single("image"), async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ error: "Image is required" });
    }

    const generateId = () =>
      `B${Date.now()}${Math.floor(Math.random() * 1000)}`;

    const result = await uploadBufferToCloudinary(req.file.buffer, "banners");

    const newBanner = new Banner({
      id: generateId(),
      title: "", // no title needed
      image: result.secure_url,
    });

    await newBanner.save();

    res
      .status(201)
      .json({ message: "Banner created successfully", banner: newBanner });
  } catch (err) {
    console.error("Error creating banner:", err);
    res.status(500).json({ error: "Failed to create banner" });
  }
});

// get all banner
app.get("/banners", async (req, res) => {
  try {
    const banners = await Banner.find().sort({ createdAt: -1 });
    res.status(200).json(banners);
  } catch (err) {
    console.error("Error fetching banners:", err);
    res.status(500).json({ error: "Failed to fetch banners" });
  }
});

// Delete Banner by id

app.delete("/delete/banner/:id", async (req, res) => {
  try {
    const deletedBanner = await Banner.findOneAndDelete({ id: req.params.id });
    if (!deletedBanner)
      return res.status(404).json({ error: "Banner not found" });
    res
      .status(200)
      .json({ message: "Banner deleted successfully", banner: deletedBanner });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete banner" });
  }
});

app.post("/create/order", async (req, res) => {
  try {
    const {
      userMail,
      serviceName,
      serviceID,
      accountType,
      accountId,
      accountPassword,
      serviceUnit,
      servicePrice,
      whatsappNumber,
      paymentMethod,
      transitionId,
      orderStatus,
    } = req.body;

    // FIXED VALIDATION
    if (
      !userMail ||
      !serviceName ||
      !serviceID ||
      !accountType ||
      !accountId ||
      !serviceUnit ||
      !servicePrice ||
      !whatsappNumber ||
      !paymentMethod ||
      !transitionId ||
      !orderStatus
    ) {
      return res
        .status(400)
        .json({ error: "All required fields must be filled." });
    }

    // If password is required (all except UID and EA Account)
    if (
      accountType !== "UID" &&
      accountType !== "EA Account" && 
      accountType !== "Supercell mail" &&
      !accountPassword
    ) {
      return res
        .status(400)
        .json({ error: "Password is required for this account type." });
    }

    const generateId = () =>
      `O${Date.now()}dr${Math.floor(Math.random() * 10000)}`;

    const newOrder = new orderInfo({
      id: generateId(),
      userMail,
      serviceName,
      serviceID,
      accountType,
      accountId,
      accountPassword: accountPassword || "",
      serviceUnit,
      servicePrice,
      whatsappNumber,
      paymentMethod,
      transitionId,
      orderStatus,
    });

    console.log(newOrder);
    await newOrder.save();

    return res.status(201).json({
      message: "Order created successfully",
      order: newOrder,
    });
  } catch (err) {
    console.error("Error creating order:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/get/orders/:userMail", async (req, res) => {
  try {
    const { userMail } = req.params;

    if (!userMail) {
      return res.status(400).json({ error: "userMail is required" });
    }

    const orders = await orderInfo.find({ userMail });

    if (!orders || orders.length === 0) {
      return res.status(404).json({ message: "No orders found for this user" });
    }

    return res.status(200).json({
      message: "Orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Get all orders
app.get("/get/orders", async (req, res) => {
  try {
    const orders = await orderInfo.find(); // Fetch all orders from MongoDB

    if (!orders || orders.length === 0) {
      return res.status(404).json({ message: "No orders found" });
    }

    return res.status(200).json({
      message: "All orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.error("Error fetching all orders:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.put("/update/order/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;
    const { orderStatus } = req.body;

    if (!orderStatus) {
      return res.status(400).json({ error: "orderStatus is required" });
    }

    const updatedOrder = await orderInfo.findByIdAndUpdate(
      orderId,
      { orderStatus },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ error: "Order not found" });
    }

    res
      .status(200)
      .json({ message: "Order updated successfully", order: updatedOrder });
  } catch (error) {
    console.error("Error updating order:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


// Delete an order by ID
app.delete("/delete/order/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;

    // Delete order by the custom 'id' field
    const deletedOrder = await orderInfo.findOneAndDelete({ id: orderId });

    if (!deletedOrder) {
      return res.status(404).json({ error: "Order not found" });
    }

    res
      .status(200)
      .json({ message: "Order deleted successfully", order: deletedOrder });
  } catch (error) {
    console.error("Error deleting order:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/record/create/order", async (req, res) => {
  try {
    const {
      orderId,
      userMail,
      serviceName,
      serviceUnit,
      servicePrice,
      transitionId,
    } = req.body;

    // Validate required fields
    if (
      !orderId ||
      !userMail ||
      !serviceName ||
      !serviceUnit ||
      !servicePrice ||
      !transitionId
    ) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Create a new order
    const newOrder = new OrderReport({
      orderId,
      userMail,
      serviceName,
      serviceUnit,
      servicePrice,
      transitionId,
    });

    const savedOrder = await newOrder.save();

    res
      .status(201)
      .json({ message: "Order created successfully", order: savedOrder });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/get/order-records", async (req, res) => {
  try {
    const records = await OrderReport.find().sort({ createdAt: -1 });
    res.status(200).json({ records });
  } catch (error) {
    console.error("Error fetching order records:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// GET /get/order-records/:email
app.get("/get/order-records/email/:email", async (req, res) => {
  try {
    const userEmail = req.params.email;

    if (!userEmail) {
      return res.status(400).json({ error: "Email is required" });
    }

    const records = await OrderReport.find({ userMail: userEmail }).sort({
      createdAt: -1,
    });

    if (!records || records.length === 0) {
      return res.status(404).json({ error: "No records found for this email" });
    }

    res.status(200).json({ records });
  } catch (error) {
    console.error("Error fetching order records by email:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/create/coupon", async (req, res) => {
  try {
    const { code, discount } = req.body;

    if (!code) {
      return res.status(400).json({ error: "Coupon code is required" });
    }

    const existing = await copon.findOne({ code });
    if (existing) {
      return res.status(400).json({ error: "Coupon code already exists" });
    }

    const newCoupon = new copon({ code, discount }); // use correct model
    await newCoupon.save();

    res
      .status(201)
      .json({ message: "Coupon added successfully", coupon: newCoupon });
  } catch (err) {
    console.error("Error adding coupon:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Get all coupons
app.get("/get/coupon", async (req, res) => {
  try {
    const coupons = await copon.find().sort({ createdAt: -1 }); // fetch all coupons, newest first
    res.status(200).json({ coupons });
  } catch (err) {
    console.error("Error fetching coupons:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// GET coupon by code
app.get("/get/coupon/:code", async (req, res) => {
  try {
    const { code } = req.params;

    if (!code) {
      return res.status(400).json({ error: "Coupon code is required" });
    }

    const coupon = await copon.findOne({ code });

    if (!coupon) {
      return res.status(404).json({ error: "Coupon not found" });
    }

    res.status(200).json({ coupon });
  } catch (err) {
    console.error("Error fetching coupon:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Delete a coupon by ID
app.delete("/delete/coupon/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCoupon = await copon.findByIdAndDelete(id);
    if (!deletedCoupon) {
      return res.status(404).json({ error: "Coupon not found" });
    }

    res
      .status(200)
      .json({ message: "Coupon deleted successfully", coupon: deletedCoupon });
  } catch (err) {
    console.error("Error deleting coupon:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

/* ---------- Health ---------- */
app.get("/", (req, res) =>
  res.send({ status: "ok", time: new Date().toISOString() })
);

/* ---------- Start server ---------- */
app.listen(PORT, () => {
  console.log(`ðŸš€ Server running on port ${PORT}`);
});
