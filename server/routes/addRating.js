import express from "express"
import cors from "cors"
import { addRating } from "../controllers/addRatingController.js";

const router=express.Router();
router.use(cors());

router.post("/rating",addRating);

export {router as addRatingRoute};