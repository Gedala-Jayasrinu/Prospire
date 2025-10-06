import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axiosInstance";
import "./FreelancerBids.css";

const FreelancerBids = () => {
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axiosInstance
      .get("/freelancer/bids")
      .then((res) => {
        setBids(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load bids");
        setLoading(false);
      });
  }, []);

  return (
    <div className="freelancer-bids-container">
      <div className="bids-header">
        <button onClick={() => navigate("/freelancer/dashboard")} className="btn-back">
          ← Back to Dashboard
        </button>
        <h1 className="bids-title">My Bids</h1>
      </div>

      <div className="bids-content">
        {loading && <div className="loading-message">Loading your bids...</div>}
        
        {error && <div className="error-message">{error}</div>}
        
        {!loading && !error && bids.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No Bids Yet</h3>
            <p>You haven't submitted any bids. Browse available projects to get started!</p>
            <button 
              onClick={() => navigate("/freelancer/projects")}
              className="btn-primary"
            >
              View Projects
            </button>
          </div>
        )}

        {!loading && !error && bids.length > 0 && (
          <div className="bids-list">
            {bids.map((bid) => (
              <div key={bid.id} className="bid-card">
                <div className="bid-header-section">
                  <h3 className="bid-project-id">Project #{bid.projectId}</h3>
                  <span className={`bid-status ${bid.accepted ? 'accepted' : 'pending'}`}>
                    {bid.accepted ? '✓ Accepted' : '⏳ Pending'}
                  </span>
                </div>
                
                <div className="bid-details">
                  <div className="bid-detail-item">
                    <span className="detail-label">Bid Amount:</span>
                    <span className="detail-value">${bid.amount}</span>
                  </div>
                  
                  <div className="bid-detail-item">
                    <span className="detail-label">Your Message:</span>
                    <p className="bid-message">{bid.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FreelancerBids;