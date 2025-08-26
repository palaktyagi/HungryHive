import React, { useState } from "react";
import "./CommonNavbar.css";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useNavigate } from "react-router-dom";
import logo from "./logo.webp";

const CommonNavbar = () => {
  const navigate = useNavigate();
  const [profileAnchor, setProfileAnchor] = useState(null);

  // Retrieve the username from localStorage
  const username = localStorage.getItem("username") || "User";

  // Logout functionality
  const handleLogout = () => {
    localStorage.clear();
    setProfileAnchor(null);
    navigate("/login");
  };

  // Disable browser back button after logout
  window.onpopstate = () => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  };

  return (
    <nav className="common-navbar">
      <div className="common-navbar-container">
        {/* Logo and Project Title */}
        <div className="common-navbar-logo">
          <img src={logo} alt="Logo" className="logo-image" />
          <span className="project-title">Hungry Hive</span>
        </div>

        {/* Welcome Message and Profile */}
        <div className="common-navbar-profile">
          <span className="welcome-message">Welcome, {username}</span>
          <AccountCircleIcon
            style={{ fontSize: 30, cursor: "pointer" }}
            onClick={(e) => setProfileAnchor(e.currentTarget)}
          />
          <Menu
            anchorEl={profileAnchor}
            open={Boolean(profileAnchor)}
            onClose={() => setProfileAnchor(null)}
          >
            <MenuItem onClick={() => navigate("/userprofile")}>Profile</MenuItem>
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </div>
      </div>
    </nav>
  );
};

export default CommonNavbar;
