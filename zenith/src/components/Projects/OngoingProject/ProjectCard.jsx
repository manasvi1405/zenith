import { useState } from 'react';
import styles from './styles/ProjectCard.module.css';

function ProjectCard({ project, isOngoing }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="project-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.cardContent}>
        <div className={styles.mainInfo}>
          <h3 className={styles.projectName}>{project.name}</h3>
          <div className={styles.details}>
            <p className={styles.projectDate}>End Date: {project.endDate}</p>
            <p className={styles.projectOwner}>Owner: {project.owner}</p>
          </div>
        </div>
        
        {isHovered && (
          <div className={styles.expandedInfo}>
            <div className={styles.row}>
              <p className={styles.description}>{project.description}</p>
              {isOngoing && (
                <button className={styles.collabButton}>
                  Collaborate
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;