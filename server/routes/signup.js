import express from "express";
import { createNewUser } from "../controllers/signupController.js";

const router=express.Router();

router.post("/register",createNewUser);

export {router as signUpRoute};