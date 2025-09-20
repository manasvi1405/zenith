import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from './components/Header/Header';
import Navigation from './components/Navigation/Navigation';
import MainPanel from './components/MainPanel/MainPanel';
import ChatPanel from './components/ChatPanel/ChatPanel';

import '../Dashboard/Dashboard.css';

import OngoingProjects from '../Projects/OngoingProjects';
import CreateProjectView from '../Projects/CreateProject/CreateProject';
import ProjectPage from '../Projects/ProjectPage';
import ContactPage from './components/ContactUs/ContactPage';
// import NotificationPanel from '../../Notification/NotificationPanel';

function App({ setIsAuthenticated }) {
  const [currentView, setCurrentView] = useState('Home');
  const navigate = useNavigate();

  const handleNavItemClick = (view) => {
    console.log("Navigation item clicked in App:", view);
    if (view === 'Logout') {
      handleLogout();
    } else {
      setCurrentView(view);
    }
  };

  const handleLogout = () => {
    try {
      // Clear session/local storage
      sessionStorage.removeItem('loggedUser');
      localStorage.clear();

      // Update auth state and navigate to login
      setIsAuthenticated(false);
      navigate('/auth');

      console.log("User logged out successfully.");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const renderMainContent = () => {
    switch (currentView) {
      case 'Home':
        return <MainPanel />;
      case 'OngoingProject':
        return <OngoingProjects/>
      case 'CreateProject':
        return <CreateProjectView />;
      case 'ContactUs':
        return <ContactPage />;
      case 'NotificationPanel':
        return <NotificationPanel />;
      case 'PostedProject':
        return <ProjectPage />;
        case 'ContactUs':
        return <ContactPage />;
      default:
        return <MainPanel />;
    }
  };

  return (
    <div className="app">
      <Header onNotificationClick={() => setCurrentView('NotificationPanel')} />
      <div className="main-container">
        <Navigation onNavItemClick={handleNavItemClick} />
        {renderMainContent()}
        <ChatPanel />
      </div>
    </div>
  );
}

export default App;