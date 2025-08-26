import { updateRating } from "../services/addRating.js";

async function addRating(req,res){
    try{
        const {restMongoid,userId,userRating,review}=req.body;
        const rating=parseInt(userRating);
        const updatedHotel=await updateRating(restMongoid,userId,rating,review);
        
        res.status(201).json({
            message: "Rating added successfully",
            data: updatedHotel,
          });
    }
    catch(err){
        
        console.log(err.message);
        res.status(400).json({message:err.message});
    }
}

export {addRating};