import React, { useState,  useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';
import { FaTrash } from 'react-icons/fa';
import ConfirmModal from './ConfirmModal';  // Import the modal component

const Admin = () => {
  const [restaurants, setRestaurants] = useState([
    { id: 1, name: 'Tasty', location: 'Alameda', owner: 'Ritika' },
    { id: 2, name: 'Tasty2', location: 'Colonade', owner: 'Palak' },
    { id: 3, name: 'Chicken', location: '101', owner: 'Adithya' },
    { id: 4, name: 'Tasty3', location: 'Centerra', owner: 'Kunal' },
    { id: 5, name: 'Tasty', location: 'Alameda', owner: 'Riti' },  // Duplicate entry
  ]);
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [restaurantToDelete, setRestaurantToDelete] = useState(null);  
  const [isModalOpen, setIsModalOpen] = useState(false);  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOwnersAndRestaurants = async () => {
      try {
        const token = localStorage.getItem('token'); // Retrieve JWT token
        const role = localStorage.getItem('role'); // Retrieve user role

        // Redirect if user is not logged in or not an admin
        if (!token || role !== 'admin') {
          navigate('/login');
          return;
        }

        // Fetch owner details
        const response = await fetch('http://54.183.118.189:5000/admin/getOwners', {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        const data = await response.json();

        if (response.status === 200) {
          setOwners(data.owners || []);
          setRestaurants(data.restaurants || []);
        } else {
          setError(data.message || 'Failed to fetch owner details.');
        }
      } catch (err) {
        setError('An error occurred while fetching owner details.');
      } finally {
        setLoading(false);
      }
    };

    fetchOwnersAndRestaurants();
  }, [navigate]);

  // Open the confirmation modal
  const openModal = (restMongoid) => {
    setRestaurantToDelete(restMongoid);
    setIsModalOpen(true);
  };

  // Close the confirmation modal
  const closeModal = () => {
    setIsModalOpen(false);
    setRestaurantToDelete(null);
  };

  // Handle the deletion of a restaurant
  const handleDelete = async () => {
    try {
      closeModal();
      const token = localStorage.getItem('token');
      const response = await fetch(`http://54.183.118.189:5000/admin/delete/${restaurantToDelete}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200) {
        setRestaurants((prev) =>
          prev.filter((restaurant) => restaurant.restMongoid !== restaurantToDelete)
        );
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to delete restaurant.');
      }
    } catch (err) {
      setError('An error occurred while deleting the restaurant.');
    }
  };

  // Detect duplicates based on name and location
  const findDuplicates = (restaurants) => {
    const duplicates = new Set();
    const seen = new Map();

    restaurants.forEach((restaurant) => {
      const key = `${restaurant.name}-${restaurant.location}`;  // Unique key based on name and location
      if (seen.has(key)) {
        duplicates.add(restaurant.restMongoid);  // Mark the current as duplicate
        duplicates.add(seen.get(key));  // Mark the first occurrence as duplicate
      } else {
        seen.set(key, restaurant.restMongoid);
      }
    });

    return duplicates;
  };

  const duplicateIds = findDuplicates(restaurants);

  // Render loading state
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="admin-container">
      <h2 className="admin-title">Restaurant List</h2>
      <div className="admin-underline"></div>

      <table className="restaurant-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Restaurant Name</th>
            <th>Location</th>
            <th>Owner</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {restaurants.map((restaurant) => (
            <tr
              key={restaurant.id}
              className={duplicateIds.has(restaurant.restMongoid) ? 'duplicate' : ''}
            >
              <td>{restaurant.id}</td>
              <td>{restaurant.name}</td>
              <td>{restaurant.location}</td>
              <td>{owners.find((owner) => owner.id === restaurant.ownerId)?.name || 'Unknown'}</td>
              <td>
                <button
                  className="delete-button"
                  onClick={() => openModal(restaurant.restMongoid)}
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isModalOpen && (
        <ConfirmModal onConfirm={handleDelete} onCancel={closeModal} />
      )}
    </div>
  );
};

export default Admin;
