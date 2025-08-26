// import mongoose from "mongoose";

// const mongoURI="mongodb://localhost:27017/project_db";

// export const connectDB=async ()=>{
//     try{
//         await mongoose.connect(mongoURI);
//         console.log("DB connected successfully");
        
//     }
//     catch (err){
//         console.log("Db connection failed due to the error: "+err.message);
//     }
// }



import mongoose from "mongoose";

// MongoDB Atlas URI with your cluster and credentials
// const mongoURI = "mongodb+srv://helloworldsjsu:9ZE4TVV8c8th26DT@helloworldcluster.mongodb.net/project_db?retryWrites=true&w=majority";

   //const mongoURI = "mongodb+srv://helloworldsjsu:9ZE4TVV8c8th26DT@helloworldcluster.mongodb.net/project_db?retryWrites=true&w=majority";
   const mongoURI = "mongodb+srv://helloworldsjsu:9ZE4TVV8c8th26DT@helloworldcluster.dtjk4.mongodb.net/HelloWorld?retryWrites=true&w=majority&appName=HelloWorldCluster";

export const connectDB = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });
        console.log("DB connected successfully");
    } catch (err) {
        console.log("DB connection failed due to the error: " + err.message);
    }
};


// import mongoose from "mongoose";
// import dotenv from "dotenv";
// dotenv.config();

// // Use environment variables to differentiate between local and remote
// const mongoURI =
//     process.env.NODE_ENV === "production"
//         ? process.env.MONGO_URI // Use remote MongoDB URI
//         : "mongodb://localhost:27017/project_db"; // Default to local

// // const mongoURI = "mongodb://<ec2-public-ip>:27017/project_db";


// export const connectDB = async () => {
//     try {
//         await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });
//         console.log("DB connected successfully");
//     } catch (err) {
//         console.log("DB connection failed due to the error: " + err.message);
//     }
// };
