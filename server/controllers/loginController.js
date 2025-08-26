import { login } from "../services/login.js";

async function loginUser(req,res){
    try{
        const {email,password}=req.body;
        const {token,role,username,userMongoid}=await login(email,password);
        //res.cookiejson({token:token});
        res.cookie("token",token).status(200).json({message: "Authentication successful",  token, role, username, email,userMongoid});
    }
    catch(err){
        console.log(err.message);
        res.status(400).json({message:err.message});
    }
}

export {loginUser};

