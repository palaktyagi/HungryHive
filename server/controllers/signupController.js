import { createUser } from "../services/signup.js";

async function createNewUser(req,res){
    try{
        const userData=req.body;
        const createdUser=await createUser(userData);
        res.status(201).json({user:createdUser,message:"user created successfully"});
    }
    catch(err){
        console.log("Controller: "+err.message);
        res.status(400).json({message:err.message});
    }
}

export {createNewUser};