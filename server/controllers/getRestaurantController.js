// import { getPlaces } from "../services/getHotel.js";

// async function getHotels(req,res) {
//     const places=await getPlaces();
//     return places;
// }

// export {getHotels};

import { getPlaces, getPlaceById } from "../services/getRestaurants.js";

// Get all restaurants
export const getAllHotels = async (req, res) => {
    try {
        // Fetch all places from the service
        const places = await getPlaces();

        // Transform data into the desired format
        const restaurants = places.map((place, index) => ({
            id: index + 1, // Generate a sequential ID
            restMongoid: place._id,
            name: place.name,
            description: place.description || "No description available",
            address: place.address,
            contactInfo: place.contactInfo || "No contact info provided",
            openHours: place.openHours || "Hours not specified",
            photos: place.photos?.[0] || "https://example.com/default-photo.jpg", // Use the first photo or a default image
            // rating: place.ratings,
            // totalrating: place.totalRatingsCount,
            // review: place.review,
            // email: place.owner,
            rating: place.rating || 0,
            totalRatingsCount: place.totalRatingsCount || 0,
            reviews: place.reviews || [],
            owner: place.owner,
            priceForTwo: place.priceForTwo || "No info available",
            cuisineType: place.cuisineType || "No info available",
            foodType: place.foodType || "No info available",
            username:place.username,
            lat: place.lat !== undefined ? Number(place.lat) : null, // Handle null/undefined
            lng: place.lng !== undefined ? Number(place.lng) : null,



        }));

        // Respond with the transformed data
        res.status(200).json({ restaurants });
    } catch (err) {
        console.error("Error in getHotels:", err.message);
        res.status(500).json({ message: "Failed to fetch hotels", error: err.message });
    }
};

// Get a specific restaurant by ID
export const getHotelById = async (req, res) => {
    try {
        const { id } = req.params;

        // Fetch the place by ID from the service
        const place = await getPlaceById(id);

        if (!place) {
            return res.status(404).json({ message: "Hotel not found" });
        }

        // Transform data into the desired format
        const restaurant = {
            restMongoid: place._id,
            name: place.name,
            description: place.description || "No description available",
            address: place.address,
            contactInfo: place.contactInfo || "No contact info provided",
            openHours: place.openHours || "Hours not specified",
            photos: place.photos?.[0] || "https://example.com/default-photo.jpg", // Use the first photo or a default image
            rating: place.rating || 0,
            totalRatingsCount: place.totalRatingsCount || 0,
            reviews: place.reviews || [],
            owner: place.owner,
            priceForTwo: place.priceForTwo || "No info available",
            cuisineType: place.cuisineType || "No info available",
            foodType: place.foodType || "No info available",
            username:place.username,
            // lat: place.lat ?? null, // Set to null if undefined
            // lng: place.lng ?? null  // Set to null if undefined
            lat: place.lat !== undefined ? Number(place.lat) : null, // Handle null/undefined
            lng: place.lng !== undefined ? Number(place.lng) : null,

        };

        // Respond with the restaurant data
        res.status(200).json({ restaurant });
    } catch (err) {
        console.error("Error in getHotelById:", err.message);
        res.status(500).json({ message: "Failed to fetch hotel", error: err.message });
    }
};


// async function getHotels(req, res) {
//     try {
//         // Fetch places from the service
//         const places = await getPlaces();

//                 // Transform data into the desired format
//                 const restaurants = places.map((place, index) => ({
//                     id: index + 1, // Generate a sequential ID
//                     restMongoid: place._id,
//                     name: place.name,
//                     description: place.description || "No description available",
//                     address: place.address,
//                     contactInfo: place.phoneNum || "No contact info provided",
//                     hours: place.openHours || "Hours not specified",
//                     photo: place.photos?.[0] || "https://example.com/default-photo.jpg", // Use the first photo or a default image
//                     rating: place.ratings,
//                     totalrating: place.totalRatingsCount,
//                     review:place.review,
//                     email:place.owner
//                 }));
        
//                 // Respond with the transformed data
//                 res.status(200).json({ restaurants });
//         // Send places as JSON response
//         // res.status(200).json(places);
//     } catch (err) {
//         console.error("Error in getHotels:", err.message);
//         res.status(500).json({ message: "Failed to fetch hotels", error: err.message });
//     }
// }

// export { getHotels };
