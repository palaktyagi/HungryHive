// // import express from "express"
// // import cors from "cors"
// // import { getHotels } from "../controllers/getPlaceController.js";

// // const router=express.Router();
// // router.use(cors());

// // router.get("/get-hotel",getHotels);

// // export {router as addPlaceRoute};

// import express from "express";
// import cors from "cors";
// import { getHotels } from "../controllers/getRestaurantController.js";

// const router = express.Router();
// router.use(cors());

// // Route to get all hotels
// router.get("/", getHotels);

// // Route to get a specific hotel by ID
// router.get("/:id", async (req, res) => {
//     try {
//         const hotel = await getHotels(req.params.id);
//         if (!hotel) {
//             return res.status(404).json({ message: "Hotel not found" });
//         }
//         res.status(200).json(hotel);
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).json({ message: "Failed to fetch hotel" });
//     }
// });

// export { router as getHotelRoute };

import express from "express";
import cors from "cors";
import { getAllHotels, getHotelById } from "../controllers/getRestaurantController.js";

const router = express.Router();
router.use(cors());

// Route to get all hotels
router.get("/", getAllHotels);

// Route to get a specific hotel by ID
router.get("/:id", getHotelById);

export { router as getHotelRoute };
