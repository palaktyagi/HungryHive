import React, { useState } from "react";
import "./Navbar.css";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Navbar = ({ onFilterChange, onSearchResults }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState(null);
  const [location, setLocation] = useState("");
  const [profileAnchor, setProfileAnchor] = useState(null);
  const [restaurantAnchor, setRestaurantAnchor] = useState(null);
  const [priceAnchor, setPriceAnchor] = useState(null);
  const [cuisineAnchor, setCuisineAnchor] = useState(null);

  const GOOGLE_MAPS_API_KEY = "AIzaSyAkdN-nwtOBKYgK0o4dM_tlnXu1B-SnXfw";

  const handleSearch = async () => {
    if (location && searchTerm) {
      try {
        // Geocode location to get latitude and longitude
        const geocodeResponse = await axios.get(
          `https://maps.googleapis.com/maps/api/geocode/json`,
          {
            params: {
              address: location,
              key: GOOGLE_MAPS_API_KEY,
            },
          }
        );

        if (geocodeResponse.data.results.length > 0) {
          const { lat, lng } = geocodeResponse.data.results[0].geometry.location;

          // Now call your API with the lat and lng
          const placesResponse = await axios.get(
            `http://localhost:5000/api/places?location=${lat},${lng}&keyword=${searchTerm}`
          );

          const results = placesResponse.data; // Assuming the response is an array of restaurants

          if (results.length > 0) {
            // Pass the results to the restaurant display page
            navigate("/restaurantDisplay", {
              state: { searchTerm, location, restaurantData: results },
            });
          } else {
            alert("No restaurants found. Try a different search term.");
          }
        } else {
          alert("Location not found. Please enter a valid location.");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        alert("An error occurred while searching. Please try again.");
      }
    } else {
      alert("Please enter a location.");
    }
  };

  const handleFilterSelect = (filterCategory, value) => {
    setRestaurantAnchor(null);
    setPriceAnchor(null);
    setCuisineAnchor(null);

    const updatedFilter = {
      foodType: filterCategory === "foodType" ? value : null,
      priceForTwo: filterCategory === "priceForTwo" ? value : null,
      cuisineType: filterCategory === "cuisineType" ? value : null,
    };

    onFilterChange(updatedFilter);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <img src="/logo.png" alt="Logo" />
        </div>

        <div className="flex">
          <div className="navbar-search">
            <input
              type="text"
              placeholder="Search Restaurants"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <button onClick={handleSearch}>
              <SearchIcon />
            </button>
          </div>

          <div className="navbar-links">
            <button
              className="dropdown-button"
              onClick={(e) => setRestaurantAnchor(e.currentTarget)}
            >
              Restaurants ▼
            </button>
            <Menu
              anchorEl={restaurantAnchor}
              open={Boolean(restaurantAnchor)}
              onClose={() => setRestaurantAnchor(null)}
            >
              <MenuItem onClick={() => handleFilterSelect("foodType", "Veg")}>
                Veg
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect("foodType", "Non-Veg")}>
                Non Veg
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect("foodType", "Vegan")}>
                Vegan
              </MenuItem>
            </Menu>

            <button
              className="dropdown-button"
              onClick={(e) => setPriceAnchor(e.currentTarget)}
            >
              Price ▼
            </button>
            <Menu
              anchorEl={priceAnchor}
              open={Boolean(priceAnchor)}
              onClose={() => setPriceAnchor(null)}
            >
              <MenuItem onClick={() => handleFilterSelect("priceForTwo", "Low")}>
                Low
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect("priceForTwo", "Medium")}>
                Medium
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect("priceForTwo", "High")}>
                High
              </MenuItem>
            </Menu>

            <button
              className="dropdown-button"
              onClick={(e) => setCuisineAnchor(e.currentTarget)}
            >
              Cuisine ▼
            </button>
            <Menu
              anchorEl={cuisineAnchor}
              open={Boolean(cuisineAnchor)}
              onClose={() => setCuisineAnchor(null)}
            >
              <MenuItem onClick={() => handleFilterSelect("cuisineType", "Italian")}>
                Italian
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect("cuisineType", "Mexican")}>
                Mexican
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect("cuisineType", "Chinese")}>
                Chinese
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect("cuisineType", "Continental")}>
              Continental
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect("cuisineType", "Indian")}>
                Indian
              </MenuItem>
            </Menu>
          </div>
        </div>

        <div className="navbar-profile">
          <AccountCircleIcon
            style={{ fontSize: 30, cursor: "pointer" }}
            onClick={(e) => setProfileAnchor(e.currentTarget)}
          />
          <Menu
            anchorEl={profileAnchor}
            open={Boolean(profileAnchor)}
            onClose={() => setProfileAnchor(null)}
          >
            <MenuItem onClick={() => navigate("/login")}>Logout</MenuItem>
          </Menu>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
