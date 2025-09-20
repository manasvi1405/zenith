// src/components/RequirementsTable.jsx
import React, { useState } from 'react';
import ApplicationModal from './ApplicationModal';
import './style/RequirementsTable.css';

const RequirementsTable = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [appliedRoles, setAppliedRoles] = useState([]);

  const requirements = [
    { role: 'Frontend Developer', skills: 'ReactJS, Typescript, Material UI' },
    { role: 'Backend Developer', skills: 'Node.js, Express, MongoDB' },
    { role: 'UX Designer', skills: 'Figma, Adobe XD, User Research' },
    { role: 'DevOps Engineer', skills: 'Docker, Kubernetes, CI/CD' },
    { role: 'QA Engineer', skills: 'Jest, Cypress, Manual Testing' },
  ];

  const handleApply = (role) => {
    setSelectedRole(role);
    setShowModal(true);
  };

  const handleApplicationSubmit = () => {
    setAppliedRoles([...appliedRoles, selectedRole]);
    setShowModal(false);
  };

  return (
    <div className="requirements-container">
      <h2 className="requirements-title">Project Requirements</h2>
      <div className="table-container">
        <table className="requirements-table">
          <thead>
            <tr>
              <th>Requirement</th>
              <th>Sample</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {requirements.map((req, index) => (
              <tr key={index}>
                <td>{req.role}</td>
                <td>{req.skills}</td>
                <td className="action-cell">
                  {appliedRoles.includes(req.role) ? (
                    <span className="applied-status">Applied</span>
                  ) : (
                    <button
                      onClick={() => handleApply(req.role)}
                      className="apply-button"
                    >
                      Apply
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <ApplicationModal
          role={selectedRole}
          onClose={() => setShowModal(false)}
          onSubmit={handleApplicationSubmit}
        />
      )}
    </div>
  );
};

export default RequirementsTable;