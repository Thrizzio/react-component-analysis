import TaskItem from "../shared/TaskItem";

export default function TaskList({
  tasks,
  toggleTask,
  deleteTask,
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      {tasks.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "48px 0",
          }}
        >
          No tasks found
        </div>
      )}

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}