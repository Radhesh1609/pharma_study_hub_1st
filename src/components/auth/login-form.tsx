"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "./auth-context";
import { Eye, EyeOff, User, Shield, GraduationCap } from "lucide-react";

interface LoginFormProps {
  onSuccess?: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    const success = await login(email, password);
    if (success) {
      onSuccess?.();
    } else {
      setError("Invalid email or password");
    }
  };

  const quickLogin = (userType: "admin" | "student") => {
    if (userType === "admin") {
      setEmail("admin@example.com");
      setPassword("admin123");
    } else {
      setEmail("student@example.com");
      setPassword("student123");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">P</span>
            </div>
          </div>
          <CardTitle className="text-2xl">Pharma Study Hub</CardTitle>
          <CardDescription>
            Sign in to access your learning platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <div>
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="mt-1 pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-0 h-full px-3"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6">
            <p className="text-sm text-muted-foreground text-center mb-3">
              Quick Login (Demo):
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin("admin")}
                className="flex items-center gap-2"
              >
                <Shield className="h-4 w-4" />
                Admin
                <Badge variant="secondary" className="text-xs">admin@example.com</Badge>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin("student")}
                className="flex items-center gap-2"
              >
                <GraduationCap className="h-4 w-4" />
                Student
                <Badge variant="secondary" className="text-xs">student@example.com</Badge>
              </Button>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t">
            <Tabs defaultValue="admin" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="admin">Admin Access</TabsTrigger>
                <TabsTrigger value="student">Student Access</TabsTrigger>
              </TabsList>
              <TabsContent value="admin" className="mt-4">
                <div className="space-y-2 text-sm">
                  <p><strong>Admin:</strong> Full access to all features</p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Upload and manage notes</li>
                    <li>Create and edit quizzes</li>
                    <li>Manage all content</li>
                    <li>View student progress</li>
                  </ul>
                </div>
              </TabsContent>
              <TabsContent value="student" className="mt-4">
                <div className="space-y-2 text-sm">
                  <p><strong>Student:</strong> Learning and study features</p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>View study materials</li>
                    <li>Take quizzes and see scores</li>
                    <li>Use flashcards</li>
                    <li>Plan study schedule</li>
                  </ul>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}