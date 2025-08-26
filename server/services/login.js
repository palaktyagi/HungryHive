import bcrypt from "bcrypt"
import { generateToken } from "../utils/jwtUtils.js"
import { User } from "../models/user.js"

async function login(email,password){

    try{
        const existingUser=await User.findOne({email});
        if(!existingUser){
            throw new Error("User not found");
        }
        else{
            const isValidPassword=bcrypt.compareSync(password,existingUser.password);
            if(!isValidPassword){
                throw new Error("Password invalid");
            }
            else{
                // const token=generateToken(existingUser);
                // return {token, role: existingUser.role};
                const token = generateToken({
                    id: existingUser._id,
                    email: existingUser.email,
                    role: existingUser.role,
                    username:  existingUser.username

                });
                return { token, role: existingUser.role,  username:  existingUser.username,userMongoid:existingUser._id};
        
            }
        }

    }
    catch(err){
        throw new Error("Invalid credentials")
    }
}
export {login};