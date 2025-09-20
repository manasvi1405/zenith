import React, { useState } from "react";

const Timeline = ({ data, updateData, nextStep, prevStep }) => {
  const [formData, setFormData] = useState(data);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleMilestoneChange = (index, field, value) => {
    const newMilestones = [...formData.milestones];
    newMilestones[index] = { ...newMilestones[index], [field]: value };
    setFormData({ ...formData, milestones: newMilestones });
  };

  const addMilestone = () => {
    setFormData({
      ...formData,
      milestones: [...formData.milestones, { title: "", date: "", description: "" }]
    });
  };

  const removeMilestone = (index) => {
    const newMilestones = [...formData.milestones];
    newMilestones.splice(index, 1);
    setFormData({ ...formData, milestones: newMilestones });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.startDate) newErrors.startDate = "Start date is required";
    if (!formData.endDate) newErrors.endDate = "End date is required";
    if (formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate)) {
      newErrors.endDate = "End date must be after start date";
    }

    formData.milestones.forEach((milestone, index) => {
      if (!milestone.title.trim()) {
        newErrors[`milestone-${index}-title`] = "Title is required";
      }
      if (!milestone.date) {
        newErrors[`milestone-${index}-date`] = "Date is required";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      updateData(formData);
      nextStep();
    }
  };

  return (
    <div className="form-step">
      <h2>Project Timeline</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="startDate">Start Date</label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className={errors.startDate ? "error" : ""}
            />
            {errors.startDate && <div className="error-text">{errors.startDate}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="endDate">End Date</label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className={errors.endDate ? "error" : ""}
            />
            {errors.endDate && <div className="error-text">{errors.endDate}</div>}
          </div>
        </div>

        <div className="form-section">
          <h3>Milestones</h3>
          {formData.milestones.map((milestone, index) => (
            <div key={`milestone-${index}`} className="milestone-group">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor={`milestone-${index}-title`}>Title</label>
                  <input
                    type="text"
                    id={`milestone-${index}-title`}
                    value={milestone.title}
                    onChange={(e) => handleMilestoneChange(index, "title", e.target.value)}
                    className={errors[`milestone-${index}-title`] ? "error" : ""}
                  />
                  {errors[`milestone-${index}-title`] && (
                    <div className="error-text">{errors[`milestone-${index}-title`]}</div>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor={`milestone-${index}-date`}>Date</label>
                  <input
                    type="date"
                    id={`milestone-${index}-date`}
                    value={milestone.date}
                    onChange={(e) => handleMilestoneChange(index, "date", e.target.value)}
                    className={errors[`milestone-${index}-date`] ? "error" : ""}
                  />
                  {errors[`milestone-${index}-date`] && (
                    <div className="error-text">{errors[`milestone-${index}-date`]}</div>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor={`milestone-${index}-description`}>Description</label>
                <textarea
                  id={`milestone-${index}-description`}
                  value={milestone.description}
                  onChange={(e) => handleMilestoneChange(index, "description", e.target.value)}
                  rows="2"
                ></textarea>
              </div>

              {formData.milestones.length > 1 && (
                <button 
                  type="button" 
                  className="remove-btn milestone-remove"
                  onClick={() => removeMilestone(index)}
                >
                  Remove Milestone
                </button>
              )}
            </div>
          ))}
          <button type="button" className="add-btn" onClick={addMilestone}>
            + Add Milestone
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

export default Timeline;