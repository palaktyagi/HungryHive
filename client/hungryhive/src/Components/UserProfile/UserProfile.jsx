import React, { useState, useEffect } from "react";
import './UserProfile.css'

const UserProfile = () => {
    const [user, setUser] = useState({
        name: "John Doe",
        email: "john.doe@example.com",
        profilePicture: "https://via.placeholder.com/150",
        contact: "+1 234 567 890",
        joinedDate: "2023-01-01",
      });
    
      // Simulate fetching user data from API
      useEffect(() => {
        // Mock API call
        const fetchUserData = async () => {
          // Here you'd make an API call, e.g., fetch('/api/user')
          const mockData = {
            name: "Jane Doe",
            email: "jane.doe@example.com",
            profilePicture: "https://via.placeholder.com/150",
            contact: "+1 987 654 321",
            joinedDate: "2022-06-15",
          };
          setUser(mockData);
        };
    
        fetchUserData();
      }, []);
    return (
        <div className="profile-container">
        <div className="profile-card">
          <img src={user.profilePicture} alt="Profile" className="profile-picture" />
          <h2>{user.name}</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Contact:</strong> {user.contact}</p>
          <p><strong>Joined:</strong> {user.joinedDate}</p>
          <button className="edit-button">Edit Profile</button>
        </div>
      </div>

    )
}

export default UserProfile