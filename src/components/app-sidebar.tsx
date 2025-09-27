"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Home, 
  BookOpen, 
  CreditCard, 
  HelpCircle, 
  Upload, 
  Calendar, 
  Search,
  Menu,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/components/auth/auth-context";
import { UserMenu } from "@/components/auth/user-menu";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Subjects", href: "/subjects", icon: BookOpen },
  { name: "Flashcards", href: "/flashcards", icon: CreditCard },
  { name: "Quizzes", href: "/quizzes", icon: HelpCircle },
  { name: "Upload Notes", href: "/upload", icon: Upload, adminOnly: true },
  { name: "Study Planner", href: "/planner", icon: Calendar },
  { name: "Search", href: "/search", icon: Search },
];

interface AppSidebarProps {
  isCollapsed?: boolean;
  onToggle?: () => void;
}

export function AppSidebar({ isCollapsed = false, onToggle }: AppSidebarProps) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { isAdmin } = useAuth();

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="bg-background/80 backdrop-blur-sm"
        >
          {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Desktop sidebar toggle button */}
      <div className="hidden lg:flex fixed top-4 left-4 z-40">
        <Button
          variant="outline"
          size="icon"
          onClick={onToggle}
          className="bg-background/80 backdrop-blur-sm"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-40 bg-background border-r transition-all duration-300 ease-in-out lg:translate-x-0",
        isMobileOpen ? "translate-x-0" : "-translate-x-full lg:-translate-x-0",
        isCollapsed ? "lg:w-16" : "lg:w-64"
      )}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className={cn(
            "flex h-16 items-center border-b px-6",
            isCollapsed && "lg:px-2 lg:justify-center"
          )}>
            <Link href="/" className={cn(
              "flex items-center space-x-2",
              isCollapsed && "lg:justify-center"
            )}>
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">P</span>
              </div>
              {!isCollapsed && (
                <span className="font-bold text-lg">Pharma Study Hub</span>
              )}
            </Link>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1 px-4 py-4">
            <nav className={cn(
              "space-y-2",
              isCollapsed && "lg:space-y-4 lg:px-2"
            )}>
              {navigation.map((item) => {
                // Check if user has access to this item
                if (item.adminOnly && !isAdmin) {
                  return null;
                }

                const isActive = pathname === item.href;
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                      isCollapsed && "lg:justify-center lg:px-2 lg:py-3"
                    )}
                    onClick={() => setIsMobileOpen(false)}
                    title={isCollapsed ? item.name : undefined}
                  >
                    <item.icon className={cn(
                      "h-4 w-4",
                      isCollapsed && "lg:h-5 lg:w-5"
                    )} />
                    {!isCollapsed && (
                      <>
                        <span>{item.name}</span>
                        {item.adminOnly && (
                          <span className="text-xs bg-yellow-500 text-yellow-900 px-1.5 py-0.5 rounded">
                            Admin
                          </span>
                        )}
                      </>
                    )}
                  </Link>
                );
              })}
            </nav>
          </ScrollArea>

          {/* User info */}
          {!isCollapsed && (
            <div className="border-t p-4">
              <UserMenu />
            </div>
          )}
        </div>
      </div>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}