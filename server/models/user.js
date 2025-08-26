import mongoose from "mongoose";


const userSchema=new mongoose.Schema({
    username:{type:String,unique:true},
    email:{type:String,unique:true},
    password:String,
    role:{type:String,enum:["admin","customer","owner"], default:"customer"}
});

export const User=mongoose.model("User",userSchema);