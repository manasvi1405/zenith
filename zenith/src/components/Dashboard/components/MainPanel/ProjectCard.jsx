// components/MainPanel/ProjectCard.jsx
import React, { useState } from 'react';

const ProjectCard = ({ project }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div 
      className={`project-card ${isExpanded ? 'expanded' : ''}`}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="project-header">
        <h3 className="project-name">{project.name}</h3>
      </div>
      
      <div className="project-dates">
        <div className="date-item">
          <span className="date-label">Start:</span>
          <span className="date-value">{formatDate(project.startDate)}</span>
        </div>
        <div className="date-item">
          <span className="date-label">End:</span>
          <span className="date-value">{formatDate(project.endDate)}</span>
        </div>
      </div>
      
      <div className="project-requirements">
        <div className="req-item">
          <span className="req-label">Requirement:</span>
          <span className="req-value">{project.requirement}</span>
        </div>
        <div className="req-item">
          <span className="req-label">Specification:</span>
          <span className="req-value">{project.specification}</span>
        </div>
      </div>
      
      {isExpanded && (
        <div className="project-description">
          <p>{project.description}</p>
          <button className="apply-button">Apply Now</button>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;