// model/bannerSkema.js
import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    image: { type: String, default: null }, // Cloudinary URL
  },
  { timestamps: true }
);

const Banner = mongoose.model("Banner", bannerSchema);

export default Banner;
