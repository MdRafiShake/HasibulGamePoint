import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    phone: {
        type: String,
        required: false,
    },
}, { timestamps: true }); // optional: adds createdAt and updatedAt

const user = mongoose.model("UserData", userSchema);

export default user;
