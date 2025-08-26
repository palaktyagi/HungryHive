import express from "express"
import cors from "cors"
import { logoutUser } from "../controllers/logoutController.js";

const router=express.Router();
router.use(cors());

router.post("/logout",logoutUser);

export {router as logoutRoute};