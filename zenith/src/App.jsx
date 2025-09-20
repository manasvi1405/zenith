import React, { useState, useEffect } from "react"; 
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Dashboard from "./components/Dashboard/Dashboard.jsx";
import AuthForm from "./components/Auth/AuthForm.jsx";
import "./App.css";
import ProjectPage from "./components/Projects/ProjectPage.jsx";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!sessionStorage.getItem("loggedUser"));

  useEffect(() => {
    const checkAuth = () => {
      setIsAuthenticated(!!sessionStorage.getItem("loggedUser"));
    };

    window.addEventListener("storage", checkAuth);
    return () => {
      window.removeEventListener("storage", checkAuth);
    };
  }, []);

  return (
    <Routes>
      <Route path="/" element={isAuthenticated ? <Dashboard setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/auth" />} />
      <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/auth" />} />
      <Route path="/auth" element={isAuthenticated ? <Navigate to="/" /> : <AuthForm />} />
      <Route path="/project/:id" element={isAuthenticated ? <ProjectPage /> : <AuthForm />} />
    </Routes>
  );
};

export default App;
