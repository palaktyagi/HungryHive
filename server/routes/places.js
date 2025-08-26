import express from "express";
import { getPlacesController } from "../controllers/getPlacesController.js";

export const placesRoute = express.Router();

// Define the /api/places route
placesRoute.get("/", getPlacesController);
