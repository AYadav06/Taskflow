import { useState } from "react";
import {
  ProjectColors,
  type Project,
  type ProjectColor,
} from "../../types/project";

type AddProjectModelProps = {
  onCreate: (project: Project) => void;
  onClose: () => void;
};

export const AddProjectModel = ({
  onCreate,
  onClose,
}: AddProjectModelProps) => {
  const [name, setName] = useState("");
  const [color, setColor] = useState<ProjectColor | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !color) return;

    const newProject: Project = {
      id: crypto.randomUUID(),
      name,
      color,
    };

    onCreate(newProject);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-black p-6 shadow-2xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Create Project</h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleCreate}>
          <input
            type="text"
            placeholder="Project name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-violet-500"
          />

          {/* Colors */}
          <div className="mt-4 flex gap-3">
            {Object.entries(ProjectColors).map(([name, value]) => (
              <button
                key={name}
                type="button"
                onClick={() => setColor(value)}
                className={`flex h-12 w-12 items-center justify-center rounded-xl border transition
                ${
                  color === value
                    ? "border-violet-500 ring-2 ring-violet-400"
                    : "border-slate-300 hover:scale-105"
                }`}
              >
                <div className={`h-6 w-6 rounded-full ${value}`} />
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-8 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!name.trim() || !color}
              className="rounded-lg bg-violet-600 px-4 py-2 text-black hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};