"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useAuth } from "./auth-context";

export type TaskPriority = "low" | "medium" | "high";
export type TaskStatus = "todo" | "in-progress" | "review" | "done";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  createdAt: string;
  completedAt?: string;
  userId: string;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "createdAt" | "userId">) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, newStatus: TaskStatus) => void;
  getTasksByStatus: (status: TaskStatus) => Task[];
  getStats: () => TaskStats;
}

export interface TaskStats {
  total: number;
  completed: number;
  inProgress: number;
  todo: number;
  review: number;
  completionRate: number;
  byPriority: { low: number; medium: number; high: number };
  completedThisWeek: number;
  completedByDay: { day: string; count: number }[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    if (user) {
      const storedTasks = localStorage.getItem(`taskflow_tasks_${user.id}`);
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      } else {
        // Initialize with sample tasks for new users
        const sampleTasks: Task[] = [
          {
            id: crypto.randomUUID(),
            title: "Design System Setup",
            description: "Create a comprehensive design system with color tokens and components",
            status: "done",
            priority: "high",
            createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
            completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            userId: user.id,
          },
          {
            id: crypto.randomUUID(),
            title: "User Authentication",
            description: "Implement secure login and registration flow",
            status: "done",
            priority: "high",
            createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            completedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
            userId: user.id,
          },
          {
            id: crypto.randomUUID(),
            title: "API Integration",
            description: "Connect frontend with backend REST APIs",
            status: "in-progress",
            priority: "high",
            createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
            userId: user.id,
          },
          {
            id: crypto.randomUUID(),
            title: "Unit Testing",
            description: "Write comprehensive unit tests for all components",
            status: "review",
            priority: "medium",
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            userId: user.id,
          },
          {
            id: crypto.randomUUID(),
            title: "Performance Optimization",
            description: "Optimize bundle size and improve loading times",
            status: "todo",
            priority: "medium",
            dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
            createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
            userId: user.id,
          },
          {
            id: crypto.randomUUID(),
            title: "Documentation",
            description: "Create user documentation and API docs",
            status: "todo",
            priority: "low",
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
            createdAt: new Date().toISOString(),
            userId: user.id,
          },
        ];
        setTasks(sampleTasks);
        localStorage.setItem(`taskflow_tasks_${user.id}`, JSON.stringify(sampleTasks));
      }
    } else {
      setTasks([]);
    }
  }, [user]);

  const saveTasks = (newTasks: Task[]) => {
    if (user) {
      localStorage.setItem(`taskflow_tasks_${user.id}`, JSON.stringify(newTasks));
    }
  };

  const addTask = (taskData: Omit<Task, "id" | "createdAt" | "userId">) => {
    if (!user) return;
    
    const newTask: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      userId: user.id,
    };
    
    const newTasks = [...tasks, newTask];
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    const newTasks = tasks.map((task) =>
      task.id === id ? { ...task, ...updates } : task
    );
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  const deleteTask = (id: string) => {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  const moveTask = (taskId: string, newStatus: TaskStatus) => {
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          status: newStatus,
          completedAt: newStatus === "done" ? new Date().toISOString() : undefined,
        };
      }
      return task;
    });
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter((task) => task.status === status);
  };

  const getStats = (): TaskStats => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const completed = tasks.filter((t) => t.status === "done").length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;
    const todo = tasks.filter((t) => t.status === "todo").length;
    const review = tasks.filter((t) => t.status === "review").length;
    
    const completedThisWeek = tasks.filter(
      (t) => t.completedAt && new Date(t.completedAt) >= weekAgo
    ).length;

    const completedByDay: { day: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dayStart = new Date(date.setHours(0, 0, 0, 0));
      const dayEnd = new Date(date.setHours(23, 59, 59, 999));
      
      const count = tasks.filter(
        (t) =>
          t.completedAt &&
          new Date(t.completedAt) >= dayStart &&
          new Date(t.completedAt) <= dayEnd
      ).length;
      
      completedByDay.push({
        day: dayStart.toLocaleDateString("en-US", { weekday: "short" }),
        count,
      });
    }

    return {
      total: tasks.length,
      completed,
      inProgress,
      todo,
      review,
      completionRate: tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0,
      byPriority: {
        low: tasks.filter((t) => t.priority === "low").length,
        medium: tasks.filter((t) => t.priority === "medium").length,
        high: tasks.filter((t) => t.priority === "high").length,
      },
      completedThisWeek,
      completedByDay,
    };
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        getTasksByStatus,
        getStats,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
}
