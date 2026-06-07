// model/bannerSkema.js
import mongoose from "mongoose";

const coponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    discount: { type: Number, default: null }, // Cloudinary URL
  },
  { timestamps: true }
);

const copon = mongoose.model("coponSchema", coponSchema);

export default copon;
