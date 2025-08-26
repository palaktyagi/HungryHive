import Navbar from "../Navbar/Navbar";
import React, { useState, useEffect } from "react";
import RestaurantCard from "../Restraunt-card-listing/RestrauntCard";
import "./Home.css";
import { useLocation } from "react-router-dom";


const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState({}); // Store selected filters
  const [filteredRestaurants, setFilteredRestaurants] = useState([]); // Restaurants matching filter
  const [message, setMessage] = useState("");
  const location = useLocation();
  const { state } = location || {};
  const  userId = state?.userId;

  // Fetch restaurants from the API
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch("http://54.183.118.189:5000/get-hotel");
        const contentType = response.headers.get("content-type");

        if (!response.ok) {
          throw new Error(`Failed to fetch restaurants: ${response.statusText}`);
        } else if (!contentType || !contentType.includes("application/json")) {
          throw new Error("Response is not JSON");
        }

        const data = await response.json();

        if (Array.isArray(data.restaurants)) {
          setRestaurants(data.restaurants);
          setFilteredRestaurants(data.restaurants); // Initialize filtered list
        } else {
          throw new Error("Unexpected response format");
        }

        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  // Update filteredRestaurants when filter or restaurants change
  useEffect(() => {
    const applyFilters = () => {
      if (!filter.foodType && !filter.cuisineType && !filter.priceForTwo) {
        setFilteredRestaurants(restaurants);
        setMessage("Showing all restaurants.");
        return;
      }


      const normalizedFilter = {
        foodType: filter.foodType?.toLowerCase() || null,
        cuisineType: filter.cuisineType?.toLowerCase() || null,
        priceForTwo: filter.priceForTwo || null,
      };

      let updatedList = restaurants;

      // Apply food type filter
      if (normalizedFilter.foodType) {
        updatedList = updatedList.filter(
          (restaurant) =>
            restaurant.foodType?.toLowerCase() === normalizedFilter.foodType
        );
        setMessage(`Showing results for food type: ${filter.foodType}`);
      }

      // Apply cuisine type filter
      if (normalizedFilter.cuisineType) {
        updatedList = updatedList.filter(
          (restaurant) =>
            restaurant.cuisineType?.toLowerCase() === normalizedFilter.cuisineType
        );
        setMessage(`Showing results for cuisine type: ${filter.cuisineType}`);
      }

      // Apply price range filter
      if (normalizedFilter.priceForTwo) {
        updatedList = updatedList.filter((restaurant) => {
          const price = restaurant.priceForTwo;
          switch (normalizedFilter.priceForTwo) {
            case "Low":
              return price < 1000;
            case "Medium":
              return price >= 1001 && price <= 3999;
            case "High":
              return price > 4000;
            default:
              return true;
          }
        });
        setMessage(`Showing results for price range: ${filter.priceForTwo}`);
      }

      if (updatedList.length === 0) {
        setMessage("No restaurants match your filter criteria.");
      }
      setFilteredRestaurants(updatedList);
    };

    applyFilters();
  }, [filter, restaurants]);

  // Handle filter changes from Navbar
  const handleFilterChange = (selectedFilter) => {
    setFilter((prev) => ({ ...prev, ...selectedFilter }));
    console.log("Selected Filter Updated:", { ...filter, ...selectedFilter });
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <Navbar onFilterChange={handleFilterChange} />
      <div className="home-page">
        <div className="hero-image">
          <img
            src="https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?q=80&w=1789&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Restaurant Banner"
          />
        </div>
        <h1 className="page-title">Discover Restaurants Near You</h1>
        <p className="filter-message">{message}</p>
        <div className="restaurant-list">
          {filteredRestaurants.length > 0 ? (
            filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                name={restaurant.name}
                restaurantId={restaurant.restMongoid}
                image={restaurant.photos}
                location={restaurant.address}
                rating={restaurant.totalRatingsCount}
                reviews={restaurant.rating}
                description={restaurant.description}
                userId={userId}
                cuisineType={restaurant.cuisineType}
              />
            ))
          ) : (
            <p>No restaurants found. Please try again later.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
