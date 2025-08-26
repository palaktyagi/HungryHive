import React from 'react';
import { useNavigate } from 'react-router-dom';
import './OwnerCard.css';

const OwnerCard = ({ restaurant }) => {

  const navigate = useNavigate();

  const handleEditNewRestaurant = () => {
    navigate(`/businessOwner/restaurants/edit/${restaurant.name}`, { state: { isEditMode: true, restaurantData: restaurant } }); // Navigate to the Add New Restaurant page
  };

  // uploads/1733484435825-Snow_In_Garden.jpg.jpg
  // const baseURL = 'http://54.183.118.189:5000/server/uploads/1733484435825-Snow_In_Garden.jpg.jpg'
  // /Users/kmon/Developer/202_project/team-project-cmpe202-01-helloworld/server/uploads
  const baseURL = 'http://54.183.118.189:5000';
  console.log(`${baseURL}/${restaurant?.photos || 'uploads/placeholder.jpg'}`);

  return (
    <div className="restaurant-card">
      <img 
        src={`${baseURL}/${restaurant?.photos || 'uploads/placeholder.jpg'}`}
        alt={restaurant.name}
        className="restaurant-card-image" 
      />
      <div className="restaurant-card-body">
        <h3 className="restaurant-name">{restaurant.name}</h3>
        <p className="restaurant-description">{restaurant.description}</p>
        
        <div className="restaurant-info">
          <p><strong>Address:</strong> {restaurant.address}</p>
          <p><strong>Contact:</strong> {restaurant.contactInfo}</p>
          <p><strong>Hours:</strong> {restaurant.openHours || 'Hours not specified'}</p>
          <p><strong>Cuisine Type:</strong> {restaurant.cuisineType}</p>
          <p><strong>Food Type:</strong> {restaurant.foodType}</p>
          <p><strong>Price for Two:</strong> Rs.{restaurant.priceForTwo}</p>
        </div>

        <div className="card-actions">
          <button className="btn btn-primary" onClick={handleEditNewRestaurant}>Edit</button>
          <button className="btn btn-danger">Delete</button>
        </div>
      </div>
    </div>
  );
}

export default OwnerCard;
