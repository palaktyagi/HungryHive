import { Hotel } from "../models/hotel.js";
import mongoose from "mongoose";

export const deleteRestaurantByOwner = async (req, res) => {
    try {
        const { restaurantID } = req.params; // Get the restaurantID from the URL

        // Validate that restaurantID is a valid MongoDB ObjectID
        if (!mongoose.Types.ObjectId.isValid(restaurantID)) {
            return res.status(400).json({ message: "Invalid restaurant ID" });
        }

        // Find and delete the restaurant by its ObjectID
        const deletedRestaurant = await Hotel.findByIdAndDelete(restaurantID);

        if (!deletedRestaurant) {
            return res.status(404).json({ message: "Restaurant not found" });
        }

        res.status(200).json({
            message: "Restaurant deleted successfully",
            deletedRestaurant, // Return the deleted restaurant's details
        });
    } catch (err) {
        console.error("Error deleting restaurant:", err.message);
        res.status(500).json({ message: "Failed to delete restaurant", error: err.message });
    }
};
