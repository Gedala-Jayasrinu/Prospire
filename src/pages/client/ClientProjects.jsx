import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosInstance from "../../axiosInstance";
import "./ClientProjects.css";

const ClientProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axiosInstance
      .get("/client/projects")
      .then((res) => {
        setProjects(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load projects");
        setLoading(false);
      });
  }, []);

  return (
    <div className="client-projects-container">
      <div className="projects-header">
        <button onClick={() => navigate("/client/dashboard")} className="btn-back">
          ← Back to Dashboard
        </button>
        <div className="header-content">
          <h1 className="projects-title">My Projects</h1>
          <button 
            onClick={() => navigate("/client/create-project")}
            className="btn-create"
          >
            + New Project
          </button>
        </div>
      </div>

      <div className="projects-content">
        {loading && <div className="loading-message">Loading your projects...</div>}
        
        {error && <div className="error-message">{error}</div>}
        
        {!loading && !error && projects.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No Projects Yet</h3>
            <p>Create your first project to get started!</p>
            <button 
              onClick={() => navigate("/client/create-project")}
              className="btn-primary"
            >
              Create Project
            </button>
          </div>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-card-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className={`project-status ${project.assigned ? 'assigned' : 'open'}`}>
                    {project.assigned ? '✓ Assigned' : '○ Open'}
                  </span>
                </div>
                
                <div className="project-info">
                  <div className="info-item">
                    <span className="info-label">Budget:</span>
                    <span className="info-value">₹{project.budget}</span>
                  </div>
                </div>

                <div className="project-actions">
                  <Link 
                    to={`/client/projects/${project.id}/bids`}
                    className="btn-view-bids"
                  >
                    View Bids
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientProjects;