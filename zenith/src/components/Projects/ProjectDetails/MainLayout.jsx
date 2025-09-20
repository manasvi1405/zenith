// src/layouts/MainLayout.jsx
import React from 'react';
import './style/MainLayout.css';

const MainLayout = ({ left, middle, right }) => {
  return (
    <div className="main-layout">
      
      <div className="middle-section">
        {middle}
      </div>
      
    </div>
  );
};

export default MainLayout;