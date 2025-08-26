import express from "express";
import { updateRestaurant } from "../controllers/updateRestaurantController.js";
import cors from "cors"
import multer from "multer";

const router = express.Router();
router.use(cors());

// Configure Multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'uploads/'); // Specify the upload directory
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + '-' + file.originalname); // Use timestamp + original filename
    }
  });
const photosMiddleware = multer({ storage: storage });

// Define the PUT endpoint for updating restaurant details
router.put("/update", photosMiddleware.array('photos',100),updateRestaurant);

export { router as updateRestaurantRoute };
