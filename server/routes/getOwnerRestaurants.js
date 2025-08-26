import express from "express";
import { getOwnerRestaurants } from "../controllers/getOwnerRestaurantsController.js";

const router = express.Router();

// Define the POST route for fetching restaurants by owner
router.post("/getRestaurants", getOwnerRestaurants);

export { router as ownerGetRestaurantsRoute };
