import { TaskCard } from "../TaskCard";
import type { ColumnType, Task } from "../../types/task";
import { Draggable } from "../../hooks/UseDraggable";
import { Droppable } from "../../hooks/UseDroppable";

interface ColProps {
  id:ColumnType
  tasks: Task[];
  columnHeader: React.ReactNode;
  className?: string;
}

export const Column = ({
  id,
  tasks,
  columnHeader,
  className,
}: ColProps) => {
  return (
    <Droppable id={id}>

    <section className={className}>
      {columnHeader}

      <div className="grid gap-4 mt-4">
  {tasks.map((task) => (
    <Draggable
    key={task.id}
    id={task.id}
    >
      <TaskCard task={task} />
    </Draggable>
  ))}
</div>
    </section>
  </Droppable>
  );
};