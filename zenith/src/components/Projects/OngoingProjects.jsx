import { useEffect, useState } from 'react';
import config from '../../config';
import styles from './OngoingProject/styles/OngoingProjects.module.css';
import ProjectCard from './OngoingProject/ProjectCard';

function OngoingProjects({ navigateTo }) {
  const [ongoingProjects, setOngoingProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("loggedUser");
    const loggedInUser = stored ? JSON.parse(stored).user : null;

    if (!loggedInUser || !loggedInUser._id || !loggedInUser.username) {
      setError(new Error("Logged-in user information is missing."));
      setLoading(false);
      return;
    }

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

    const fetchOngoingProjects = async () => {
      try {
        const response = await fetch(`${config.API_BASE_URL}/projects/ongoing`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ userId: loggedInUser._id })
        });

        if (!response.ok) {
          throw new Error("Failed to fetch ongoing projects");
        }

        const data = await response.json();
        console.log("Fetched projects:", data);

        const formattedProjects = data.map((project, index) => ({
          id: project._id?.$oid || index + 1,
          name: project.name,
          endDate: formatDate(project.details?.endDate),
          owner: project.team?.lead?.username || 'Unknown',
          description: project.description || project.details?.description || ''
        }));

        setOngoingProjects(formattedProjects);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOngoingProjects();
  }, []);

  return (
    <div className="main-panel">
      <div className={styles.header}>
        <h1 className={styles.title}>Ongoing Projects</h1>
      </div>

      {loading ? (
        <p style={{ padding: '1rem' }}>Loading projects...</p>
      ) : error ? (
        <p style={{ color: 'red', padding: '1rem' }}>Error: {error.message}</p>
      ) : (
        <div className="projects-container">
          {ongoingProjects.map(project => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              isOngoing={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default OngoingProjects;

