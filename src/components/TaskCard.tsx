import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
}

export const TaskCard = ({ task }: TaskCardProps) => {
  return (
    <div className="w-full min-h-32 rounded-xl p-4 bg-red-300">
      <h2 className="font-semibold">{task.title}</h2>
    </div>
  );
};