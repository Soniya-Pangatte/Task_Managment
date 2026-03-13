"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useTasks } from "@/lib/task-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  User, 
  Mail, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Target,
  TrendingUp,
  Award,
  Edit2,
  Save,
  X
} from "lucide-react";

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { tasks } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  if (!user) return null;

  const completedTasks = tasks.filter(t => t.status === "done").length;
  const inProgressTasks = tasks.filter(t => t.status === "in-progress").length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const highPriorityCompleted = tasks.filter(t => t.status === "done" && t.priority === "high").length;
  const streakDays = Math.min(completedTasks, 7);

  const handleSave = () => {
    updateProfile({ name, email });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setName(user.name);
    setEmail(user.email);
    setIsEditing(false);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const achievements = [
    { 
      name: "First Task", 
      description: "Complete your first task", 
      earned: completedTasks >= 1,
      icon: CheckCircle2
    },
    { 
      name: "Productive Week", 
      description: "Complete 5 tasks", 
      earned: completedTasks >= 5,
      icon: TrendingUp
    },
    { 
      name: "Task Master", 
      description: "Complete 10 tasks", 
      earned: completedTasks >= 10,
      icon: Award
    },
    { 
      name: "Priority Pro", 
      description: "Complete 3 high priority tasks", 
      earned: highPriorityCompleted >= 3,
      icon: Target
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        <p className="text-muted-foreground">Manage your account and view your progress</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Profile Card */}
        <Card className="md:col-span-1">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
            </div>
            {isEditing ? (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-left block">Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-left block">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                  />
                </div>
                <div className="flex gap-2 justify-center pt-2">
                  <Button size="sm" onClick={handleSave}>
                    <Save className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleCancel}>
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <CardTitle className="text-xl">{user.name}</CardTitle>
                <CardDescription className="flex items-center justify-center gap-1">
                  <Mail className="h-4 w-4" />
                  {user.email}
                </CardDescription>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-3"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit2 className="h-4 w-4 mr-1" />
                  Edit Profile
                </Button>
              </>
            )}
          </CardHeader>
          <Separator />
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Member since {new Date(user.createdAt).toLocaleDateString()}</span>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="md:col-span-2 space-y-4">
          <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center">
                  <CheckCircle2 className="h-8 w-8 text-accent mb-2" />
                  <span className="text-2xl font-bold">{completedTasks}</span>
                  <span className="text-xs text-muted-foreground">Completed</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center">
                  <Clock className="h-8 w-8 text-primary mb-2" />
                  <span className="text-2xl font-bold">{inProgressTasks}</span>
                  <span className="text-xs text-muted-foreground">In Progress</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center">
                  <Target className="h-8 w-8 text-chart-3 mb-2" />
                  <span className="text-2xl font-bold">{completionRate}%</span>
                  <span className="text-xs text-muted-foreground">Completion</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center">
                  <TrendingUp className="h-8 w-8 text-chart-5 mb-2" />
                  <span className="text-2xl font-bold">{streakDays}</span>
                  <span className="text-xs text-muted-foreground">Day Streak</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Achievements
              </CardTitle>
              <CardDescription>Track your productivity milestones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.name}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                      achievement.earned 
                        ? "bg-primary/10 border-primary/20" 
                        : "bg-muted/50 border-border opacity-60"
                    }`}
                  >
                    <div className={`p-2 rounded-full ${
                      achievement.earned ? "bg-primary/20" : "bg-muted"
                    }`}>
                      <achievement.icon className={`h-5 w-5 ${
                        achievement.earned ? "text-primary" : "text-muted-foreground"
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm truncate">
                          {achievement.name}
                        </span>
                        {achievement.earned && (
                          <Badge variant="secondary" className="text-xs">
                            Earned
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
