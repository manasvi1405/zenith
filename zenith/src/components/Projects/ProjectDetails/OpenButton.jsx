// src/components/OpenButton.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './css/OpenButton.css';

const OpenButton = () => {
  const navigate = useNavigate();

  return (
    <button 
      onClick={() => navigate('/project')} 
      className="open-button"
    >
      Open Me
    </button>
  );
};

export default OpenButton;