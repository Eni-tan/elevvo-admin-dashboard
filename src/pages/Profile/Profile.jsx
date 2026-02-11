import { useState } from "react";
import styles from "./Profile.module.css";
import profilepic from "../../assets/images/profilepic.jpg";
export default function Profile() {
  const [formData, setFormData] = useState({
    name: "Enitan Israel",
    email: "Enit@example.com",
    password: "••••••••",
    confirmPassword: "••••••••",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [profileImage, setProfileImage] = useState(profilepic);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfileImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setSuccessMessage("Profile updated successfully!");
    setIsEditing(false);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <div className={styles.profile}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>My Profile</h1>
          <button
            className={`${styles.editBtn} ${isEditing ? styles.cancel : ""}`}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? "Cancel" : "Edit Profile"}
          </button>
        </div>

        {successMessage && (
          <div className={styles.successMessage}>{successMessage}</div>
        )}

        <div className={styles.profileCard}>
          <div className={styles.avatarSection}>
            <div className={styles.avatarContainer}>
              <img
                src={profileImage}
                alt="User Avatar"
                className={styles.avatar}
              />
              {isEditing && (
                <label className={styles.avatarUpload}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{ display: "none" }}
                  />
                  📷
                </label>
              )}
            </div>
            <div className={styles.avatarInfo}>
              <h2 className={styles.userName}>{formData.name}</h2>
              <p className={styles.userRole}>Administrator</p>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing}
                className={styles.input}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing}
                className={styles.input}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                disabled={!isEditing}
                className={styles.input}
                placeholder="Enter new password"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="confirmPassword" className={styles.label}>
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={!isEditing}
                className={styles.input}
                placeholder="Confirm new password"
              />
            </div>

            {isEditing && (
              <button type="submit" className={styles.submitBtn}>
                Save Changes
              </button>
            )}
          </form>
        </div>

        <div className={styles.additionalInfo}>
          <h3 className={styles.infoTitle}>Account Information</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Member Since</span>
              <span className={styles.infoValue}>January 15, 2023</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Account Status</span>
              <span className={`${styles.infoValue} ${styles.active}`}>
                Active
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Last Login</span>
              <span className={styles.infoValue}>Today at 9:30 AM</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Projects Created</span>
              <span className={styles.infoValue}>24</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
