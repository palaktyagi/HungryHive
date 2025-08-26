import express from "express"
import cors from "cors"
import { uploadImage } from "../controllers/uploadImageController.js";
import multer from "multer";

const router=express.Router();
router.use(cors());
const photosMiddleware=multer({dest:'uploads/'})


router.post("/uploadImage",photosMiddleware.array('photos',100),uploadImage);

export {router as uploadImageRoute};