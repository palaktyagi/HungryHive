// import { Hotel } from "../models/hotel.js";

// async function getPlaces(){
//     const places=await Hotel.find().limit(5).toArray();
//     log(places);
//     return places;
// }

// export {getPlaces};

// import { Hotel } from "../models/hotel.js";

// async function getPlaces() {
//     try {
//         // Fetch a maximum of 5 places
//         const places = await Hotel.find().exec();

//         // Log and return the places
//         console.log("Retrieved Places:", places);
//         return places;
//     } catch (err) {
//         console.error("Error retrieving places:", err.message);
//         throw new Error("Failed to fetch places");
//     }
// }

// export { getPlaces };

import { Hotel } from "../models/hotel.js";

// Service to fetch all hotels
export const getPlaces = async () => {
    try {
        const places = await Hotel.find().exec();
        console.log("Retrieved Places:", places);
        return places;
    } catch (err) {
        console.error("Error retrieving places:", err.message);
        throw new Error("Failed to fetch places");
    }
};

// Service to fetch a hotel by ID
export const getPlaceById = async (id) => {
    try {
        const place = await Hotel.findById(id).exec();
        console.log("Retrieved Place by ID:", place);
        return place;
    } catch (err) {
        console.error("Error retrieving place by ID:", err.message);
        throw new Error("Failed to fetch place");
    }
};
