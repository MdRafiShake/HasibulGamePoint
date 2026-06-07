import mongoose from "mongoose";

const orderRecord= new mongoose.Schema(
  {
    orderId: { type: String, required: true },
    userMail: { type: String, required: true, trim: true },
    serviceName: { type: String, required: true, trim: true },

    serviceUnit: { type: String, required: true, trim: true },
    servicePrice: { type: String, required: true, trim: true },

    transitionId: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const orderInfo = mongoose.model("OrderRecord", orderRecord);

export default orderInfo;
