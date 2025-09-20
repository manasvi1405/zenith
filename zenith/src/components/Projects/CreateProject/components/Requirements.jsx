import React, { useState } from "react";

const Requirements = ({ data, updateData, nextStep, prevStep }) => {
  const [formData, setFormData] = useState(data);

  const handleFunctionalChange = (index, value) => {
    const newFunctional = [...formData.functional];
    newFunctional[index] = value;
    setFormData({ ...formData, functional: newFunctional });
  };

  const handleNonFunctionalChange = (index, value) => {
    const newNonFunctional = [...formData.nonFunctional];
    newNonFunctional[index] = value;
    setFormData({ ...formData, nonFunctional: newNonFunctional });
  };

  const handleStakeholderChange = (index, value) => {
    const newStakeholders = [...formData.stakeholders];
    newStakeholders[index] = value;
    setFormData({ ...formData, stakeholders: newStakeholders });
  };

  const addFunctionalReq = () => {
    setFormData({ ...formData, functional: [...formData.functional, ""] });
  };

  const removeFunctionalReq = (index) => {
    const newFunctional = [...formData.functional];
    newFunctional.splice(index, 1);
    setFormData({ ...formData, functional: newFunctional });
  };

  const addNonFunctionalReq = () => {
    setFormData({ ...formData, nonFunctional: [...formData.nonFunctional, ""] });
  };

  const removeNonFunctionalReq = (index) => {
    const newNonFunctional = [...formData.nonFunctional];
    newNonFunctional.splice(index, 1);
    setFormData({ ...formData, nonFunctional: newNonFunctional });
  };

  const addStakeholder = () => {
    setFormData({ ...formData, stakeholders: [...formData.stakeholders, ""] });
  };

  const removeStakeholder = (index) => {
    const newStakeholders = [...formData.stakeholders];
    newStakeholders.splice(index, 1);
    setFormData({ ...formData, stakeholders: newStakeholders });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateData(formData);
    nextStep();
  };

  return (
    <div className="form-step">
      <h2>Requirements</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>Functional Requirements</h3>
          {formData.functional.map((req, index) => (
            <div key={`functional-${index}`} className="dynamic-input-group">
              <input
                type="text"
                value={req}
                onChange={(e) => handleFunctionalChange(index, e.target.value)}
                placeholder="Enter functional requirement"
              />
              {formData.functional.length > 1 && (
                <button 
                  type="button" 
                  className="remove-btn"
                  onClick={() => removeFunctionalReq(index)}
                >
                  &times;
                </button>
              )}
            </div>
          ))}
          <button type="button" className="add-btn" onClick={addFunctionalReq}>
            + Add Functional Requirement
          </button>
        </div>

        <div className="form-section">
          <h3>Non-Functional Requirements</h3>
          {formData.nonFunctional.map((req, index) => (
            <div key={`non-functional-${index}`} className="dynamic-input-group">
              <input
                type="text"
                value={req}
                onChange={(e) => handleNonFunctionalChange(index, e.target.value)}
                placeholder="Enter non-functional requirement"
              />
              {formData.nonFunctional.length > 1 && (
                <button 
                  type="button" 
                  className="remove-btn"
                  onClick={() => removeNonFunctionalReq(index)}
                >
                  &times;
                </button>
              )}
            </div>
          ))}
          <button type="button" className="add-btn" onClick={addNonFunctionalReq}>
            + Add Non-Functional Requirement
          </button>
        </div>

        <div className="form-section">
          <h3>Stakeholders</h3>
          {formData.stakeholders.map((stakeholder, index) => (
            <div key={`stakeholder-${index}`} className="dynamic-input-group">
              <input
                type="text"
                value={stakeholder}
                onChange={(e) => handleStakeholderChange(index, e.target.value)}
                placeholder="Enter stakeholder name"
              />
              {formData.stakeholders.length > 1 && (
                <button 
                  type="button" 
                  className="remove-btn"
                  onClick={() => removeStakeholder(index)}
                >
                  &times;
                </button>
              )}
            </div>
          ))}
          <button type="button" className="add-btn" onClick={addStakeholder}>
            + Add Stakeholder
          </button>
        </div>

        <div className="form-actions">
          <button type="button" className="back-button" onClick={prevStep}>Back</button>
          <button type="submit" className="next-button">Next</button>
        </div>
      </form>
    </div>
  );
};

export default Requirements;