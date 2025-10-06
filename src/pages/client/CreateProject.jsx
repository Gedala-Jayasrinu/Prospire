import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axiosInstance";
import "./CreateProject.css";

const CreateProject = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    budget: "",
    deadline: "",
  });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    
    try {
      const res = await axiosInstance.post("/client/projects", form);
      setMessage(`✓ Project "${res.data.title}" created successfully!`);
      setIsSuccess(true);
      setForm({ title: "", description: "", budget: "", deadline: "" });
      
      setTimeout(() => {
        navigate("/client/projects");
      }, 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || "✗ Failed to create project");
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-project-container">
      <div className="create-project-header">
        <button onClick={() => navigate("/client/dashboard")} className="btn-back">
          ← Back to Dashboard
        </button>
        <h1 className="page-title">Create New Project</h1>
      </div>

      <div className="create-project-content">
        <div className="project-form-card">
          {message && (
            <div className={`notification ${isSuccess ? 'success' : 'error'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="project-form">
            <div className="form-group">
              <label htmlFor="title">Project Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                placeholder="Enter project title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Project Description *</label>
              <textarea
                id="description"
                name="description"
                placeholder="Describe your project in detail"
                value={form.description}
                onChange={handleChange}
                rows="6"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="budget">Budget (₹) *</label>
                <input
                  type="number"
                  id="budget"
                  name="budget"
                  placeholder="Enter budget amount"
                  value={form.budget}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="deadline">Deadline *</label>
                <input
                  type="date"
                  id="deadline"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn-submit"
                disabled={loading}
              >
                {loading ? 'Creating...' : 'Create Project'}
              </button>
              <button 
                type="button" 
                onClick={() => navigate("/client/dashboard")}
                className="btn-cancel"
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        <div className="info-sidebar">
          <div className="info-card">
            <h3>💡 Tips for Success</h3>
            <ul>
              <li>Write a clear and detailed project description</li>
              <li>Set a realistic budget and deadline</li>
              <li>Include specific requirements and deliverables</li>
              <li>Respond promptly to freelancer questions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateProject;