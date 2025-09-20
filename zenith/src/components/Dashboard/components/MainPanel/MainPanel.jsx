import React, { useState, useEffect } from 'react';
import ProjectCard from './ProjectCard';
import ProjectPage from '../../../Projects/ProjectPage';
import config from "../../../../config.js";

const MainPanel = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(`${config.API_BASE_URL}/projects/home`);
        if (!response.ok) throw new Error('Failed to fetch projects');
        const data = await response.json();
        setProjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Robust date formatting with multiple fallbacks
  const formatDate = (dateInput) => {
    try {
      const dateValue = dateInput?.$date ?? dateInput;
      if (!dateValue) return 'N/A';

      const parsedDate = new Date(dateValue);
      if (isNaN(parsedDate)) return 'Invalid Date';

      return parsedDate.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch (error) {
      console.error('Date formatting error:', error);
      return 'Invalid Date';
    }
  };

  const handleProjectSelect = (project) => {
    setSelectedProject({
      ...project,
      startDate: formatDate(project.details?.startDate),
      endDate: formatDate(project.details?.endDate),
    });
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <div className="main-panel">
      {selectedProject ? (
        <div>
          <button onClick={() => setSelectedProject(null)} className="back-button">
            ← Back
          </button>
          <ProjectPage project={selectedProject} />
        </div>
      ) : (
        <div>
          <h2 className="panel-title">Projects</h2>
          <div className="projects-container">
            {projects.map((project, index) => {
              // Ensure a unique key for each project
              const projectId = project._id?.$oid || project._id || `project-${index}`;
              const details = project.details || {};
              const requirements = project.requirements || {};

              return (
                <div 
                  key={projectId} 
                  onClick={() => handleProjectSelect(project)}
                  style={{ cursor: 'pointer' }}
                >
                  <ProjectCard 
                    project={{
                      id: projectId,
                      name: project.name || 'Unnamed Project',
                      startDate: formatDate(details.startDate),
                      endDate: formatDate(details.endDate),
                      requirement: (requirements.functional || [])
                        .filter(Boolean)
                        .join(', ') || 'None specified',
                      specification: (requirements.nonFunctional || [])
                        .filter(Boolean)
                        .join(', ') || 'None specified',
                      description: project.description || 'No description available',
                      status: project.status || 'Draft',
                      team: project.team || {},
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default MainPanel;
