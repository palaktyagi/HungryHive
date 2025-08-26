import { Hotel } from "../models/hotel.js";

async function updateRating(restMongoid,userId,userRating,review){
    if (!userRating || userRating < 1 || userRating > 5) {
        throw new Error("Rating must be between 1 and 5.");
        //return res.status(400).json({ message: "Rating must be between 1 and 5." });
    }

    const hotel = await Hotel.findById(restMongoid);
    if (!hotel) {
        throw new Error("Restaurant not found.");
        //return res.status(404).json({ message: "Restaurant not found." });
    }

    // Add the new rating to the ratings array
    hotel.ratings.push({ userId, rating: userRating ,review});

    // Update totalRatingsCount
    hotel.totalRatingsCount = hotel.ratings.length;

    // Recalculate the average rating
    const totalRatingsSum = hotel.ratings.reduce((sum, r) => sum + r.rating, 0);

    
    hotel.rating = totalRatingsSum / hotel.totalRatingsCount;

    // Save the updated hotel
    await hotel.save();

    return hotel;
}

export {updateRating}