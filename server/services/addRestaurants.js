// import { Hotel } from "../models/hotel.js";

// async function createPlace(placeData){
    
//     const {name,owner,address,photos,description,cuisineType,rating,phoneNum,openHours,priceForTwo,foodType}=placeData;
//     var newHotel=null;
//     try{
//         //console.log(photos);
    
//         newHotel=Hotel.create({photos,name,owner,address,description,cuisineType,rating,phoneNum,openHours,priceForTwo,foodType});
//     }catch(err){
//         console.log(err.message);
//     }
//     return newHotel;
// }

// export {createPlace};


import { Hotel } from "../models/hotel.js";
import { getNextSequence } from "./counterService.js"; // Import the sequence generator

async function createPlace(placeData) {
    const { name, owner, address, photos, description, cuisineType, rating, contactInfo, openHours, priceForTwo, foodType,username, lat, lng } = placeData;
    try {
        const restaurantId = await getNextSequence("restaurantId");

        // Use `await` to handle async operation
        const newHotel = await Hotel.create({
            restaurantId,
            name,
            owner,
            address,
            photos,
            description,
            cuisineType,
            rating,
            contactInfo,
            openHours,
            priceForTwo,
            foodType,
            username,
            // lat: lat ?? null, // Default to null if undefined
            // lng: lng ?? null, // Default to null if undefined
            lat: lat !== undefined && lat !== null ? Number(lat) : null, // Ensure valid number or null
            lng: lng !== undefined && lng !== null ? Number(lng) : null, // Ensure valid number or null
        });

        // Return the newly created hotel document
        return newHotel;
    } catch (err) {
        console.error("Error creating place:", err.message);
        throw new Error("Failed to create place");
    }
}

export { createPlace };
