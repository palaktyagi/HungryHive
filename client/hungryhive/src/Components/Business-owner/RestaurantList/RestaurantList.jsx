import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OwnerCard from '../OwnerCard/OwnerCard';
import './RestaurantList.css';
import mockRestaurants from './MockRestaurants.json';

const RestaurantList = () => {

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAddNewRestaurant = () => {
    navigate('/businessOwner/restaurants/new', { state: { isEditMode: false, restaurantData: restaurants } }); 
  };

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        // Retrieve token and user role from localStorage
        const token = localStorage.getItem('token');
        const email = localStorage.getItem('email'); // Assuming email was stored during login
        const role = localStorage.getItem('role');

        // Redirect if the user is not authenticated or not an owner
        if (!token || role !== 'owner') {
          navigate('/login');
          return;
        }

        // API call to fetch restaurants
        const response = await fetch('http://54.183.118.189:5000/owner/getRestaurants', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ email }), // Passing the business owner's email
        });

        const data = await response.json();

        if (response.status === 200) {
          setRestaurants(data.restaurants);
        } else {
          setError(data.message || 'Failed to fetch restaurants.');
        }
      } catch (err) {
        setError('An error occurred while fetching the restaurants.');
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [navigate]);

  // Render loading state
  if (loading) {
    return <div>Loading...</div>;
  }

  // Render error state
  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="restaurant-list-container">
      <div className="owner-header">
        <h2>My Restaurants</h2>
        <div className="add-restaurant-btn-wrapper">
          <button className="add-restaurant-btn" onClick={handleAddNewRestaurant}>
            Add New Restaurant
          </button>
        </div>
      </div>

      <div className="restaurant-list">
        {restaurants.map((restaurant) => (
          <OwnerCard key={restaurant.restMongoid} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}

export default RestaurantList;
