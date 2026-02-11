import { useContext } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";
import Overview from "./pages/Overview/Overview";
import Projects from "./pages/Projects/Projects";
import Profile from "./pages/Profile/Profile";
import { SidebarContext } from "./context/SidebarContext";
import styles from "./AppContent.module.css";

export default function AppContent({ onLogout }) {
  const { isCollapsed } = useContext(SidebarContext);
  const marginLeft = isCollapsed ? "100px" : "320px";

  return (
    <div className={styles.container}>
      <Sidebar onLogout={onLogout} />
      <div 
        className={styles.contentWrapper}
        style={{ marginLeft, transition: "margin-left 0.3s ease" }}
      >
        <Header />
        <main className={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
