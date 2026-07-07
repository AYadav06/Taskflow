import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  Activity,
  BarChart3,
  Settings,
  Plus,
  ChevronLeft,
} from "lucide-react";
import { SidebarItem } from "./SidebarItem";
import { ProjectItem } from "./ProjectItem";
import { useState } from "react";
import { AddProjectModel } from "../Models/AddProjectModel";

export default function Sidebar() {
  const [isProjectModelOpen,setIsProjectModelOpen]=useState(false);

  const [projects,setProjects]=useState([
    {id:crypto.randomUUID(),
      name:"website builder",
      color:"bg-violet-500"
    },
  ]);
  return (
    <aside className="flex h-screen w-72 flex-col bg-slate-950 text-white">
      {/* Logo */}
      <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
        <div>
          <h1 className="text-2xl font-bold">TaskFlow</h1>
        </div>

        <button className="rounded-lg p-2 hover:bg-slate-800">
          <ChevronLeft size={18} />
        </button>
      </div>

      {/* Navigation */}
      <div className="mt-6 px-4">
        <nav className="space-y-2">
          <SidebarItem
            icon={<LayoutDashboard size={20} />}
            title="Board"
            active
          />

          <SidebarItem
            icon={<CheckSquare size={20} />}
            title="My Tasks"
          />

          <SidebarItem
            icon={<Calendar size={20} />}
            title="Calendar"
          />

          <SidebarItem
            icon={<Activity size={20} />}
            title="Activity"
          />

          <SidebarItem
            icon={<BarChart3 size={20} />}
            title="Reports"
          />

          <SidebarItem
            icon={<Settings size={20} />}
            title="Settings"
          />
        </nav>
      </div>

      {/* Projects */}
      <div className="mt-8 px-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            Projects
          </h2>

          <button onClick={()=>setIsProjectModelOpen(true)}  className="rounded-lg bg-slate-800 p-2 hover:bg-slate-700">
            <Plus size={16} />
          </button>
        </div>
        {isProjectModelOpen  && (
          <AddProjectModel 
          onCreate={(project)=>{
            setProjects((prev) =>[...prev,project]);
            setIsProjectModelOpen(false);
          }}
          onClose={()=>setIsProjectModelOpen(false)}
          />
        )
        }
        <div className="space-y-3">
          {projects.map((project)=>(
            <ProjectItem key={project.id}
            color={project.color}
            name={project.name} />
            ))}
        </div>
      </div>

      {/* User */}
      <div className="mt-auto border-t border-slate-800 p-5">
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/100"
            alt="User"
            className="h-12 w-12 rounded-full"
          />

          <div className="flex-1">
            <h3 className="font-semibold">Amit Yadav</h3>

            <p className="text-sm text-slate-400">
              amit@example.com
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
