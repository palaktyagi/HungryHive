import express from "express";
import { getOwners, deleteRestaurant } from "../controllers/adminController.js";

const router = express.Router();

// Get all owners
router.get("/getOwners", getOwners);

// Delete a restaurant
router.delete("/delete/:id", deleteRestaurant);

export { router as adminRoutes };
