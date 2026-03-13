"use client";

import { useTasks } from "@/lib/task-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, ListTodo, TrendingUp } from "lucide-react";

export function StatsCards() {
  const { getStats } = useTasks();
  const stats = getStats();

  const cards = [
    {
      title: "Total Tasks",
      value: stats.total,
      icon: ListTodo,
      description: `${stats.byPriority.high} high priority`,
      color: "text-chart-1",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: Clock,
      description: `${stats.review} in review`,
      color: "text-chart-3",
    },
    {
      title: "Completed",
      value: stats.completed,
      icon: CheckCircle2,
      description: `${stats.completedThisWeek} this week`,
      color: "text-chart-2",
    },
    {
      title: "Completion Rate",
      value: `${stats.completionRate}%`,
      icon: TrendingUp,
      description: "Overall progress",
      color: "text-primary",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <card.icon className={`h-4 w-4 ${card.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{card.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
