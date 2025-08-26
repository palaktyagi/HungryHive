import React, { useState, useEffect } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import "./RestaurantProfile.css";
import { FaTrash, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import { useLocation } from "react-router-dom";

const RestaurantProfile = ({ UserName, UserId }) => {
  const [restaurant, setRestaurant] = useState(null);
  const [newReview, setNewReview] = useState("");
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const { state } = location || {};
  const restaurantId = state?.restaurantId;
  const userId = state?.userId;
  const baseURL = 'http://54.183.118.189:5000';
  const userProfileImage = "https://via.placeholder.com/50"; // Placeholder image for user profiles

  // Fetch restaurant details
  useEffect(() => {
    const fetchRestaurantDetails = async () => {
      try {
        const response = await fetch(`http://localhost:5000/get-hotel/${restaurantId}`);
        if (!response.ok) throw new Error("Failed to fetch restaurant details");

        const data = await response.json();
        setRestaurant(data.restaurant);
        setReviews(data.restaurant.reviews || []);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };



    fetchRestaurantDetails();
  }, [restaurantId]);

  // Submit a new review
  const handleReviewSubmit = async () => {
    if (newReview.trim() === "") return; // Prevent empty reviews

    const payload = {
      restMongoid: restaurantId,
      userId: userId,
      userRating: rating,
      review: newReview,
    };

    try {
      const response = await fetch("http://localhost.189:5000/user/rating", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to submit review");

      const data = await response.json();
      if (data && data.data && data.data.ratings) {
        setReviews(data.data.ratings); // Update reviews with the latest from API
      }

      setNewReview(""); // Clear the review input
      setRating(1); // Reset rating to default
    } catch (err) {
      console.error("Error submitting review:", err);
    }
  };

  // Render stars for ratings
  const renderStars = (rating) => {
    const totalStars = 5;
    return Array.from({ length: totalStars }, (_, index) => (
      <span
        key={index}
        style={{
          color: index < Math.floor(rating) ? "gold" : "lightgray",
          fontSize: "40px",
        }}
      >
        ★
      </span>
    ));
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  // Get latitude and longitude from the restaurant data
  const lat = restaurant.lat || 37.7749; // Default to San Francisco lat if null
  const lng = restaurant.lng || -122.4194; // Default to San Francisco lng if null

  return (
    <div className="restaurant-profiles">
      {/* Banner Section */}
      <div className="restaurant-banner">
        <img
          src={`${baseURL}/${restaurant.photos || 'uploads/placeholder.jpg'}`}
          alt={`${restaurant.name} banner`}
          className="restaurant-banner-image"
        />
        <div className="restaurant-banner-overlay">
          <h1 className="restaurant-name">{restaurant.name}</h1>
          <div className="restaurant-rating">
            {renderStars(restaurant.rating)}{" "}
            <span className="rating-text">({restaurant.rating})</span>
          </div>
        </div>
      </div>

      <div>
        {/* Details Section */}
        <div className="restaurant-details-section">
          <div className="restaurant-details">
            <h3>{restaurant.description}</h3>
            <p>
              <strong>Cuisine:</strong> {restaurant.cuisineType}
            </p>
            <p>
              <strong>Price for Two:</strong> ${restaurant.priceForTwo}
            </p>
            <p>
              <strong>Food Type:</strong> {restaurant.foodType}
            </p>
          </div>

          <div className="restaurant-location">
            <FaMapMarkerAlt />
            <p>{restaurant.address}</p>
          </div>

          <div className="restaurant-location">
            <FaPhone />
            <p>{restaurant.contactInfo}</p>
          </div>

          <div className="restaurant-hours">
            <p>
              <strong>Open Hours:</strong> {restaurant.openHours || "Not specified"}
            </p>
          </div>
        </div>
      </div>

      {/* Review Submission and Map Section */}
      <div className="review-map-section">
        {/* Left Side: Review Submission */}
        
        <div className="review-submission">
          <h2>Please Review</h2>
          <textarea
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            placeholder="Write your review here..."
          />
          <div>
            <label>Rating:</label>
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
              {[1, 2, 3, 4, 5].map((star) => (
                <option key={star} value={star}>
                  {star} Star{star > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
          <button onClick={handleReviewSubmit} style={{ backgroundColor: "#8e0036" }}>
            Submit
          </button>
        </div>

        {/* Right Side: Map */}
        <div className="restaurant-mapss">
          <h2>Location</h2>
          <LoadScript googleMapsApiKey="AIzaSyAkdN-nwtOBKYgK0o4dM_tlnXu1B-SnXfw">
            <GoogleMap
              mapContainerStyle={{ width: "100%", height: "300px" }}
              center={{ lat, lng }} // Use the latitude and longitude from the restaurant data
              zoom={15}
            >
              <Marker position={{ lat, lng }} />
            </GoogleMap>
          </LoadScript>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <h2>Recommended Reviews</h2>
        {reviews.map((review) => (
          <div key={review._id} className="review-item">
            <img
              src={review.profileImage || userProfileImage} // Use hardcoded profile image if not available
              alt={`${review.userId}'s profile`}
              className="review-profile-image"
            />
            <div className="review-content">
            <h3>{review.username}</h3>
              <h3>{review.userId}</h3>
              <div className="review-rating">{renderStars(review.rating)}</div>
              <p>{review.review}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantProfile;
