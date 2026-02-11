import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import styles from "./Chart.module.css";

export default function Chart() {
  const data = [
    { name: "Jan", revenue: 4000, clients: 24 },
    { name: "Feb", revenue: 3000, clients: 13 },
    { name: "Mar", revenue: 2000, clients: 98 },
    { name: "Apr", revenue: 2780, clients: 39 },
    { name: "May", revenue: 1890, clients: 48 },
    { name: "Jun", revenue: 2390, clients: 38 },
    { name: "Jul", revenue: 3490, clients: 43 },
  ];

  return (
    <div className={styles.chartContainer}>
      <div className={styles.header}>
        <h2 className={styles.title}>Revenue & Clients Trend</h2>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="name" stroke="#7f8c8d" />
          <YAxis stroke="#7f8c8d" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e0e0e0",
              borderRadius: "8px",
            }}
          />
          <Legend wrapperStyle={{ paddingTop: "20px" }} />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#3498db"
            strokeWidth={2}
            dot={{ fill: "#3498db", r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="clients"
            stroke="#2ecc71"
            strokeWidth={2}
            dot={{ fill: "#2ecc71", r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
