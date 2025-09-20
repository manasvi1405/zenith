// ProjectForm.jsx
import React, { useState } from "react";
import ProjectDetails from "./components/ProjectDetails";
import Requirements from "./components/Requirements";
import Timeline from "./components/Timeline";
import TeamSelection from "./components/TeamSelection";
import ProjectSummary from "./components/ProjectSummary";
import "./CreateProject.css";

const ProjectForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    projectDetails: {
      name: "",
      description: "",
      client: "",
      priority: "Medium",
    },
    requirements: {
      functional: [""],
      nonFunctional: [""],
      stakeholders: [""],
    },
    timeline: {
      startDate: "",
      endDate: "",
      milestones: [{ title: "", date: "", description: "" }],
    },
    team: {
      members: [],
    },
  });

  // Update form data based on step
  const updateFormData = (step, data) => {
    const formDataCopy = { ...formData };
    
    switch(step) {
      case 1:
        formDataCopy.projectDetails = data;
        break;
      case 2:
        formDataCopy.requirements = data;
        break;
      case 3:
        formDataCopy.timeline = data;
        break;
      case 4:
        formDataCopy.team = data;
        break;
      default:
        break;
    }
    
    setFormData(formDataCopy);
  };

  // Handle next step
  const nextStep = () => {
    setCurrentStep(currentStep + 1);
  };

  // Handle previous step
  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  // Handle form submission
  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    // Here you would typically send the data to an API
    nextStep();
  };

  // Render step based on current step number
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <ProjectDetails 
            data={formData.projectDetails} 
            updateData={(data) => updateFormData(1, data)} 
            nextStep={nextStep} 
          />
        );
      case 2:
        return (
          <Requirements 
            data={formData.requirements} 
            updateData={(data) => updateFormData(2, data)} 
            nextStep={nextStep} 
            prevStep={prevStep} 
          />
        );
      case 3:
        return (
          <Timeline 
            data={formData.timeline} 
            updateData={(data) => updateFormData(3, data)} 
            nextStep={nextStep} 
            prevStep={prevStep} 
          />
        );
      case 4:
        return (
          <TeamSelection 
            data={formData.team} 
            updateData={(data) => updateFormData(4, data)} 
            nextStep={nextStep} 
            prevStep={prevStep} 
          />
        );
      case 5:
        return (
          <ProjectSummary 
            data={formData} 
            prevStep={prevStep} 
            handleSubmit={handleSubmit} 
          />
        );
      default:
        return <div>Project Created Successfully!</div>;
    }
  };

  return (
    <div className="project-form-container">
      <div className="progress-bar">
        <div className="progress-steps">
          <div className={`step ${currentStep >= 1 ? "active" : ""}`}>1</div>
          <div className={`step ${currentStep >= 2 ? "active" : ""}`}>2</div>
          <div className={`step ${currentStep >= 3 ? "active" : ""}`}>3</div>
          <div className={`step ${currentStep >= 4 ? "active" : ""}`}>4</div>
          <div className={`step ${currentStep >= 5 ? "active" : ""}`}>5</div>
        </div>
        <div className="progress-labels">
          <div className="label">Project Details</div>
          <div className="label">Requirements</div>
          <div className="label">Timeline</div>
          <div className="label">Team</div>
          <div className="label">Summary</div>
        </div>
      </div>
      <div className="form-content">
        {renderStep()}
      </div>
    </div>
  );
};

export default ProjectForm;