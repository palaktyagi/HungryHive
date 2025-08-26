// import express from "express";
// import { getOwnerRestaurants } from "./getOwnerRestaurantsController.js";

// const router = express.Router();

// // Define the POST route for fetching restaurants by owner
// router.post("/getRestaurants", getOwnerRestaurants);

// export { router as ownerGetRestaurantsRoute };




import { Hotel } from "../models/hotel.js";


export const getOwnerRestaurants = async (req, res) => {
    try {
        console.log("Request received:", req.body);

        const { email } = req.body;
        if (!email) {
            console.error("Email is missing");
            return res.status(400).json({ message: "Email is required" });
        }
        
        console.log("Fetching restaurants for owner:", email);
        const restaurants = await Hotel.find({ owner: email });
        console.log("Found restaurants:", restaurants);

        const response = restaurants.map((restaurant, index) => ({
            id: index + 1,
            restMongoid: restaurant._id,
            name: restaurant.name,
            description: restaurant.description || "No description available",
            address: restaurant.address,
            contactInfo: restaurant.contactInfo || "No contact info provided",
            openHours: restaurant.openHours || "Hours not specified",
            photos: restaurant.photos?.[0] || "https://example.com/default-photo.jpg", // Use the first photo or a default image
            owner: restaurant.owner,
            rating: restaurant.ratings,
            totalrating: restaurant.totalRatingsCount,
            review:restaurant.review,
            username: restaurant.username,
            priceForTwo: restaurant.priceForTwo,
            cuisineType: restaurant.cuisineType,
            foodType: restaurant.foodType,
            // lat: restaurant.lat ?? null, // Set to null if undefined
            // lng: restaurant.lng ?? null  // Set to null if undefined
            lat: restaurant.lat !== undefined ? Number(restaurant.lat) : null, // Handle null/undefined
            lng: restaurant.lng !== undefined ? Number(restaurant.lng) : null,

        }));


        res.status(200).json({ restaurants: response });
    } catch (err) {
        console.error("Error in getOwnerRestaurants:", err.message);
        res.status(500).json({ message: "Failed to fetch restaurants", error: err.message });
    }
};




// export const getOwnerRestaurants = async (req, res) => {
//     try {
//         const { email } = req.body;

//         // Validate the email
//         if (!email) {
//             return res.status(400).json({ message: "Email is required" });
//         }

//         // Query the database for restaurants by the owner
//         const restaurants = await Hotel.find({ owner: email });

//         // Transform data into the desired format
//         const response = restaurants.map((restaurant, index) => ({
//             id: index + 1,
//             name: restaurant.name,
//             description: restaurant.description || "No description available",
//             address: restaurant.address,
//             contactInfo: restaurant.phoneNum || "No contact info provided",
//             hours: restaurant.openHours || "Hours not specified",
//             photo: restaurant.photos?.[0] || "https://example.com/default-photo.jpg", // Use the first photo or a default image
//         }));

//         // Respond with the transformed data
//         res.status(200).json({ restaurants: response });
//     } catch (err) {
//         console.error("Error in getOwnerRestaurants:", err.message);
//         res.status(500).json({ message: "Failed to fetch restaurants", error: err.message });
//     }
// };
