// src/components/ProjectDetails.jsx
import React from 'react';
import './style/ProjectDetails.css';

const ProjectDetails = () => {
  return (
    <div className="project-details">
      <h1 className="project-title">Enterprise Resource Planning System</h1>
      <p className="project-description">
        Development of a comprehensive ERP system with modules for HR, Finance, Inventory, and Sales
        Management. The system will streamline business operations and provide real-time data analytics.
      </p>
      <div className="project-end-date">
        <span className="date-label">End Date: </span>
        <span className="date-value">June 30, 2025</span>
      </div>
      <div className="separator"></div>
    </div>
  );
};

export default ProjectDetails;