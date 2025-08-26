// import { User } from "../models/user.js";

// export const getOwners = async (req, res) => {
//     try {
//         // Fetch all users with the role of 'owner'
//         const owners = await User.find({ role: "owner" });

//         // Transform the data into a clean format
//         const response = owners.map((owner) => ({
//             id: owner._id,
//             name: owner.name,
//             email: owner.email,
//         }));

//         res.status(200).json({ owners: response });
//     } catch (err) {
//         console.error("Error fetching owners:", err.message);
//         res.status(500).json({ message: "Failed to fetch owners", error: err.message });
//     }
// };

// import { User } from "../models/user.js";
// import { Hotel } from "../models/hotel.js";

// export const getOwners = async (req, res) => {
//     try {
//         // Fetch all users with the role of 'owner'
//         const owners = await User.find({ role: "owner" });

//         // For each owner, fetch their restaurants
//         const response = await Promise.all(
//             owners.map(async (owner) => {
//                 const restaurants = await Hotel.find({ owner: owner.email }); // Find restaurants by owner's email
//                 return {
//                     id: owner._id,
//                     name: owner.name,
//                     email: owner.email,
//                     restaurants: restaurants.map((restaurant) => ({
//                         id: restaurant._id,
//                         name: restaurant.name,
//                         description: restaurant.description || "No description available",
//                         address: restaurant.address,
//                         contactInfo: restaurant.phoneNum || "No contact info provided",
//                         hours: restaurant.openHours || "Hours not specified",
//                         photo: restaurant.photos?.[0] || "https://example.com/default-photo.jpg",
//                     })),
//                 };
//             })
//         );

//         res.status(200).json({ owners: response });
//     } catch (err) {
//         console.error("Error fetching owners:", err.message);
//         res.status(500).json({ message: "Failed to fetch owners", error: err.message });
//     }
// };

import { User } from "../models/user.js";
import { Hotel } from "../models/hotel.js";
import mongoose from "mongoose";

export const getOwners = async (req, res) => {
    try {
        // Fetch all owners
        const owners = await User.find({ role: "owner" });

        // Prepare owners response
        const ownersResponse = owners.map((owner, index) => ({
            id: index + 1, // Assign an incrementing ID
            userMongoid: owner._id,
            name: owner.username, // Owner's username
            email: owner.email,  // Owner's email
        }));

        // Fetch all restaurants
        const restaurants = await Hotel.find();

        // Prepare restaurants response
        const restaurantsResponse = restaurants.map((restaurant, index) => ({
            id: index + 1, // Assign an incrementing ID
            restMongoid:restaurant._id,
            name: restaurant.name,
            ownerId: owners.findIndex((owner) => owner.email === restaurant.owner) + 1,
            description: restaurant.description || "No description available",
            address: restaurant.address,
            contactInfo: restaurant.contactInfo || "No contact info provided",
            openHours: restaurant.openHours || "Hours not specified",
            photos: restaurant.photos?.[0] || "https://example.com/default-photo.jpg", // Use the first photo or a default image
            rating: restaurant.ratings,
            totalRatingsCount: restaurant.totalRatingsCount,
            reviews:restaurant.review,
            priceForTwo: restaurant.priceForTwo,
            cuisineType: restaurant.cuisineType,
            foodType: restaurant.foodType,
            username:restaurant.username,
            owner:restaurant.owner
        }));

        // Final response
        const response = {
            owners: ownersResponse,
            restaurants: restaurantsResponse,
        };

        res.status(200).json(response);
    } catch (err) {
        console.error("Error fetching owners and restaurants:", err.message);
        res.status(500).json({ message: "Failed to fetch data", error: err.message });
    }
};


export const deleteRestaurant = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate and convert id to ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid restaurant ID" });
        }

        // Find and delete the restaurant
        const deletedRestaurant = await Hotel.findByIdAndDelete(id);

        // Check if the restaurant existed
        if (!deletedRestaurant) {
            return res.status(404).json({ message: "Restaurant not found" });
        }

        res.status(200).json({ message: "Restaurant deleted successfully", restaurant: deletedRestaurant });
    } catch (err) {
        console.error("Error deleting restaurant:", err.message);
        res.status(500).json({ message: "Failed to delete restaurant", error: err.message });
    }
};

// export const deleteRestaurant = async (req, res) => {
//     try {
//         const { id } = req.params;

//         // Validate the restaurant ID
//         if (!id) {
//             return res.status(400).json({ message: "Restaurant ID is required" });
//         }

//         // Find and delete the restaurant
//         const deletedRestaurant = await Hotel.findByIdAndDelete(id);

//         // Check if the restaurant existed
//         if (!deletedRestaurant) {
//             return res.status(404).json({ message: "Restaurant not found" });
//         }

//         res.status(200).json({ message: "Restaurant deleted successfully", restaurant: deletedRestaurant });
//     } catch (err) {
//         console.error("Error deleting restaurant:", err.message);
//         res.status(500).json({ message: "Failed to delete restaurant", error: err.message });
//     }
// };
