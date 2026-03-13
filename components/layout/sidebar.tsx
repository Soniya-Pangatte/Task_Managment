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
    <aside className="hidden md:flex flex-col w-64 border-r bg-card p-4 gap-2">
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant={currentView === item.id ? "secondary" : "ghost"}
            className={cn(
              "w-full justify-start gap-3",
              currentView === item.id && "bg-primary/10 text-primary hover:bg-primary/15"
            )}
            onClick={() => onViewChange(item.id)}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Button>
        ))}
      </nav>

      <div className="flex-1" />
    </aside>
  );
}
