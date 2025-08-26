import { request } from "express";
import { updateRestaurantDetails } from "../services/updateRestaurant.js";
import fs from "fs";

export const updateRestaurant = async (req, res) => {
    try {
        const { restMongoid, owner, name, description,address,contactInfo,openHours,cuisineType,foodType,priceForTwo, lat, lng} = req.body;
        // console.log(restMongoid,owner,name);
        
        console.log(req.body)
        //console.log(req.files.length)

        // Validate input
        if (!restMongoid || !owner) {
            return res.status(400).json({ message: "Restaurant ID and owner are required" });
        }

        // Process file uploads
        const photos = [];
        for (let i = 0; i < req.files.length; i++) {
            const { path, originalname } = req.files[i];
            const parts = originalname.split('.');
            const extension = parts[parts.length - 1];
            const newPath = `${path}.${extension}`;
            
            // Rename file with proper extension
            fs.renameSync(path, newPath);
            photos.push(newPath); // Add new path to photos array
            console.log("New Path:"+newPath);
            
        }

        const updates={
            name:name,
            description:description,
            address:address,
            contactInfo:contactInfo,
            openHours:openHours,
            cuisineType:cuisineType,
            foodType:foodType,
            priceForTwo:priceForTwo,
            photos:photos,
            // lat: lat ?? null, // Default to null if undefined
            // lng: lng ?? null, // Default to null if undefined
            lat: lat !== undefined && lat !== null ? Number(lat) : null, // Ensure valid number or null
            lng: lng !== undefined && lng !== null ? Number(lng) : null, // Ensure valid number or null
            // lat: lat !== undefined ? Number(lat) : null, // Handle null/undefined
            // lng: lng !== undefined ? Number(lng) : null
        }

        // Update the restaurant details using the service
        const updatedRestaurant = await updateRestaurantDetails(restMongoid, owner, updates);

        if (!updatedRestaurant) {
            return res.status(403).json({ message: "You are not authorized to update this restaurant" });
        }

        res.status(200).json({
            message: "Restaurant updated successfully",
            restaurant: updatedRestaurant,
        });
    } catch (err) {
        console.error("Error in updateRestaurant:", err.message);
        res.status(500).json({ message: "Failed to update restaurant", error: err.message });
    }
};
