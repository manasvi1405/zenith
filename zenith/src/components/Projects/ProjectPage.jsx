// src/pages/ProjectPage.jsx
import React from 'react';
import MainLayout from './ProjectDetails/MainLayout';
import BackButton from './ProjectDetails/BackButton';
import ProjectDetails from './ProjectDetails/ProjectDetails';
import RequirementsTable from './ProjectDetails/RequirementsTable';
import './ProjectDetails/style/ProjectPage.css';

const ProjectPage = () => {
  return (
    <div className="project-page">
      <MainLayout
        middle={
          <div className="project-content">
            <ProjectDetails />
            <RequirementsTable />
          </div>
        }
      />
    </div>
  );
};

export default ProjectPage;