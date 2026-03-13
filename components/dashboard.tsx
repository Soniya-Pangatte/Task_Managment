"use client";

import { useState } from "react";
import { Header } from "./layout/header";
import { Sidebar } from "./layout/sidebar";
import { MobileNav } from "./layout/mobile-nav";
import { KanbanBoard } from "./board/kanban-board";
import { StatsCards } from "./analytics/stats-cards";
import { TaskCharts } from "./analytics/task-charts";
import { ProfilePage } from "./profile/profile-page";
import { AdminDashboard } from "./admin/admin-dashboard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { TaskDialog } from "./board/task-dialog";
import { useTasks, Task } from "@/lib/task-context";

type View = "board" | "analytics" | "profile" | "admin";

export function Dashboard() {
  const [currentView, setCurrentView] = useState<View>("board");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const { addTask } = useTasks();

  const handleCreateTask = (taskData: Omit<Task, "id" | "createdAt" | "userId">) => {
    addTask(taskData);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="flex">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        
        <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6 overflow-x-hidden">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {currentView === "board" 
                  ? "Task Board" 
                  : currentView === "analytics" 
                  ? "Analytics" 
                  : currentView === "admin"
                  ? "Admin Panel"
                  : "Profile"}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                {currentView === "board"
                  ? "Manage and organize your tasks"
                  : currentView === "analytics"
                  ? "Track your productivity and progress"
                  : currentView === "admin"
                  ? "Monitor all users and their progress"
                  : "Manage your account settings"}
              </p>
            </div>
            
            {currentView === "board" && (
              <Button onClick={() => setCreateDialogOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Add Task</span>
              </Button>
            )}
          </div>

          {currentView === "board" ? (
            <KanbanBoard />
          ) : currentView === "analytics" ? (
            <div className="space-y-6">
              <StatsCards />
              <TaskCharts />
            </div>
          ) : currentView === "admin" ? (
            <AdminDashboard />
          ) : (
            <ProfilePage />
          )}
        </main>
      </div>

      <MobileNav currentView={currentView} onViewChange={setCurrentView} />

      <TaskDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onSave={handleCreateTask}
      />
    </div>
  );
}
