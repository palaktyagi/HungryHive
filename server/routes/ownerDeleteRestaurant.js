import express from "express";
import { deleteRestaurantByOwner } from "../controllers/deleteOwnerRestaurantsController.js";

const router = express.Router();

// Define the DELETE route for deleting a restaurant by owner
router.delete("/delete/:restaurantID", deleteRestaurantByOwner);

export { router as ownerDeleteRestaurantRoute };
