import express from "express";
import { connectDB } from "./configuration/dbConfig.js";
import { signUpRoute } from "./routes/signup.js";
import { loginRoute } from "./routes/login.js";
import { logoutRoute } from "./routes/logout.js";
import { uploadImageRoute } from "./routes/uploadImage.js";
import { addPlaceRoute } from "./routes/addRestaurants.js";
import { getHotelRoute } from "./routes/getRestaurants.js";
import { ownerGetRestaurantsRoute } from "./routes/getOwnerRestaurants.js";
import { addRatingRoute } from "./routes/addRating.js";
// import { getListingsRoute } from "./routes/getListings.js";
import { updateRestaurantRoute } from "./routes/updateRestaurant.js";
import { adminRoutes } from "./routes/adminRoutes.js";
import { ownerDeleteRestaurantRoute } from "./routes/ownerDeleteRestaurant.js";
import path from 'path';
import { fileURLToPath } from 'url';
import bodyParser from "body-parser";
import cors from "cors";

import { placesRoute } from "./routes/places.js";

const app=express();
const PORT=5000;

// Define __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Establish database connection. 
connectDB();

// This middleware will affect the entire application so we dont need to use this everywhere.
app.use(bodyParser.json());

// When domain name is fixed, put that in the origin of cors. 
app.use(cors());

// Serve static files from the "uploads" folder
// app.use('/uploads', (req, res, next) => {
//     //console.log('Uploads folder absolute path:', path.resolve('server', 'uploads'));

//     console.log(`Serving static file: ${req.url}`);
//     next();
// }, express.static(path.resolve('server', 'uploads')));

// Fix the path to the "uploads" folder
const uploadsPath = path.join(__dirname, 'uploads');

// Serve static files from the "uploads" folder
app.use('/uploads', express.static(uploadsPath));
app.use('/uploads', (req, res, next) => {
    //console.log('Uploads folder absolute path:', path.resolve('server', 'uploads'));
    console.log(`Serving static file: ${req.url}`);
    next();
}, express.static(path.resolve('server', 'uploads')));

// Endpoints
// For customer 
app.use("/user",signUpRoute);
app.use("/auth",loginRoute);
app.use("/user",logoutRoute);

app.use("/user",addRatingRoute);
//app.use("user/",getListingsRoute);

//app.use("/user",uploadImageRoute);
// app.use("/user",addPlaceRoute);
// app.use("user",getHotels); // most basic and random 
app.use("/owner", addPlaceRoute); // Updated route for adding hotels
// app.use("/user", getHotelRoute); // Updated route for getting hotels
app.use("/get-hotel", getHotelRoute);

app.use("/owner", ownerGetRestaurantsRoute);
app.use("/owner", updateRestaurantRoute);


// Add admin routes
app.use("/admin", adminRoutes);

app.use("/owner", ownerDeleteRestaurantRoute);

app.use("/api/places", placesRoute);

// app.listen(PORT,()=>{
//     console.log(`Server running on port ${PORT}`); 
// })

app.listen(PORT, '0.0.0.0', () => {
    // app.listen(PORT, () => {
    console.log('Uploads folder absolute path:', path.resolve('server', 'uploads'));    
    console.log('Correct uploads folder absolute path1:', uploadsPath);
    console.log(`Server running on port ${PORT}`);
});

//app.listen(PORT, '0.0.0.0', () => {
// app.listen(PORT, () => {
//     console.log('Uploads folder absolute path:', path.resolve('server', 'uploads'));
//     console.log(`Server running on port ${PORT}`);
// });
