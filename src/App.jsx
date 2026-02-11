import { useState, useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { SidebarProvider } from "./context/SidebarContext";
import { useLocalStorage } from "./hooks/useLocalStorage";
import AppContent from "./AppContent.jsx";
import Login from "./pages/Login/Login.jsx";
import "./styles/index.css";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage(
    "isAuthenticated",
    false
  );
  const [user, setUser] = useLocalStorage("user", null);

  const handleLogin = (credentials) => {
    setUser(credentials);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <SidebarProvider>
      <Router>
        <AppContent onLogout={handleLogout} />
      </Router>
    </SidebarProvider>
  );
}
