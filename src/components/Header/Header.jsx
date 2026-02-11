import NotificationDropdown from "../NotificationDropdown/NotificationDropdown";
import styles from "./Header.module.css";
import profilepic from "../../assets/images/profilepic.jpg";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.title}>
          <h1>Dashboard</h1>
        </div>

        <div className={styles.actions}>
          <NotificationDropdown />
          
          <div className={styles.userSection}>
            {/* TODO: Replace with actual avatar in /assets/images/ */}
            <img
              src={profilepic}
              alt="User Avatar"
              className={styles.avatar}
            />
            <div className={styles.userInfo}>
              <p className={styles.userName}>Enitan Israel</p>
              <p className={styles.userRole}>Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
