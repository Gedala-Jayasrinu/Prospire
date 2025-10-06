import React from "react";
import { useNavigate } from "react-router-dom";
import "./ClientDashboard.css";

function ClientDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('jwtToken');
    navigate('/login');
  };

  return (
    <div className="client-dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Client Dashboard</h1>
        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </div>
      
      <div className="dashboard-content">
        <div className="welcome-section">
          <h2>Welcome Back!</h2>
          <p>Manage your projects and find the perfect freelancer</p>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <div className="card-icon">✨</div>
            <h3>Create New Project</h3>
            <p>Post a new project and receive bids from talented freelancers</p>
            <button 
              onClick={() => navigate("/client/create-project")}
              className="btn-primary"
            >
              Create Project
            </button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">📁</div>
            <h3>My Projects</h3>
            <p>View and manage all your posted projects</p>
            <button 
              onClick={() => navigate("/client/projects")}
              className="btn-primary"
            >
              View Projects
            </button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">💰</div>
            <h3>Project Bids</h3>
            <p>Review and accept bids from freelancers</p>
            <button 
              onClick={() => navigate("/client/projects/123/bids")}
              className="btn-primary"
            >
              View Bids
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClientDashboard;