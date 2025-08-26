import { Hotel } from "../models/hotel.js";

export const updateRestaurantDetails = async (restaurantId, owner, updates) => {
    try {
        // Find the restaurant and verify the owner
        const restaurant = await Hotel.findOne({ _id: restaurantId, owner });

        if (!restaurant) {
            return null; // Owner does not own this restaurant
        }

        // Update the restaurant details
        Object.assign(restaurant, updates); // Merge updates into the restaurant object
        await restaurant.save();

        return restaurant; // Return the updated restaurant
    } catch (err) {
        console.error("Error updating restaurant details:", err.message);
        throw new Error("Failed to update restaurant");
    }
};
