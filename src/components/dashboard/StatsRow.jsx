import StatCard from "../shared/StatCard";

export default function StatsRow({
  totalCount,
  completedCount,
  progressPercent,
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: 16,
        marginBottom: 32,
      }}
    >
      <StatCard
        title="Total Tasks"
        value={totalCount}
        subtitle="All time"
      />

      <StatCard
        title="Completed"
        value={completedCount}
        subtitle="Done ✓"
        valueColor="#22c55e"
      />

      <StatCard
        title="Remaining"
        value={totalCount - completedCount}
        subtitle="To do"
        valueColor="#f59e0b"
      />

      <StatCard
        title="Progress"
        value={`${progressPercent}%`}
        subtitle=""
        valueColor="#6366f1"
        progressBar
        progressPercent={progressPercent}
      />
    </div>
  );
}