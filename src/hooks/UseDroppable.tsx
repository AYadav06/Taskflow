import { useDroppable } from "@dnd-kit/react";

interface DroppableProps {
  id: string;
  children: React.ReactNode;
}

export function Droppable({ id, children }: DroppableProps) {
  const { ref, isDropTarget } = useDroppable({
    id,
  });

  return (
    <div
      ref={ref}
      className={`min-h-full rounded-xl transition-colors ${
        isDropTarget ? "ring-2 ring-blue-500 bg-blue-50" : ""
      }`}
    >
      {children}
    </div>
  );
}