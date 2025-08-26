import mongoose from "mongoose";


const hotelSchema = new mongoose.Schema({
    // hotelID: { type: Number, required: true, unique: true }, // Auto-incremented ID
    name: String,
    owner: String,
    address: String,
    photos: [String],
    description: String,
    cuisineType: String,
    ratings: [
        {
            userId: String, // User submitting the rating
            rating: { type: Number, required: true, min: 1, max: 5 },
            review: { type: String, required: true }, // Text of the review
            createdAt: { type: Date, default: Date.now }, // Timestamp
        },
    ],
    rating: {
        type: Number,
        default: 0, // Average rating
    },
    totalRatingsCount: {
        type: Number,
        default: 0, // Total number of ratings
    },
    contactInfo: String,
    openHours: String,
    priceForTwo: Number,
    foodType: String,
    lat: { type: Number, default: null }, // Default to null
    lng: { type: Number, default: null }  // Default to null

});

export const Hotel = mongoose.model("Hotel", hotelSchema);
