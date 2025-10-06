import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axiosInstance";
import "./AvailableProjects.css";

const AvailableProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bidMessage, setBidMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axiosInstance
      .get("/freelancer/projects")
      .then((res) => {
        setProjects(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load projects");
        setLoading(false);
      });
  }, []);

  const submitBid = async (projectId, amount, message) => {
    try {
      const res = await axiosInstance.post(
        `/freelancer/projects/${projectId}/bids`,
        { amount, message }
      );
      setBidMessage(`✓ Bid submitted successfully on Project #${res.data.projectId}`);
      setTimeout(() => setBidMessage(""), 5000);
    } catch (err) {
      setBidMessage(err.response?.data?.message || "✗ Bid submission failed");
      setTimeout(() => setBidMessage(""), 5000);
    }
  };

  return (
    <div className="available-projects-container">
      <div className="projects-header">
        <button onClick={() => navigate("/freelancer/dashboard")} className="btn-back">
          ← Back to Dashboard
        </button>
        <h1 className="projects-title">Available Projects</h1>
      </div>

      <div className="projects-content">
        {bidMessage && (
          <div className={`notification ${bidMessage.includes('✓') ? 'success' : 'error'}`}>
            {bidMessage}
          </div>
        )}

        {loading && <div className="loading-message">Loading projects...</div>}
        
        {error && <div className="error-message">{error}</div>}
        
        {!loading && !error && projects.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📂</div>
            <h3>No Projects Available</h3>
            <p>There are no projects available at the moment. Check back later!</p>
          </div>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="projects-list">
            {projects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-budget">₹{project.budget}</span>
                </div>
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-footer">
                  <BidForm projectId={project.id} submitBid={submitBid} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const BidForm = ({ projectId, submitBid }) => {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    submitBid(projectId, amount, message);
    setAmount("");
    setMessage("");
    setIsExpanded(false);
  };

  return (
    <div className="bid-form-container">
      {!isExpanded ? (
        <button 
          onClick={() => setIsExpanded(true)} 
          className="btn-bid-toggle"
        >
          Place a Bid
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="bid-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor={`amount-${projectId}`}>Your Bid Amount (₹)</label>
              <input
                type="number"
                id={`amount-${projectId}`}
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor={`message-${projectId}`}>Proposal Message</label>
              <input
                type="text"
                id={`message-${projectId}`}
                placeholder="Brief message to client"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn-submit">
              Submit Bid
            </button>
            <button 
              type="button" 
              onClick={() => setIsExpanded(false)} 
              className="btn-cancel"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AvailableProjects;