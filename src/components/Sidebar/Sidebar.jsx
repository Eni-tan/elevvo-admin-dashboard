import { useState, useContext } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";
import dashboardIcon from "../../assets/logos/dashboard.png";
import userIcon from "../../assets/logos/user-pen.png";
import { SidebarContext } from "../../context/SidebarContext";

export default function Sidebar({ onLogout }) {
  const { isCollapsed, setIsCollapsed } = useContext(SidebarContext);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      onLogout();
    }
  };

  return (
    <aside className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ""}`}>
      <div className={styles.header}>
        <div className={styles.logo}>
          {/* TODO: Replace with actual logo in /assets/logos/ */}
          {/* <img
            src="/src/assets/logos/elevvo-logo.svg"
            alt="Logo"
            className={styles.logoImage}
          /> */}
          {!isCollapsed && <span className={styles.logoText}>Admin Panel</span>}
        </div>
        <button
          className={styles.toggleBtn}
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
        >
          {isCollapsed ? "✕" : "☰"}
        </button>
      </div>

      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              <span className={styles.icon}><img src={dashboardIcon} alt="Dashboard" /></span>
              {!isCollapsed && <span>Overview</span>}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              <span className={styles.icon}>📁</span>
              {!isCollapsed && <span>Projects</span>}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              <span className={styles.icon}><img src={userIcon} alt="Profile" /></span>
              {!isCollapsed && <span>Profile</span>}
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className={styles.footer}>
        {!isCollapsed && (
          <button className={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        )}
        {isCollapsed && (
          <button 
            className={styles.logoutBtnIcon} 
            title="Logout"
            onClick={handleLogout}
          >
            🚪
          </button>
        )}
      </div>
    </aside>
  );
}
