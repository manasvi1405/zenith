// src/components/ApplicationModal.jsx
import React, { useState } from 'react';
import './style/ApplicationModal.css';

const ApplicationModal = ({ role, onClose, onSubmit }) => {
  const [accepted, setAccepted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (accepted) {
      onSubmit();
    }
  };

  const getSkillsForRole = (role) => {
    switch(role) {
      case 'Frontend Developer': return 'ReactJS, Typescript, Material UI';
      case 'Backend Developer': return 'Node.js, Express, MongoDB';
      case 'UX Designer': return 'Figma, Adobe XD, User Research';
      case 'DevOps Engineer': return 'Docker, Kubernetes, CI/CD';
      case 'QA Engineer': return 'Jest, Cypress, Manual Testing';
      default: return '';
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <button
          onClick={onClose}
          className="close-button"
        >
          ×
        </button>
        
        <h2 className="modal-title">Apply for {role}</h2>
        
        <div className="role-info">
          <p className="role-requirement"><strong>Requirement:</strong> {role}</p>
          <p className="role-skills">
            <strong>Skills Required:</strong> {getSkillsForRole(role)}
          </p>
        </div>
        
        <div className="terms-container">
          <ol className="terms-list">
            <li>I understand that submission of this application does not guarantee my selection for the role.</li>
            <li>I agree to be contacted by the project team regarding my application.</li>
            <li>I acknowledge that I possess the skills and experience necessary to fulfill the requirements of this position.</li>
            <li>If selected, I commit to following the project guidelines, deadlines, and quality standards.</li>
          </ol>
        </div>
        
        <div className="checkbox-container">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={accepted}
              onChange={() => setAccepted(!accepted)}
              className="terms-checkbox"
            />
            <span>Yes, I accept the terms and conditions</span>
          </label>
        </div>
        
        <div className="button-group">
          <button
            className="cancel-button"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className={`submit-button ${!accepted ? 'disabled' : ''}`}
            onClick={handleSubmit}
            disabled={!accepted}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationModal;