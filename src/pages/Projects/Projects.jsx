import { useState } from "react";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import styles from "./Projects.module.css";

const initialProjects = [
  {
    id: 1,
    name: "Website Redesign",
    status: "In Progress",
    deadline: "2026-03-15",
    budget: "$12,000",
  },
  {
    id: 2,
    name: "Mobile App Development",
    status: "Completed",
    deadline: "2026-02-28",
    budget: "$25,000",
  },
  {
    id: 3,
    name: "AI Dashboard Integration",
    status: "In Progress",
    deadline: "2026-04-10",
    budget: "$18,500",
  },
  {
    id: 4,
    name: "Database Migration",
    status: "Planning",
    deadline: "2026-05-20",
    budget: "$8,000",
  },
  {
    id: 5,
    name: "Cloud Infrastructure Setup",
    status: "Completed",
    deadline: "2026-01-30",
    budget: "$15,000",
  },
  {
    id: 6,
    name: "Security Audit & Compliance",
    status: "In Progress",
    deadline: "2026-03-30",
    budget: "$9,500",
  },
];

export default function Projects() {
  const [projects, setProjects] = useLocalStorage("projects", initialProjects);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    status: "Planning",
    deadline: "",
    budget: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.deadline || !formData.budget) {
      alert("Please fill in all fields");
      return;
    }

    if (editingId !== null) {
      // Update existing project
      setProjects(
        projects.map((project) =>
          project.id === editingId ? { ...project, ...formData } : project
        )
      );
      setEditingId(null);
    } else {
      // Add new project
      const newProject = {
        id: Math.max(...projects.map((p) => p.id), 0) + 1,
        name: formData.name,
        status: formData.status,
        deadline: formData.deadline,
        budget: formData.budget,
      };
      setProjects([...projects, newProject]);
    }

    setFormData({ name: "", status: "Planning", deadline: "", budget: "" });
    setShowModal(false);
  };

  const handleEditProject = (project) => {
    setFormData({
      name: project.name,
      status: project.status,
      deadline: project.deadline,
      budget: project.budget,
    });
    setEditingId(project.id);
    setShowModal(true);
  };

  const handleDeleteProject = (id) => {
    setProjects(projects.filter((project) => project.id !== id));
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return styles.completed;
      case "In Progress":
        return styles.inProgress;
      case "Planning":
        return styles.planning;
      default:
        return "";
    }
  };

  return (
    <div className={styles.projects}>
      <div className={styles.header}>
        <h1 className={styles.title}>Projects</h1>
        <button
          className={styles.newProjectBtn}
          onClick={() => {
            setEditingId(null);
            setFormData({ name: "", status: "Planning", deadline: "", budget: "" });
            setShowModal(true);
          }}
        >
          + New Project
        </button>
      </div>

      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>{editingId ? "Edit Project" : "Add New Project"}</h2>
              <button
                className={styles.closeBtn}
                onClick={() => setShowModal(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleAddProject} className={styles.modalForm}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Project Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter project name"
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="status">Status *</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Planning">Planning</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="deadline">Deadline *</label>
                <input
                  type="date"
                  id="deadline"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleInputChange}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="budget">Budget *</label>
                <input
                  type="text"
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  placeholder="e.g., $10,000"
                />
              </div>
              <div className={styles.modalActions}>
                <button
                  type="button"
                  className={styles.cancelBtn}
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className={styles.submitBtn}>
                  {editingId ? "Update Project" : "Add Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Project Name</th>
              <th>Status</th>
              <th>Deadline</th>
              <th>Budget</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td>
                  <span className={styles.projectName}>{project.name}</span>
                </td>
                <td>
                  <span className={`${styles.status} ${getStatusClass(project.status)}`}>
                    {project.status}
                  </span>
                </td>
                <td>
                  <span className={styles.deadline}>{project.deadline}</span>
                </td>
                <td>
                  <span className={styles.budget}>{project.budget}</span>
                </td>
                <td>
                  <div className={styles.actions}>
                    <button
                      className={styles.actionBtn}
                      title="Edit"
                      onClick={() => handleEditProject(project)}
                    >
                      ✎
                    </button>
                    <button
                      className={styles.actionBtn}
                      title="Delete"
                      onClick={() => {
                        if (
                          window.confirm(
                            "Are you sure you want to delete this project?"
                          )
                        ) {
                          handleDeleteProject(project.id);
                        }
                      }}
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
