import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import './ResultsDisplay.css';

const RestaurantDisplay = () => {
  const location = useLocation();
  const { restaurantData } = location.state || {};  // Get data passed from Navbar
  const [activeRestaurant, setActiveRestaurant] = useState(null);
  const [showInfoWindow, setShowInfoWindow] = useState(false);

  useEffect(() => {
    if (restaurantData && restaurantData.length > 0) {
      // Set the first restaurant as default selection
      setActiveRestaurant(restaurantData[0]);
    }
  }, [restaurantData]);

  const handleRestaurantClick = (restaurant) => {
    setActiveRestaurant(restaurant);
    setShowInfoWindow(false); // Close the info window if a new restaurant is selected
  };

  const handleMarkerClick = () => {
    setShowInfoWindow(true);
  };

  return (
    <div className="restaurant-displays">
      <div className="restaurant-listt">
        <h1>Restaurant Results</h1>
        <ul>
          {restaurantData && restaurantData.length > 0 ? (
            restaurantData.map((restaurant) => (
              <li
                key={restaurant.place_id}
                onClick={() => handleRestaurantClick(restaurant)}
                className={activeRestaurant && activeRestaurant.place_id === restaurant.place_id ? 'active' : ''}
              >
                <img
                  src={restaurant.photos ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${restaurant.photos[0].photo_reference}&key=AIzaSyAkdN-nwtOBKYgK0o4dM_tlnXu1B-SnXfw` : "/default-image.jpg"}
                  alt={restaurant.name}
                  className="restaurant-photo"
                />
                <div className="restaurant-infoos">
                  <h2>{restaurant.name}</h2>
                  <p>{restaurant.vicinity}</p>
                  <p>Rating: {restaurant.rating}</p>
                  <p>{restaurant.opening_hours?.open_now ? "Open Now" : "Closed"}</p>
                </div>
              </li>
            ))
          ) : (
            <p>No restaurants found.</p>
          )}
        </ul>
      </div>

      <div className="restaurant-map">
        {activeRestaurant && (
          <LoadScript googleMapsApiKey="AIzaSyAkdN-nwtOBKYgK0o4dM_tlnXu1B-SnXfw">
            <GoogleMap
              center={{
                lat: activeRestaurant.geometry.location.lat,
                lng: activeRestaurant.geometry.location.lng,
              }}
              zoom={15}
              mapContainerStyle={{
                width: '100%',
                height: '100%',
              }}
            >
              <Marker
                position={{
                  lat: activeRestaurant.geometry.location.lat,
                  lng: activeRestaurant.geometry.location.lng,
                }}
                onClick={handleMarkerClick}
              />
              {showInfoWindow && (
                <InfoWindow
                  position={{
                    lat: activeRestaurant.geometry.location.lat,
                    lng: activeRestaurant.geometry.location.lng,
                  }}
                  onCloseClick={() => setShowInfoWindow(false)}
                >
                  <div>
                    <h4>{activeRestaurant.name}</h4>
                    <p>{activeRestaurant.vicinity}</p>
                    <p>Rating: {activeRestaurant.rating}</p>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          </LoadScript>
        )}
      </div>
    </div>
  );
};

export default RestaurantDisplay;
