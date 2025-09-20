import React, { useState, useEffect } from "react";
import config from "../../../../config.js";

const TeamSelection = ({ data, updateData, nextStep, prevStep }) => {
  const [availableMembers, setAvailableMembers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState(data.members || []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const loggedUser = JSON.parse(sessionStorage.getItem("loggedUser"))?.user;
        if (!loggedUser?._id) throw new Error("User not authenticated");

        const response = await fetch(`${config.API_BASE_URL}/api/users/allExceptUser`, {
          method: "POST",
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          credentials: 'include',
          body: `userId=${encodeURIComponent(loggedUser._id)}`
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to fetch users');
        }

        const result = await response.json();
        const transformedUsers = result.users.map(user => ({
          _id: user._id?.timestamp || user._id,
          name: user.details?.personalDetails?.fullName || 'No name provided',
          skills: user.details?.skillsAndInterests?.technicalSkills?.split(', ') || [],
          qualities: user.details?.skillsAndInterests?.areasOfInterest?.split(', ') || [],
          role: user.details?.professionalDetails?.jobTitle || '',
          experience: user.details?.professionalDetails?.yearsOfExperience || '0'
        }));

        setAvailableMembers(transformedUsers);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSelectMember = (member) => {
    setSelectedMembers([...selectedMembers, member]);
    setAvailableMembers(availableMembers.filter(m => m._id !== member._id));
  };

  const handleRemoveMember = (id) => {
    const memberToRemove = selectedMembers.find(m => m._id === id);
    setSelectedMembers(selectedMembers.filter(m => m._id !== id));
    if (memberToRemove) setAvailableMembers([...availableMembers, memberToRemove]);
  };

  const handleRoleChange = (id, role) => {
    setSelectedMembers(selectedMembers.map(member =>
      member._id === id ? { ...member, role } : member
    ));
  };

  const handleSubmit = () => {
    updateData({ members: selectedMembers });
    nextStep();
  };

  if (loading) return <div>Loading team members...</div>;
  if (error) return <div>Error loading members: {error}</div>;

  return (
    <div className="form-step">
      <h2>Team Selection (Optional)</h2>
      <p className="form-help-text">Select team members for your project or skip this step.</p>

      <div className="members-list">
        <h3>Available Members</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Skills</th>
                <th>Experience</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {availableMembers.map((member) => (
                <tr key={member._id}>
                  <td>{member.name}</td>
                  <td>{member.skills.join(", ")}</td>
                  <td>{member.experience} years</td>
                  <td>
                    <button
                      type="button"
                      className="action-button"
                      onClick={() => handleSelectMember(member)}
                    >
                      Add
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="selected-members">
        <h3>Selected Team</h3>
        {selectedMembers.length > 0 ? (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {selectedMembers.map((member) => (
                  <tr key={member._id}>
                    <td>{member.name}</td>
                    <td>
                      <select
                        value={member.role}
                        onChange={(e) => handleRoleChange(member._id, e.target.value)}
                      >
                        <option value="">Assign Role</option>
                        <option value="Frontend Developer">Frontend Developer</option>
                        <option value="Backend Developer">Backend Developer</option>
                        <option value="Full Stack Developer">Full Stack Developer</option>
                      </select>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="action-button remove"
                        onClick={() => handleRemoveMember(member._id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty-message">No team members selected yet</p>
        )}
      </div>

      <div className="form-actions">
        <button type="button" className="back-button" onClick={prevStep}>Back</button>
        <button
          type="button"
          className="skip-button"
          onClick={() => {
            updateData({ members: [] });
            nextStep();
          }}
        >
          Skip
        </button>
        <button type="button" className="next-button" onClick={handleSubmit}>
          Next
        </button>
      </div>
    </div>
  );
};

export default TeamSelection;
