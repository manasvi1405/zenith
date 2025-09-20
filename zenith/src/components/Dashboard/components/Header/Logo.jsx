// components/Header/Logo.jsx
import React from 'react';

const Logo = () => {
  return (
    <div className="logo-container">
      <img src="/assets/logo.png" alt="Zenith Logo" className="logo" />
      <h1 className="app-name">Zenith</h1>
    </div>
  );
};

export default Logo;