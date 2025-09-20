// NavItem.jsx
import React from "react";

const NavItem = ({ icon, label, onClick, nested }) => {
  const handleClick = (e) => {
    e.preventDefault();
    if (onClick) {
      onClick();
    }
  };

  return (
    <li className={`nav-item ${nested ? "nested" : ""}`}>
      <div className="nav-link" onClick={handleClick}>
        <span className="nav-icon">{icon}</span>
        <span className="nav-label">{label}</span>
      </div>
    </li>
  );
};

export default NavItem;