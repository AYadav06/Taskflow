import { useState } from "react"
import { Column } from "../Column/Column"
import { ColumnHeader } from "../Column/ColumnHeader"
import { Filter } from "../Filter"
import { AddTaskModal } from "../Models/AddTaskModal"
import { Navbar } from "../Navbar"
import { TaskCard } from "../TaskCard"
import type { ColumnType, Task } from "../../types/task"
import { DragDropProvider } from "@dnd-kit/react"



export const Board = () => {
const [tasks, setTasks] = useState<Task[]>([
  {
    id: crypto.randomUUID(),
    title: "Learn React",
    column: "todo",
  },
  {
    id: crypto.randomUUID(),
    title: "Learn TypeScript",
    column: "inprogress",
  },
  {
    id: crypto.randomUUID(),
    title: "Learn Dnd Kit",
    column: "review",
  },
  {
    id: crypto.randomUUID(),
    title: "Deploy Project",
    column: "done",
  },
]);
const [isModalOpen, setIsModalOpen] = useState(false);

const [selectedColumn, setSelectedColumn] =
  useState<ColumnType>("todo");

const openModal = (column: ColumnType) => {
  setSelectedColumn(column);
  setIsModalOpen(true);
};
const addTask = (
  title: string,
  column: ColumnType
) => {
  setTasks((prev) => [
    ...prev,
    {
      id: crypto.randomUUID(),
      title,
      column,
    },
  ]);
};
const handleDragEnd = (event: any) => {
  if (event.canceled) return;
  
  
  console.log(event);
  const taskId = event.operation.source?.id;
  const targetColumn = event.operation.target?.id;

  if (!targetColumn) return;

  setTasks((prev) =>
    prev.map((task) =>
      task.id === taskId
        ? {
            ...task,
            column: targetColumn,
          }
        : task
    )
  );
};

  return <>
  <DragDropProvider 
  onDragEnd={handleDragEnd} >

  <div className="">
    <div className='bg-amber-200 w-max'>
      <Navbar />
    </div>
    <div>
      <Filter />
    </div>
    <AddTaskModal
    isOpen={isModalOpen}
    column={selectedColumn}
    onClose={() => setIsModalOpen(false)}
    onCreate={addTask}
/>
    
    <main className="grid grid-cols-4 gap-8 h-100 w-full">
     <Column id="todo"
  className="bg-green-100 rounded-xl pt-2 p-4"
  columnHeader={
 <ColumnHeader
    title="Todo"
    column="todo"
    onAddTask={openModal}
/>
  }
  tasks={tasks.filter(task => task.column === "todo")}
/>
     
      <Column  id="inprogress"
        className="bg-neutral-200 rounded-xl pt-2 p-4"
       columnHeader={
         <ColumnHeader
         title="In Progress"
         column="inprogress"
         onAddTask={openModal}
         />
        }     
        tasks={tasks.filter(task => task.column === "inprogress")} />

      <Column  id="review"
       className="bg-blue-100 rounded-xl pt-2 p-4"
      columnHeader={
         <ColumnHeader
         title="Review"
         column="review"
         onAddTask={openModal}
         /> }  
        tasks={tasks.filter(task => task.column === "review")}
        />

      <Column  id="done"
      className="bg-pink-100 rounded-xl pt-2 p-4"
      columnHeader={
         <ColumnHeader
         title="Done"
         column="done"
         onAddTask={openModal}
         />}  
         tasks={tasks.filter(task => task.column === "done")}
        />
    </main>
      </div>
      </DragDropProvider>
  </>

}
