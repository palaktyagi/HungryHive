import express from "express"
import { loginUser } from "../controllers/loginController.js"
import cors from "cors"

const router=express.Router();
router.use(cors());

router.post("/login",loginUser);

export {router as loginRoute};

