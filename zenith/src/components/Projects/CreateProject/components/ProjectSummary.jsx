import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for routing
import config from "../../../../config.js";
import "../../../Dashboard/Dashboard.jsx";

const ProjectSummary = ({ data, prevStep }) => {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // Initialize useNavigate for navigation

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      setError(null);

      // Retrieve logged-in user information
      const stored = sessionStorage.getItem("loggedUser");
      const loggedInUser = stored ? JSON.parse(stored).user : null;

      console.log("Logged-in user:", loggedInUser);

      if (!loggedInUser || !loggedInUser._id || !loggedInUser.username) {
        throw new Error("Logged-in user information is missing.");
      }

      // Construct the full payload
      const payload = {
        projectDetails: data.projectDetails,
        requirements: data.requirements,
        timeline: data.timeline,
        team: data.team,
        createdBy: {
          id: loggedInUser._id,
          username: loggedInUser.username,
        },
      };

      console.log("Submitting project:", payload);

      // Submit the data to your backend API
      const response = await fetch(`${config.API_BASE_URL}/projects/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Project creation failed.");
      }

      alert("✅ Project created successfully!");

      window.location.reload();
    } catch (error) {
      console.error("Project submission error:", error);
      setError(error.message || "There was an error submitting the project");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-step summary-step">
      <h2>Project Summary</h2>

      {error && <div className="error-message">Error: {error}</div>}

      <div className="summary-section">
        <h3>Project Details</h3>
        <div className="summary-row">
          <div className="summary-label">Project Name:</div>
          <div className="summary-value">{data.projectDetails.name}</div>
        </div>
        <div className="summary-row">
          <div className="summary-label">Description:</div>
          <div className="summary-value">{data.projectDetails.description}</div>
        </div>
        <div className="summary-row">
          <div className="summary-label">Client:</div>
          <div className="summary-value">{data.projectDetails.client}</div>
        </div>
        <div className="summary-row">
          <div className="summary-label">Priority:</div>
          <div className="summary-value">{data.projectDetails.priority}</div>
        </div>
      </div>

      {/* Other sections remain unchanged */}

      <div className="form-actions">
        <button
          type="button"
          className="back-button"
          onClick={prevStep}
          disabled={submitting}
        >
          Back
        </button>
        <button
          type="button"
          className="submit-button"
          onClick={handleSubmit}
          disabled={submitting}
        >
          {submitting ? "Creating..." : "Create Project"}
        </button>
      </div>
    </div>
  );
};

export default ProjectSummary;
