import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import './AddEditRestaurant.css';
import axios from "axios";

const AddEditRestaurant = () => {
  const location = useLocation();
  const { isEditMode, restaurantData } = location.state || { isEditMode: false, restaurantData: null };
  // const { id } = useParams();
  const navigate = useNavigate();
  const GOOGLE_MAPS_API_KEY = "AIzaSyAkdN-nwtOBKYgK0o4dM_tlnXu1B-SnXfw";

  const [restaurant, setRestaurant] = useState({
    name: '',
    description: '',
    address: '',
    contactInfo: '',
    openHours: '',
    cuisineType: '',
    foodType: '',
    priceForTwo: '',
    photos: null,
    lat: null,
    lng: null
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditMode && restaurantData) {
      // Mock data
      // const mockRestaurant = {
      //   id: 1,
      //   name: 'The Gourmet Kitchen',
      //   description: 'A fusion of global cuisines.',
      //   address: '123 Main St, Springfield, IL',
      //   contactInfo: '987-654-3210',
      //   hours: '11:00 AM - 10:00 PM',
      //   photo: 'https://source.unsplash.com/400x300/?restaurant,dining',
      // };
      // setRestaurant(mockRestaurant);
      setRestaurant({
        name: restaurantData.name,
        description: restaurantData.description,
        address: restaurantData.address,
        contactInfo: restaurantData.contactInfo,
        openHours: restaurantData.openHours,
        cuisineType: restaurantData.cuisineType,
        foodType: restaurantData.foodType,
        priceForTwo: restaurantData.priceForTwo,
        photos: null,
        lat: restaurantData.lat,
        lng: restaurantData.lng
      });
    }
  }, [isEditMode, restaurantData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRestaurant((prev) => ({ ...prev, [name]: value }));
  };

  // Handle file input change
  const handleFileChange = (e) => {
    const file = e.target.files[0]; // Get the uploaded file
    setRestaurant((prevData) => ({
      ...prevData,
      photos: file,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Geocode location to get latitude and longitude
      const geocodeResponse = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json`,
        {
          params: {
            address: restaurant.address,
            key: GOOGLE_MAPS_API_KEY,
          },
        }
      );

      if (geocodeResponse.data.results.length > 0) {
        const { lat, lng } = geocodeResponse.data.results[0].geometry.location;
        console.log(typeof lat, "lat type");
        setRestaurant((prevData) => ({
          ...prevData,
          lat: lat,
          lng: lng
        }));
      }
    } catch (error) {
      console.error("Error fetching data from Google Maps API:", error);
      alert("An error occurred while searching. Please try again.");
    }

    const endpoint = isEditMode ? 'owner/update' : 'owner/add';
    const method = isEditMode ? 'PUT' : 'POST';
    const payload = new FormData();
    payload.append('name', restaurant.name);
    payload.append('description', restaurant.description);
    payload.append('address', restaurant.address);
    payload.append('contactInfo', restaurant.contactInfo);
    payload.append('openHours', restaurant.openHours);
    payload.append('cuisineType', restaurant.cuisineType);
    payload.append('foodType', restaurant.foodType);
    payload.append('priceForTwo', restaurant.priceForTwo);
    payload.append('lat', restaurant.lat);
    payload.append('lng', restaurant.lng);
    payload.append('owner', localStorage.getItem('email'));
    if (restaurant.photos) {
      payload.append('photos', restaurant.photos);
    }
    if (isEditMode) {
      payload.append('restMongoid', restaurantData.restMongoid);
    }

    try {
      console.log("Check");
      console.log(restaurant);
      
      const token = localStorage.getItem('token');
      const response = await fetch(`http://54.183.118.189:5000/${endpoint}`, {
        method: method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: payload,
      });

      const data = await response.json();

      if (response.status === 200 || response.status === 201) {
        setTimeout(() => {
          navigate('/businessOwner/restaurants');
        }, 2000); // Redirect after 2 seconds
      } else {
        setError(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setError('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="add-edit-container">
      <h2>{isEditMode ? 'Edit Restaurant' : 'Add New Restaurant'}</h2>
      {error && <p className="add-edit-message">{error}</p>}
      <form className="add-edit-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Restaurant Name"
          value={restaurant.name}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={restaurant.description}
          onChange={handleChange}
          required
        ></textarea>
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={restaurant.address}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="contactInfo"
          placeholder="Contact Info"
          value={restaurant.contactInfo}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="openHours"
          placeholder="Operating Hours (e.g., 10:00 AM - 10:00 PM)"
          value={restaurant.openHours}
          onChange={handleChange}
          required
        />
        <select
          name="cuisineType"
          value={restaurant.cuisineType}
          onChange={handleChange}
          required
        >
          <option value="" disabled>
            Select Cuisine Type
          </option>
          <option value="Indian">Indian</option>
          <option value="Chinese">Chinese</option>
          <option value="Continental">Continental</option>
          <option value="Mexican">Mexican</option>
          <option value="Italian">Italian</option>
        </select>
        <select
          name="foodType"
          value={restaurant.foodType}
          onChange={handleChange}
          required
        >
          <option value="" disabled>
            Select Food Type
          </option>
          <option value="Veg">Veg</option>
          <option value="Non-Veg">Non-Veg</option>
          <option value="Vegan">Vegan</option>
        </select>
        <input
          type="number"
          name="priceForTwo"
          placeholder="Price for Two"
          value={restaurant.priceForTwo}
          onChange={handleChange}
          required
        />
        <input
          type="file"
          name="photos"
          accept="image/png, image/jpeg, image/jpg"
          onChange={handleFileChange}
        />
        <button type="submit" className="btn btn-success">
          {isEditMode ? 'Update Restaurant' : 'Add Restaurant'}
        </button>
      </form>
    </div>
  );
}

export default AddEditRestaurant;