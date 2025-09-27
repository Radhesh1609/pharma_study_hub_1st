"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  CreditCard, 
  HelpCircle, 
  Calendar, 
  Search,
  TrendingUp,
  Clock,
  Star,
  Pill,
  Loader2,
  RefreshCw
} from "lucide-react";
import Link from "next/link";
import { AuthGuard } from "@/components/auth/auth-guard";
import { apiService } from "@/lib/api/api-service";

const quickLinks = [
  {
    title: "Study Materials",
    description: "Access notes and resources for all subjects",
    icon: BookOpen,
    href: "/subjects",
    color: "bg-blue-500",
  },
  {
    title: "Flashcards",
    description: "Test your knowledge with interactive cards",
    icon: CreditCard,
    href: "/flashcards",
    color: "bg-green-500",
  },
  {
    title: "Practice Quizzes",
    description: "Take quizzes to test your understanding",
    icon: HelpCircle,
    href: "/quizzes",
    color: "bg-purple-500",
  },
  {
    title: "Study Planner",
    description: "Plan and track your study schedule",
    icon: Calendar,
    href: "/planner",
    color: "bg-orange-500",
  },
];

export default function Home() {
  const [drugOfTheDay, setDrugOfTheDay] = useState<{
    name: string;
    description: string;
    category: string;
  } | null>(null);
  const [isLoadingDrug, setIsLoadingDrug] = useState(false);

  const fetchDrugOfTheDay = async () => {
    setIsLoadingDrug(true);
    try {
      const drugInfo = await apiService.getDrugOfTheDay();
      if (drugInfo) {
        setDrugOfTheDay({
          name: drugInfo.name,
          description: drugInfo.description,
          category: drugInfo.category
        });
      }
    } catch (error) {
      console.error('Failed to fetch drug of the day:', error);
      // Fallback to mock data
      setDrugOfTheDay({
        name: "Metformin",
        description: "Biguanide class medication used as first-line treatment for type 2 diabetes mellitus. Works by decreasing glucose production by the liver and increasing insulin sensitivity.",
        category: "Antidiabetic"
      });
    } finally {
      setIsLoadingDrug(false);
    }
  };

  useEffect(() => {
    fetchDrugOfTheDay();
  }, []);

  return (
    <AuthGuard>
      <div className="p-6 space-y-8">
        {/* Welcome Section */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">
            Welcome to <span className="text-primary">Pharma Study Hub</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your comprehensive learning platform for 1st-year pharmacy studies. Access study materials, 
            practice with flashcards, take quizzes, and plan your study schedule all in one place.
          </p>
        </div>

        {/* Quick Links */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Quick Links
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickLinks.map((link) => (
              <Card key={link.title} className="group hover:shadow-lg transition-shadow cursor-pointer">
                <Link href={link.href}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-lg ${link.color} flex items-center justify-center`}>
                        <link.icon className="h-5 w-5 text-white" />
                      </div>
                      <Badge variant="secondary" className="ml-2">
                        <Star className="h-3 w-3 mr-1" />
                        Popular
                      </Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {link.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">
                      {link.description}
                    </CardDescription>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </section>

        {/* Drug of the Day */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <Pill className="h-5 w-5" />
              Drug of the Day
            </h2>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Updated daily
              </Badge>
              <Button variant="outline" size="sm" onClick={fetchDrugOfTheDay} disabled={isLoadingDrug}>
                {isLoadingDrug ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
          
          {isLoadingDrug ? (
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              </CardContent>
            </Card>
          ) : drugOfTheDay ? (
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">{drugOfTheDay.name}</CardTitle>
                  <Badge>{drugOfTheDay.category}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {drugOfTheDay.description}
                </p>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm">
                    Learn More
                  </Button>
                  <Button variant="outline" size="sm">
                    View Interactions
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <Pill className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Unable to load drug information. Please try again later.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Recent Activity */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">Recent Activity</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Quiz Scores</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Human Anatomy Basics</span>
                    <Badge variant="secondary">85%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Pharmaceutical Analysis</span>
                    <Badge variant="secondary">92%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Organic Chemistry</span>
                    <Badge variant="outline">78%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Tasks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Study Chapter 5</span>
                    <Badge variant="destructive" className="text-xs">Tomorrow</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Flashcard Review</span>
                    <Badge variant="outline" className="text-xs">In 3 days</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Practice Quiz</span>
                    <Badge variant="secondary" className="text-xs">Next week</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </AuthGuard>
  );
}