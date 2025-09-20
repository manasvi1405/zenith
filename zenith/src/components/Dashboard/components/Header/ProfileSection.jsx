// components/Header/ProfileSection.jsx
import React from 'react';

const ProfileSection = () => {
  return (
    <div className="profile-section">
      <div className="notification-icon">
        <i className="bell-icon">🔔</i>
        <span className="notification-badge">3</span>
      </div>
      <div className="profile-photo">
        <img src="/assets/profile.png" alt="Profile" className="profile-img" />
      </div>
      <div className="profile-actions">
        <button className="settings-button">⚙️</button>
        <button className="logout-button">🚪</button>
      </div>
    </div>
  );
};

export default ProfileSection;