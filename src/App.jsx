import React from "react";
import { BrowserRouter as Router, Routes, Route, } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import PrivateRoute from "./components/PrivateRoute";

// Dashboards
import ClientDashboard from "./pages/client/ClientDashboard";
import FreelancerDashboard from "./pages/freelancer/FreelancerDashboard";

// Client pages
import CreateProject from "./pages/client/CreateProject";
import ClientProjects from "./pages/client/ClientProjects";
import ProjectBids from "./pages/client/ProjectBids";

// Freelancer pages
import AvailableProjects from "./pages/freelancer/AvailableProjects";
import FreelancerBids from "./pages/freelancer/FreelancerBids";
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <Router>
      <Routes>
      {/* Landing page */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Dashboards */}
        <Route path="/client/dashboard" element={<PrivateRoute><ClientDashboard /></PrivateRoute>} />
        <Route path="/freelancer/dashboard" element={<PrivateRoute><FreelancerDashboard /></PrivateRoute>} />

        {/* Client routes */}
        <Route path="/client/create-project" element={<PrivateRoute><CreateProject /></PrivateRoute>} />
        <Route path="/client/projects" element={<PrivateRoute><ClientProjects /></PrivateRoute>} />
        <Route path="/client/projects/:projectId/bids" element={<PrivateRoute><ProjectBids /></PrivateRoute>} />

        {/* Freelancer routes */}
        <Route path="/freelancer/projects" element={<PrivateRoute><AvailableProjects /></PrivateRoute>} />
        <Route path="/freelancer/bids" element={<PrivateRoute><FreelancerBids /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
