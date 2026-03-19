"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Kanban, BarChart3, User, Shield } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

type View = "board" | "analytics" | "profile" | "admin";

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const { user } = useAuth();
  
  const navItems = [
    { id: "board" as const, label: "Board", icon: Kanban },
    { id: "analytics" as const, label: "Analytics", icon: BarChart3 },
    { id: "profile" as const, label: "Profile", icon: User },
    ...(user?.isAdmin ? [{ id: "admin" as const, label: "Admin", icon: Shield }] : []),
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-sidebar-border/50 bg-sidebar p-4 gap-2">
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant={currentView === item.id ? "default" : "ghost"}
            className={cn(
              "w-full justify-start gap-3 rounded-xl transition-all",
              currentView === item.id 
                ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm font-bold hover:bg-sidebar-primary/90" 
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground font-medium"
            )}
            onClick={() => onViewChange(item.id)}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-[15px]">{item.label}</span>
          </Button>
        ))}
      </nav>

      <div className="flex-1" />
    </aside>
  );
}
