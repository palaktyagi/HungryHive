import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
    id: { type: String, required: true }, // Counter name (e.g., 'restaurantId')
    seq: { type: Number, default: 0 },   // Sequence value
});

export const Counter = mongoose.model("Counter", counterSchema);
