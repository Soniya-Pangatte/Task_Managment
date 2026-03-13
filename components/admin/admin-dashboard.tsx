"use client";

import { useAuth, User } from "@/lib/auth-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  Shield,
  Calendar
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

interface UserWithTasks extends User {
  taskStats: {
    total: number;
    completed: number;
    inProgress: number;
    todo: number;
    review: number;
    completionRate: number;
  };
}

export function AdminDashboard() {
  const { user, getAllUsers } = useAuth();
  
  if (!user?.isAdmin) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center justify-center p-8 text-center">
            <Shield className="h-12 w-12 text-destructive mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Access Denied</h2>
            <p className="text-muted-foreground">
              You don&apos;t have permission to access the admin dashboard.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const allUsers = getAllUsers();
  
  // Get task stats for each user
  const usersWithTasks: UserWithTasks[] = allUsers.map((u) => {
    const tasks = JSON.parse(localStorage.getItem(`taskflow_tasks_${u.id}`) || "[]");
    const completed = tasks.filter((t: { status: string }) => t.status === "done").length;
    const inProgress = tasks.filter((t: { status: string }) => t.status === "in-progress").length;
    const todo = tasks.filter((t: { status: string }) => t.status === "todo").length;
    const review = tasks.filter((t: { status: string }) => t.status === "review").length;
    
    return {
      ...u,
      taskStats: {
        total: tasks.length,
        completed,
        inProgress,
        todo,
        review,
        completionRate: tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0,
      },
    };
  });

  // Calculate overall stats
  const totalUsers = usersWithTasks.length;
  const totalTasks = usersWithTasks.reduce((acc, u) => acc + u.taskStats.total, 0);
  const totalCompleted = usersWithTasks.reduce((acc, u) => acc + u.taskStats.completed, 0);
  const avgCompletionRate = totalUsers > 0 
    ? Math.round(usersWithTasks.reduce((acc, u) => acc + u.taskStats.completionRate, 0) / totalUsers)
    : 0;

  // Chart data
  const userActivityData = usersWithTasks.map((u) => ({
    name: u.name.split(" ")[0],
    tasks: u.taskStats.total,
    completed: u.taskStats.completed,
  }));

  const statusDistribution = [
    { name: "Completed", value: totalCompleted, color: "var(--chart-2)" },
    { name: "In Progress", value: usersWithTasks.reduce((acc, u) => acc + u.taskStats.inProgress, 0), color: "var(--chart-1)" },
    { name: "Review", value: usersWithTasks.reduce((acc, u) => acc + u.taskStats.review, 0), color: "var(--chart-3)" },
    { name: "To Do", value: usersWithTasks.reduce((acc, u) => acc + u.taskStats.todo, 0), color: "var(--chart-4)" },
  ];

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: Users,
      description: "Registered accounts",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: Clock,
      description: "Across all users",
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      title: "Completed Tasks",
      value: totalCompleted,
      icon: CheckCircle2,
      description: "Tasks finished",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Avg. Completion",
      value: `${avgCompletionRate}%`,
      icon: TrendingUp,
      description: "Average rate",
      color: "text-chart-5",
      bgColor: "bg-chart-5/10",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Admin Badge */}
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
          <Shield className="h-3 w-3 mr-1" />
          Admin Dashboard
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* User Activity Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">User Activity</CardTitle>
            <CardDescription>Tasks created vs completed per user</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              {userActivityData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={userActivityData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="name" className="text-xs fill-muted-foreground" />
                    <YAxis className="text-xs fill-muted-foreground" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="tasks" name="Total Tasks" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="completed" name="Completed" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  No user data available
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Task Status Distribution</CardTitle>
            <CardDescription>Overall task status across all users</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              {totalTasks > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {statusDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  No task data available
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">All Users</CardTitle>
          <CardDescription>Complete list of registered users and their progress</CardDescription>
        </CardHeader>
        <CardContent>
          {usersWithTasks.length > 0 ? (
            <div className="space-y-4">
              {usersWithTasks.map((u) => (
                <div
                  key={u.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={u.avatar} alt={u.name} />
                      <AvatarFallback>
                        {u.name.split(" ").map((n) => n[0]).join("").toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-foreground">{u.name}</p>
                        {u.isAdmin && (
                          <Badge variant="secondary" className="text-xs">
                            <Shield className="h-3 w-3 mr-1" />
                            Admin
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{u.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm">
                    <div className="hidden sm:flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(u.createdAt).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="font-semibold text-foreground">{u.taskStats.total}</p>
                        <p className="text-xs text-muted-foreground">Tasks</p>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-accent">{u.taskStats.completed}</p>
                        <p className="text-xs text-muted-foreground">Done</p>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-primary">{u.taskStats.completionRate}%</p>
                        <p className="text-xs text-muted-foreground">Rate</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Users className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No users registered yet</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
