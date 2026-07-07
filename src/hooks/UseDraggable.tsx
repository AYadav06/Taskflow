import { useDraggable } from "@dnd-kit/react";

interface Props {
  id: string;
  children: React.ReactNode;
}

export function Draggable({ id, children }: Props) {
  const { ref, isDragging } = useDraggable({
    id,
  });

  return (
    <div
      ref={ref}
      className={isDragging ? "opacity-50 cursor-grabbing" : "cursor-grab"}
    >
      {children}
    </div>
  );
}