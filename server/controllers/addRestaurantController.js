// import { createPlace } from "../services/addPlace.js";
// import fs from "fs";

// async function addPlace(req,res){
    
//     const placeData=req.body;
//     console.log(placeData);
    
//     const createdPlace=await createPlace(placeData);
//     for(let i=0;i<req.files.length;i++){
//         const {path,originalname} =req.files[i];
//         const parts=originalname.split('.');
//         const extension=parts[parts.length-1];
//         const newPath=path+'.'+extension;
//         fs.renameSync(path,newPath);
//     }
//     res.json(createdPlace);
// }

// export {addPlace};


import { createPlace } from "../services/addRestaurants.js";
import fs from "fs";

async function addPlace(req, res) {
    try {
        const placeData = req.body;

        // Log incoming data for debugging
        console.log("Place Data:", placeData);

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

        // Add photos to place data
        placeData.photos = photos;

        // Save place data using the service
        const createdPlace = await createPlace(placeData);

        // Respond with the created place
        res.status(201).json(createdPlace);
    } catch (err) {
        console.error("Error in addPlace:", err.message);
        res.status(500).json({ message: "Failed to add place", error: err.message });
    }
}

export { addPlace };
