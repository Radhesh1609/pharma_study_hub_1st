"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "./auth-context";
import { User, Shield, LogOut } from "lucide-react";

interface UserMenuProps {
  className?: string;
}

export function UserMenu({ className }: UserMenuProps) {
  const { user, logout, isAdmin } = useAuth();

  if (!user) return null;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
          <User className="h-4 w-4 text-primary-foreground" />
        </div>
        <div className="hidden sm:block">
          <p className="text-sm font-medium">{user.name || user.email}</p>
          <div className="flex items-center gap-1">
            {isAdmin ? (
              <>
                <Shield className="h-3 w-3 text-yellow-500" />
                <span className="text-xs text-yellow-600">Admin</span>
              </>
            ) : (
              <span className="text-xs text-muted-foreground">Student</span>
            )}
          </div>
        </div>
      </div>
      <Button variant="ghost" size="sm" onClick={logout}>
        <LogOut className="h-4 w-4" />
      </Button>
    </div>
  );
}