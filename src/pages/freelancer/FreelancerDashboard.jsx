import React from "react";
import { useNavigate } from "react-router-dom";
import "./FreelancerDashboard.css";

function FreelancerDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('jwtToken');
    navigate('/login');
  };

  return (
    <div className="freelancer-dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Freelancer Dashboard</h1>
        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </div>
      
      <div className="dashboard-content">
        <div className="welcome-section">
          <h2>Welcome Back!</h2>
          <p>Manage your projects and bids from here</p>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <div className="card-icon">📋</div>
            <h3>Available Projects</h3>
            <p>Browse and bid on new projects</p>
            <button 
              onClick={() => navigate("/freelancer/projects")}
              className="btn-primary"
            >
              View Projects
            </button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">💼</div>
            <h3>My Bids</h3>
            <p>Track your submitted bids and responses</p>
            <button 
              onClick={() => navigate("/freelancer/bids")}
              className="btn-primary"
            >
              View My Bids
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FreelancerDashboard;