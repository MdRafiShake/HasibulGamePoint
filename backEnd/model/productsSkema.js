import mongoose from "mongoose";

const productSkema = new mongoose.Schema({
    id:{
        type: String,
        required: true,

    },
     
    productName: {
        type: String,
        required: true,
        trim: true,
    },
    unit: {
        type: String,
        required: true,
        trim: true,
    },
    price: {
        type: String,
        required: false,
    },
    ios: {
        type: Boolean,
        required: true
    }
}, { timestamps: true }); // optional: adds createdAt and updatedAt

const product = mongoose.model("productList", productSkema);

export default product;
