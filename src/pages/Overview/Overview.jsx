import StatCard from "../../components/StatCard/StatCard";
import Chart from "../../components/Chart/Chart";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import styles from "./Overview.module.css";

export default function Overview() {
  const [projects] = useLocalStorage("projects", []);

  // Calculate dynamic stats from projects
  const totalProjects = projects.length;
  const completedProjects = projects.filter((p) => p.status === "Completed").length;
  const inProgressProjects = projects.filter((p) => p.status === "In Progress").length;
  
  // Calculate total budget (remove $ and convert to number)
  const totalBudget = projects.reduce((sum, p) => {
    const budget = parseInt(p.budget.replace(/[\$,]/g, "")) || 0;
    return sum + budget;
  }, 0);

  const stats = [
    {
      id: 1,
      title: "Total Projects",
      value: totalProjects.toString(),
      icon: "📊",
      trend: 5,
    },
    {
      id: 2,
      title: "Completed",
      value: completedProjects.toString(),
      icon: "✓",
      trend: 3,
    },
    {
      id: 3,
      title: "In Progress",
      value: inProgressProjects.toString(),
      icon: "⚙",
      trend: 2,
    },
    {
      id: 4,
      title: "Total Budget",
      value: `$${totalBudget.toLocaleString()}`,
      icon: "💰",
      trend: 8,
    },
  ];

  const recentActivities = [
    {
      id: 1,
      action: "Dashboard Updated",
      description: "Overview statistics refreshed",
      timestamp: "Just now",
      type: "info",
    },
    {
      id: 2,
      action: "Project Management",
      description: `${totalProjects} projects being tracked`,
      timestamp: "Today",
      type: "success",
    },
    {
      id: 3,
      action: "Budget Allocation",
      description: `Total budget: $${totalBudget.toLocaleString()}`,
      timestamp: "Today",
      type: "info",
    },
    {
      id: 4,
      action: "Project Status",
      description: `${completedProjects} completed, ${inProgressProjects} in progress`,
      timestamp: "Today",
      type: "success",
    },
    {
      id: 5,
      action: "Performance",
      description: `Completion rate: ${totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0}%`,
      timestamp: "This week",
      type: "success",
    },
  ];

  return (
    <div className={styles.overview}>
      <div className={styles.header}>
        <h1 className={styles.pageTitle}>Dashboard Overview</h1>
        <p className={styles.lastUpdated}>Last updated: {new Date().toLocaleTimeString()}</p>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <StatCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
          />
        ))}
      </div>

      <div className={styles.contentSection}>
        <div className={styles.chartWrapper}>
          <Chart />
        </div>

        <div className={styles.activitySection}>
          <h2 className={styles.sectionTitle}>Recent Activity</h2>
          <ul className={styles.activityList}>
            {recentActivities.map((activity) => (
              <li key={activity.id} className={styles.activityItem}>
                <div
                  className={`${styles.statusIndicator} ${styles[activity.type]}`}
                ></div>
                <div className={styles.activityContent}>
                  <h4 className={styles.activityTitle}>{activity.action}</h4>
                  <p className={styles.activityDescription}>
                    {activity.description}
                  </p>
                </div>
                <span className={styles.activityTime}>
                  {activity.timestamp}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.summarySection}>
        <div className={styles.summaryCard}>
          <h3>Project Summary</h3>
          <p className={styles.summaryText}>
            You have <strong>{totalProjects} projects</strong> in total. 
            <strong> {completedProjects} are completed</strong> and 
            <strong> {inProgressProjects} are in progress</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
