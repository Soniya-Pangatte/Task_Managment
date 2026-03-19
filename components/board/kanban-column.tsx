"use client";

import { Task, TaskStatus } from "@/lib/task-context";
import { TaskCard } from "./task-card";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface KanbanColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onAddTask: (status: TaskStatus) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onDragStart: (e: React.DragEvent, task: Task) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, status: TaskStatus) => void;
  onDragEnter: (status: TaskStatus) => void;
  isDropTarget: boolean;
}

const statusColors: Record<TaskStatus, string> = {
  todo: "bg-primary/15 text-primary",
  "in-progress": "bg-accent/15 text-accent",
  review: "bg-chart-3/20 text-chart-3",
  done: "bg-chart-2/20 text-chart-2",
};

export function KanbanColumn({
  title,
  status,
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onDragStart,
  onDragOver,
  onDrop,
  isDropTarget,
  onDragEnter,
}: KanbanColumnProps) {
  return (
    <div
      className={cn(
        "flex flex-col bg-card rounded-[2rem] p-5 flex-1 transition-all duration-200 border-0 shadow-sm",
        isDropTarget && "ring-2 ring-primary ring-offset-2 ring-offset-background bg-card/80"
      )}
      onDragOver={onDragOver}
      onDragEnter={() => onDragEnter(status)}
      onDrop={(e) => onDrop(e, status)}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-foreground text-[17px]">{title}</h3>
          <Badge variant="secondary" className={cn("text-xs rounded-full border-0 font-bold px-2 py-0.5", statusColors[status])}>
            {tasks.length}
          </Badge>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 rounded-full"
          onClick={() => onAddTask(status)}
        >
          <Plus className="h-4 w-4" />
          <span className="sr-only">Add task to {title}</span>
        </Button>
      </div>
      
      <div className="flex flex-col gap-3 flex-1 min-h-[250px]">
        {tasks.map((task) => (
          <div
            key={task.id}
            draggable
            onDragStart={(e) => onDragStart(e, task)}
          >
            <TaskCard
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          </div>
        ))}
        
        {tasks.length === 0 && (
          <div className="flex-1 flex items-center justify-center text-primary/60 font-medium text-sm border-2 border-dashed border-primary/20 rounded-2xl transition-all">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  );
}
