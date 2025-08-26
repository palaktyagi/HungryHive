import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import RestaurantProfile from '../Users/RestaurantProfile/RestaurantProfile'
import './RestrauntCard.css'
import { FaMapMarkerAlt } from "react-icons/fa";

const RestrauntCard = ({name, restaurantId, image, location, rating, reviews, description, userId, cuisineType}) => {
  const navigate = useNavigate();
  const baseURL = 'http://54.183.118.189:5000';
  const [errors, setErrors] = useState({})
  const [errorMessage, setErrorMessage] = useState('');

  const handleViewDetailsClick = () => {
    console.log("userid",userId);
    navigate('/restaurantProfile', { 
      state: { 
        restaurantId: restaurantId,
        userId: userId // assuming `user` is an object or value you want to send
      } 
    });
  };

  console.log(`${baseURL}/${image || 'uploads/placeholder.jpg'}`)

  return (
    <div>
    <div className="restaurant-cards">
      <img src={`${baseURL}/${image || 'uploads/placeholder.jpg'}`} alt={name} className="restaurant-images" />
      <div className="restaurant-infor">
        <h3>{name}</h3>
        <p className="restaurant-descriptions">{description}</p>
        <p className="restaurant-descriptions">{cuisineType}</p>
        <p className="restaurant-ratings">
          <span className="stars">⭐ {rating}</span> <span className='review'>• {reviews} reviews</span>
        </p>
        <p className="restaurant-locations"> <FaMapMarkerAlt /> {location}</p>
        <button className="view-details-button" onClick={handleViewDetailsClick}>View Details</button>
      </div>
    </div>
    </div>
  ) 
}

export default RestrauntCard