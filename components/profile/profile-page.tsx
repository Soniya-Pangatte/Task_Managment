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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
        <p className="text-muted-foreground">Manage your account, stats, and quick actions</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
            </div>
            <CardTitle className="text-xl">{user.name}</CardTitle>
            <CardDescription className="text-sm">{user.email}</CardDescription>
          </CardHeader>
          <Separator />
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Member since {new Date(user.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                <span>{completedTasks} completed tasks</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{inProgressTasks} tasks in progress</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                <span>{streakDays} day productivity streak</span>
              </div>
            </div>

            <div className="mt-4">
              {isEditing ? (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-left block">
                      Name
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-left block">
                      Email
                    </Label>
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
                <div className="flex justify-center">
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                    <Edit2 className="h-4 w-4 mr-1" />
                    Edit Profile
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance Summary</CardTitle>
            <CardDescription>Quick stats for your current workflow.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/60 rounded-lg">
                <p className="text-xs text-muted-foreground uppercase">Total tasks</p>
                <p className="text-3xl font-bold">{totalTasks}</p>
              </div>
              <div className="p-4 bg-muted/60 rounded-lg">
                <p className="text-xs text-muted-foreground uppercase">Completed</p>
                <p className="text-3xl font-bold">{completedTasks}</p>
              </div>
              <div className="p-4 bg-muted/60 rounded-lg">
                <p className="text-xs text-muted-foreground uppercase">In Progress</p>
                <p className="text-3xl font-bold">{inProgressTasks}</p>
              </div>
              <div className="p-4 bg-muted/60 rounded-lg">
                <p className="text-xs text-muted-foreground uppercase">Completion Rate</p>
                <p className="text-3xl font-bold">{completionRate}%</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
              <h3 className="text-sm font-semibold text-foreground">Key insights</h3>
              <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                <li>Set a goal to maintain or increase your streak beyond {streakDays} days.</li>
                <li>Focus on wrapping up in-progress tasks and moving them to done.</li>
                <li>Track due dates in the board view to avoid delays.</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
