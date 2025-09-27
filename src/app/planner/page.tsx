"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Calendar as CalendarIcon, 
  Plus, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Trash2,
  Edit3,
  Target,
  BookOpen,
  HelpCircle,
  CalendarDays
} from "lucide-react";
import { format } from "date-fns";

// Mock data for tasks
const tasksData = [
  {
    id: "1",
    title: "Study Chapter 5: Skeletal System",
    description: "Review all bones and their functions in the human skeletal system",
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // Tomorrow
    completed: false,
    priority: "high",
    category: "study"
  },
  {
    id: "2",
    title: "Complete HPLC Quiz",
    description: "Take the pharmaceutical analysis quiz on HPLC principles",
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // In 3 days
    completed: false,
    priority: "medium",
    category: "quiz"
  },
  {
    id: "3",
    title: "Review Organic Chemistry Flashcards",
    description: "Practice functional groups and reaction mechanisms",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // In 5 days
    completed: true,
    priority: "low",
    category: "review"
  },
  {
    id: "4",
    title: "Prepare for Midterm Exam",
    description: "Comprehensive review of all subjects covered so far",
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // In 1 week
    completed: false,
    priority: "high",
    category: "exam"
  }
];

const categories = [
  { value: "study", label: "Study", icon: BookOpen, color: "bg-blue-100 text-blue-800" },
  { value: "quiz", label: "Quiz", icon: HelpCircle, color: "bg-purple-100 text-purple-800" },
  { value: "review", label: "Review", icon: Target, color: "bg-green-100 text-green-800" },
  { value: "exam", label: "Exam", icon: CalendarDays, color: "bg-red-100 text-red-800" }
];

const priorities = [
  { value: "low", label: "Low", color: "bg-gray-100 text-gray-800" },
  { value: "medium", label: "Medium", color: "bg-yellow-100 text-yellow-800" },
  { value: "high", label: "High", color: "bg-red-100 text-red-800" }
];

export default function PlannerPage() {
  const [tasks, setTasks] = useState(tasksData);
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    dueDate: new Date(),
    priority: "medium",
    category: "study"
  });
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");

  const addTask = () => {
    if (!newTask.title.trim()) return;

    const task = {
      id: Date.now().toString(),
      ...newTask,
      completed: false
    };

    setTasks([task, ...tasks]);
    setNewTask({
      title: "",
      description: "",
      dueDate: new Date(),
      priority: "medium",
      category: "study"
    });
    setIsAddingTask(false);
  };

  const updateTask = (taskId: string, updates: any) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  };

  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const toggleTaskCompletion = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const getTaskStatus = (dueDate: Date) => {
    const now = new Date();
    const diffTime = dueDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { status: "overdue", color: "text-red-600", label: "Overdue" };
    if (diffDays === 0) return { status: "today", color: "text-orange-600", label: "Today" };
    if (diffDays === 1) return { status: "tomorrow", color: "text-yellow-600", label: "Tomorrow" };
    return { status: "upcoming", color: "text-green-600", label: `${diffDays} days` };
  };

  const getTasksForDate = (date: Date) => {
    return tasks.filter(task => {
      const taskDate = new Date(task.dueDate);
      return taskDate.toDateString() === date.toDateString();
    });
  };

  const incompleteTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);
  const overdueTasks = tasks.filter(task => !task.completed && task.dueDate < new Date());

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Study Planner</h1>
          <p className="text-muted-foreground">
            Plan and track your study schedule with deadlines
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            onClick={() => setViewMode("list")}
          >
            List View
          </Button>
          <Button
            variant={viewMode === "calendar" ? "default" : "outline"}
            onClick={() => setViewMode("calendar")}
          >
            Calendar View
          </Button>
          <Dialog open={isAddingTask} onOpenChange={setIsAddingTask}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Task</DialogTitle>
                <DialogDescription>
                  Create a new study task or deadline
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Title *</label>
                  <Input
                    placeholder="Enter task title..."
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    placeholder="Enter task description..."
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Priority</label>
                    <select
                      value={newTask.priority}
                      onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                      className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm"
                    >
                      {priorities.map(priority => (
                        <option key={priority.value} value={priority.value}>
                          {priority.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Category</label>
                    <select
                      value={newTask.category}
                      onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
                      className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm"
                    >
                      {categories.map(category => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Due Date</label>
                  <Calendar
                    mode="single"
                    selected={newTask.dueDate}
                    onSelect={(date) => date && setNewTask({ ...newTask, dueDate: date })}
                    className="mt-1 rounded-md border"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddingTask(false)}>
                    Cancel
                  </Button>
                  <Button onClick={addTask}>Add Task</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Tasks</p>
                <p className="text-2xl font-bold">{tasks.length}</p>
              </div>
              <Target className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-green-600">{completedTasks.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{incompleteTasks.length}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Overdue</p>
                <p className="text-2xl font-bold text-red-600">{overdueTasks.length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content */}
      {viewMode === "list" ? (
        <div className="space-y-6">
          {/* Overdue Tasks */}
          {overdueTasks.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Overdue Tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {overdueTasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggle={toggleTaskCompletion}
                      onEdit={setEditingTask}
                      onDelete={deleteTask}
                      categories={categories}
                      priorities={priorities}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Upcoming Tasks */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Tasks</CardTitle>
              <CardDescription>
                Tasks that need to be completed soon
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {incompleteTasks
                  .filter(task => task.dueDate >= new Date())
                  .map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggle={toggleTaskCompletion}
                      onEdit={setEditingTask}
                      onDelete={deleteTask}
                      categories={categories}
                      priorities={priorities}
                    />
                  ))}
                {incompleteTasks.filter(task => task.dueDate >= new Date()).length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle className="h-12 w-12 mx-auto mb-2" />
                    <p>No upcoming tasks. Great job staying on top of your studies!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Completed Tasks */}
          {completedTasks.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Completed Tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {completedTasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggle={toggleTaskCompletion}
                      onEdit={setEditingTask}
                      onDelete={deleteTask}
                      categories={categories}
                      priorities={priorities}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Calendar */}
          <Card>
            <CardHeader>
              <CardTitle>Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>

          {/* Tasks for Selected Date */}
          <Card>
            <CardHeader>
              <CardTitle>
                Tasks for {selectedDate ? format(selectedDate, "MMMM d, yyyy") : "Today"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {selectedDate && getTasksForDate(selectedDate).map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={toggleTaskCompletion}
                    onEdit={setEditingTask}
                    onDelete={deleteTask}
                    categories={categories}
                    priorities={priorities}
                  />
                ))}
                {selectedDate && getTasksForDate(selectedDate).length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <CalendarIcon className="h-12 w-12 mx-auto mb-2" />
                    <p>No tasks scheduled for this date</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// Task Item Component
function TaskItem({ task, onToggle, onEdit, onDelete, categories, priorities }: any) {
  const category = categories.find((c: any) => c.value === task.category);
  const priority = priorities.find((p: any) => p.value === task.priority);
  const statusInfo = task.dueDate ? getTaskStatus(task.dueDate) : null;

  function getTaskStatus(dueDate: Date) {
    const now = new Date();
    const diffTime = dueDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { status: "overdue", color: "text-red-600", label: "Overdue" };
    if (diffDays === 0) return { status: "today", color: "text-orange-600", label: "Today" };
    if (diffDays === 1) return { status: "tomorrow", color: "text-yellow-600", label: "Tomorrow" };
    return { status: "upcoming", color: "text-green-600", label: `${diffDays} days` };
  }

  return (
    <div className={`flex items-center justify-between p-4 border rounded-lg ${task.completed ? 'bg-muted/50' : 'hover:bg-muted/50'} transition-colors`}>
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="h-4 w-4"
        />
        <div className="flex-1">
          <p className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
            {task.title}
          </p>
          {task.description && (
            <p className={`text-sm ${task.completed ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-2 mt-1">
            {category && (
              <Badge variant="outline" className={`text-xs ${category.color}`}>
                <category.icon className="h-3 w-3 mr-1" />
                {category.label}
              </Badge>
            )}
            {priority && (
              <Badge variant="outline" className={`text-xs ${priority.color}`}>
                {priority.label}
              </Badge>
            )}
            {statusInfo && (
              <Badge variant="outline" className={`text-xs ${statusInfo.color}`}>
                {statusInfo.label}
              </Badge>
            )}
            {task.dueDate && (
              <span className="text-xs text-muted-foreground">
                {format(task.dueDate, "MMM d, yyyy")}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => onEdit(task)}>
          <Edit3 className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onDelete(task.id)}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}