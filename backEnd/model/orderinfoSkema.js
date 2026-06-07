import mongoose from "mongoose";

const orderinfoSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    userMail: { type: String, required: true, trim: true },
    serviceName: { type: String, required: true, trim: true },
    serviceID: { type: String, required: true, trim: true },

    accountType: { type: String, required: true, trim: true },
    accountId: { type: String, required: true, trim: true },

    accountPassword: { type: String, trim: true },

    serviceUnit: { type: String, required: true, trim: true },
    servicePrice: { type: String, required: true, trim: true },

    whatsappNumber: { type: String, required: true, trim: true },
    paymentMethod: { type: String, required: true, trim: true },
    transitionId: { type: String, required: true, trim: true },
    orderStatus: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

const orderInfo = mongoose.model("orderInfo", orderinfoSchema);

export default orderInfo;
