import express from "express"
import cors from "cors"
import multer from "multer";
import { addPlace } from "../controllers/addRestaurantController.js";

const router=express.Router();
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

router.post("/add",photosMiddleware.array('photos',100),addPlace);


export {router as addPlaceRoute};
