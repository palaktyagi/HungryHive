import { User } from "../models/user.js";
import bcrypt from "bcrypt";

const saltRounds = 10; // Number of salt rounds (higher means more secure but slower)

async function createUser(userData){
    const {username,email,password}=userData;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    var newUser=null;
    try{
        newUser=User.create({
            username,
            email,
            password:hashedPassword,
            role:"customer"
        });
        //const newUser=await createUser.save();
    }
    catch(err){
        console.log("Message: "+err.message);
    }
    return newUser;
}

export {createUser};
