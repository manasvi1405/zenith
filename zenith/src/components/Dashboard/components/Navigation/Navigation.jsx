import React, { useState } from "react";
import NavItem from "./NavItem";
import "./Navigation.css"

const Navigation = ({ onNavItemClick }) => {
  const [isResized, setIsResized] = useState(false);

  const toggleResize = () => {
    setIsResized(!isResized);
  };

  const handleNavClick = (view) => {
    console.log("Navigation clicked:", view);
    if (onNavItemClick) {
      onNavItemClick(view);
    } else {
      console.error("onNavItemClick is not defined");
    }
  };

  return (
    <nav className={`navigation ${isResized ? "collapsed" : ""}`}>
      <div className="resize-handle" onClick={toggleResize}>
        {isResized ? "➡️" : "⬅️"}
      </div>

      <ul className="nav-items">
        <NavItem icon="🏠" label={isResized ? "" : "Home"} onClick={() => handleNavClick("Home")} />
        <NavItem icon="🔄" label={isResized ? "" : "Ongoing Project"} onClick={() => handleNavClick("OngoingProject")} />
        <NavItem icon="➕" label={isResized ? "" : "Create Project"} onClick={() => handleNavClick("CreateProject")} />
        <NavItem icon="📌" label={isResized ? "" : "Posted Project"} onClick={() => handleNavClick("PostedProject")} />
        <NavItem icon="📞" label={isResized ? "" : "Contact Us"} onClick={() => handleNavClick("ContactUs")} />
        <NavItem icon="🔔" label={isResized ? "" : "Notifications"} onClick={() => handleNavClick("Notifications")} />

        {/* Logout at the bottom */}
        <div className="logout-container">
          <NavItem icon="🚪" label={isResized ? "" : "Logout"} onClick={() => handleNavClick("Logout")} />
        </div>
      </ul>
    </nav>
  );
};

export default Navigation;
