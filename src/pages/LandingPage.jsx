import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">Prospire</h1>
        <div className="nav-links">
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/register" className="register-btn">Register</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <h2 className="hero-title">
          Find the Best Freelancers or Projects
        </h2>
        <p className="hero-subtitle">
          Connect with talented freelancers or get your projects done by professionals. Post projects, place bids, and collaborate seamlessly.
        </p>
        <div className="hero-buttons">
          <Link to="/register" className="btn primary-btn">Get Started</Link>
          <Link to="/login" className="btn secondary-btn">Learn More</Link>
        </div>
      </section>

      {/* Footer */}
    <footer className="footer">
        <div className="footer-container">
          <div className="footer-section about">
            <h3>About Prospire</h3>
            <p>
              Prospire connects clients and freelancers, enabling seamless project collaboration.
            </p>
          </div>

          <div className="footer-section contact">
            <h3>Contact</h3>
            <p>Email: support@Prospire.com</p>
            <p>Phone: +1 234 567 890</p>
          </div>

          <div className="footer-section social">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>

            </div>
          </div>
        </div>
       
      </footer>
    </div>
  );
};

export default LandingPage;
