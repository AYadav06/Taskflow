import { useState } from "react";
import type { ColumnType } from "../../types/task";

interface AddTaskModalProps {
  isOpen: boolean;
  column: ColumnType;
  onClose: () => void;
  onCreate: (title: string, column: ColumnType) => void;
}

export const AddTaskModal = ({
  isOpen,
  column,
  onClose,
  onCreate,
}: AddTaskModalProps) => {
  const [title, setTitle] = useState("");

  if (!isOpen) return null;

  const handleCreate = () => {
    if (!title.trim()) return;

    onCreate(title, column);

    setTitle("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white rounded-xl p-6 w-96">

        <h2 className="text-xl font-semibold mb-4">
          Add Task
        </h2>

        <input
          className="border w-full rounded-lg p-2"
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="flex justify-end gap-3 mt-5">

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border"
          >
            Cancel
          </button>

          <button
            onClick={handleCreate}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white"
          >
            Create
          </button>

        </div>

      </div>
    </div>
  );
};