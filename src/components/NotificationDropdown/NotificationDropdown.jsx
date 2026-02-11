import { useState, useRef, useEffect } from "react";
import styles from "./NotificationDropdown.module.css";

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const notifications = [
    {
      id: 1,
      message: "Project XYZ completed successfully",
      time: "2 hours ago",
      icon: "✓",
    },
    {
      id: 2,
      message: "New client request from Acme Corp",
      time: "4 hours ago",
      icon: "📧",
    },
    {
      id: 3,
      message: "Budget alert: 80% of Q1 budget used",
      time: "6 hours ago",
      icon: "⚠️",
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={styles.notificationContainer} ref={dropdownRef}>
      <button
        className={styles.notificationBtn}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Notifications"
      >
        🔔
        <span className={styles.badge}>{notifications.length}</span>
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <div className={styles.header}>
            <h3>Notifications</h3>
          </div>

          <ul className={styles.notificationList}>
            {notifications.map((notification) => (
              <li key={notification.id} className={styles.notificationItem}>
                <span className={styles.icon}>{notification.icon}</span>
                <div className={styles.content}>
                  <p className={styles.message}>{notification.message}</p>
                  <p className={styles.time}>{notification.time}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className={styles.footer}>
            <button className={styles.viewAllBtn}>View All</button>
          </div>
        </div>
      )}
    </div>
  );
}
