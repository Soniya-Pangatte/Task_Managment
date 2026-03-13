"use client";

import { cn } from "@/lib/utils";
import { Kanban, BarChart3, User, Shield } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

type View = "board" | "analytics" | "profile" | "admin";

interface MobileNavProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export function MobileNav({ currentView, onViewChange }: MobileNavProps) {
  const { user } = useAuth();
  
  const navItems = [
    { id: "board" as const, label: "Board", icon: Kanban },
    { id: "analytics" as const, label: "Analytics", icon: BarChart3 },
    { id: "profile" as const, label: "Profile", icon: User },
    ...(user?.isAdmin ? [{ id: "admin" as const, label: "Admin", icon: Shield }] : []),
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors",
              currentView === item.id
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
