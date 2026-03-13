"use client";

import { useState } from "react";
import { Task, TaskStatus, useTasks } from "@/lib/task-context";
import { KanbanColumn } from "./kanban-column";
import { TaskDialog } from "./task-dialog";

const columns: { title: string; status: TaskStatus }[] = [
  { title: "To Do", status: "todo" },
  { title: "In Progress", status: "in-progress" },
  { title: "In Review", status: "review" },
  { title: "Done", status: "done" },
];

export function KanbanBoard() {
  const { getTasksByStatus, addTask, updateTask, deleteTask, moveTask } = useTasks();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>("todo");
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [dropTarget, setDropTarget] = useState<TaskStatus | null>(null);

  const handleAddTask = (status: TaskStatus) => {
    setEditingTask(null);
    setDefaultStatus(status);
    setDialogOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setDefaultStatus(task.status);
    setDialogOpen(true);
  };

  const handleSaveTask = (taskData: Omit<Task, "id" | "createdAt" | "userId">) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
    setEditingTask(null);
  };

  const handleDragStart = (e: React.DragEvent, task: Task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDragEnter = (status: TaskStatus) => {
    setDropTarget(status);
  };

  const handleDrop = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    if (draggedTask && draggedTask.status !== status) {
      moveTask(draggedTask.id, status);
    }
    setDraggedTask(null);
    setDropTarget(null);
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
    setDropTarget(null);
  };

  return (
    <div 
      className="flex gap-4 overflow-x-auto pb-4 px-1"
      onDragEnd={handleDragEnd}
    >
      {columns.map((column) => (
        <div
          key={column.status}
          onDragEnter={() => handleDragEnter(column.status)}
        >
          <KanbanColumn
            title={column.title}
            status={column.status}
            tasks={getTasksByStatus(column.status)}
            onAddTask={handleAddTask}
            onEditTask={handleEditTask}
            onDeleteTask={deleteTask}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            isDropTarget={dropTarget === column.status}
          />
        </div>
      ))}
      
      <TaskDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        task={editingTask}
        defaultStatus={defaultStatus}
        onSave={handleSaveTask}
      />
    </div>
  );
}
