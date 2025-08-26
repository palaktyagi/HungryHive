// const axios = require("axios");

// const GOOGLE_MAPS_API_KEY = "AIzaSyAkdN-nwtOBKYgK0o4dM_tlnXu1B-SnXfw"; // Place your API key here

// const getPlacesController = async (req, res) => {
//   try {
//     const { location, keyword } = req.query;

//     if (!location || !keyword) {
//       return res.status(400).json({ message: "Location and keyword are required." });
//     }

//     const response = await axios.get(
//       `https://maps.googleapis.com/maps/api/place/nearbysearch/json`,
//       {
//         params: {
//           location,
//           radius: 5000, // 5 km
//           keyword,
//           type: "restaurant",
//           key: GOOGLE_MAPS_API_KEY,
//         },
//       }
//     );

//     const places = response.data.results.map((place) => ({
//       name: place.name,
//       address: place.vicinity,
//       rating: place.rating || "N/A",
//     }));

//     res.status(200).json(places);
//   } catch (error) {
//     console.error("Error fetching places:", error.message);
//     res.status(500).json({ message: "Error fetching places." });
//   }
// };

// module.exports = getPlacesController;


import axios from "axios";

const GOOGLE_MAPS_API_KEY = "AIzaSyAkdN-nwtOBKYgK0o4dM_tlnXu1B-SnXfw"; // Replace with your API Key

export const getPlacesController = async (req, res) => {
  try {
    const { location, keyword } = req.query;

    if (!location || !keyword) {
      return res.status(400).json({ message: "Location and keyword are required." });
    }

    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/place/nearbysearch/json`,
      {
        params: {
          location,
          radius: 5000, // 5km radius
          keyword,
          type: "restaurant",
          key: GOOGLE_MAPS_API_KEY,
        },
      }
    );

    // const places = response.data.results.map((place) => ({
    //   name: place.name,
    //   address: place.vicinity,
    //   rating: place.rating || "N/A",


    // }));

    // res.status(200).json(places);
    res.status(200).json(response.data.results);

  } catch (error) {
    console.error("Error fetching places:", error.message);
    res.status(500).json({ message: "Error fetching places." });
  }
};
