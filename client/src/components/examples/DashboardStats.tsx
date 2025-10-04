import { DashboardStats } from "../DashboardStats";

export default function DashboardStatsExample() {
  const stats = {
    total: 248,
    pending: 67,
    completed: 181,
    avgDays: 45,
  };

  return (
    <div className="p-6">
      <DashboardStats stats={stats} />
    </div>
  );
}
