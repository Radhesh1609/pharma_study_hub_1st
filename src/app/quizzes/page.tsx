"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  HelpCircle, 
  Play, 
  Clock, 
  CheckCircle, 
  XCircle,
  Trophy,
  RotateCcw,
  BookOpen,
  Target,
  BarChart3
} from "lucide-react";

// Mock data for quizzes
const quizzesData = [
  {
    id: "1",
    title: "Human Anatomy Basics",
    description: "Test your knowledge of basic human anatomy concepts",
    subject: "Human Anatomy",
    difficulty: "easy",
    timeLimit: 15, // minutes
    questions: [
      {
        id: "1",
        question: "What is the primary function of the skeletal system?",
        options: [
          "To produce blood cells only",
          "To provide structural support and protect organs",
          "To store energy only",
          "To regulate body temperature"
        ],
        correctAnswer: 1
      },
      {
        id: "2",
        question: "How many bones are in the adult human body?",
        options: [
          "186",
          "206",
          "226",
          "246"
        ],
        correctAnswer: 1
      },
      {
        id: "3",
        question: "Which type of muscle is found in the heart?",
        options: [
          "Skeletal muscle",
          "Smooth muscle",
          "Cardiac muscle",
          "Voluntary muscle"
        ],
        correctAnswer: 2
      }
    ]
  },
  {
    id: "2",
    title: "Pharmaceutical Analysis",
    description: "Advanced concepts in pharmaceutical analysis",
    subject: "Pharmaceutical Analysis",
    difficulty: "medium",
    timeLimit: 20,
    questions: [
      {
        id: "4",
        question: "What does HPLC stand for?",
        options: [
          "High Performance Liquid Chromatography",
          "High Pressure Liquid Chromatography",
          "High Purity Liquid Chromatography",
          "High Precision Liquid Chromatography"
        ],
        correctAnswer: 0
      },
      {
        id: "5",
        question: "What is the purpose of a mobile phase in chromatography?",
        options: [
          "To absorb compounds",
          "To carry the sample through the stationary phase",
          "To detect compounds",
          "To filter impurities"
        ],
        correctAnswer: 1
      }
    ]
  }
];

const subjects = ["All Subjects", "Human Anatomy", "Pharmaceutical Analysis", "Pharmaceutics", "Organic Chemistry"];
const difficulties = ["All", "easy", "medium", "hard"];

export default function QuizzesPage() {
  const [selectedQuiz, setSelectedQuiz] = useState<any>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedSubject, setSelectedSubject] = useState("All Subjects");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [showResults, setShowResults] = useState(false);

  // Filter quizzes based on selections
  const filteredQuizzes = quizzesData.filter(quiz => {
    const matchesSubject = selectedSubject === "All Subjects" || quiz.subject === selectedSubject;
    const matchesDifficulty = selectedDifficulty === "All" || quiz.difficulty === selectedDifficulty;
    return matchesSubject && matchesDifficulty;
  });

  // Timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (quizStarted && !quizCompleted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleQuizComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [quizStarted, quizCompleted, timeLeft]);

  const startQuiz = (quiz: any) => {
    setSelectedQuiz(quiz);
    setQuizStarted(true);
    setQuizCompleted(false);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setTimeLeft(quiz.timeLimit * 60);
    setShowResults(false);
  };

  const handleAnswerSelect = (questionId: string, answerIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < selectedQuiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleQuizComplete();
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleQuizComplete = () => {
    setQuizCompleted(true);
    setShowResults(true);
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setTimeLeft(selectedQuiz.timeLimit * 60);
    setQuizCompleted(false);
    setShowResults(false);
  };

  const exitQuiz = () => {
    setQuizStarted(false);
    setSelectedQuiz(null);
    setQuizCompleted(false);
    setShowResults(false);
  };

  const calculateScore = () => {
    if (!selectedQuiz) return 0;
    let correctAnswers = 0;
    selectedQuiz.questions.forEach((question: any) => {
      if (selectedAnswers[question.id] === question.correctAnswer) {
        correctAnswers++;
      }
    });
    return Math.round((correctAnswers / selectedQuiz.questions.length) * 100);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (quizStarted && selectedQuiz) {
    const currentQuestion = selectedQuiz.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / selectedQuiz.questions.length) * 100;

    if (showResults) {
      const score = calculateScore();
      const correctAnswers = selectedQuiz.questions.filter((q: any) => selectedAnswers[q.id] === q.correctAnswer).length;

      return (
        <div className="p-6 space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
              <Trophy className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Quiz Completed!</h1>
            <p className="text-muted-foreground">Here are your results for {selectedQuiz.title}</p>
          </div>

          <div className="max-w-2xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Your Score</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="text-4xl font-bold text-primary">{score}%</div>
                <div className="text-lg text-muted-foreground">
                  {correctAnswers} out of {selectedQuiz.questions.length} questions correct
                </div>
                <div className="flex justify-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>{correctAnswers} correct</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <XCircle className="h-4 w-4 text-red-500" />
                    <span>{selectedQuiz.questions.length - correctAnswers} incorrect</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button onClick={restartQuiz} className="flex-1">
                <RotateCcw className="h-4 w-4 mr-2" />
                Retry Quiz
              </Button>
              <Button onClick={exitQuiz} variant="outline" className="flex-1">
                Back to Quizzes
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{selectedQuiz.title}</h1>
            <p className="text-muted-foreground">{selectedQuiz.description}</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {formatTime(timeLeft)}
            </Badge>
            <Button variant="outline" onClick={exitQuiz}>
              Exit Quiz
            </Button>
          </div>
        </div>

        {/* Progress */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">
                Question {currentQuestionIndex + 1} of {selectedQuiz.questions.length}
              </span>
            </div>
            <Progress value={progress} className="w-full" />
          </CardContent>
        </Card>

        {/* Question */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {currentQuestion.question}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={selectedAnswers[currentQuestion.id]?.toString() || ""}
              onValueChange={(value) => handleAnswerSelect(currentQuestion.id, parseInt(value))}
            >
              {currentQuestion.options.map((option: string, index: number) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={prevQuestion}
            disabled={currentQuestionIndex === 0}
          >
            Previous
          </Button>
          <Button
            onClick={nextQuestion}
            disabled={selectedAnswers[currentQuestion.id] === undefined}
          >
            {currentQuestionIndex === selectedQuiz.questions.length - 1 ? "Finish Quiz" : "Next"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quizzes</h1>
          <p className="text-muted-foreground">
            Test your knowledge with interactive quizzes
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm"
              >
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Difficulty</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty}>
                    {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quiz Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredQuizzes.map((quiz) => (
          <Card key={quiz.id} className="h-fit hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <HelpCircle className="h-5 w-5" />
                  {quiz.title}
                </CardTitle>
                <Badge className={getDifficultyColor(quiz.difficulty)}>
                  {quiz.difficulty}
                </Badge>
              </div>
              <CardDescription>{quiz.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    {quiz.subject}
                  </div>
                  <div className="flex items-center gap-1">
                    <Target className="h-4 w-4" />
                    {quiz.questions.length} questions
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {quiz.timeLimit} minutes
                  </div>
                </div>
                <Button 
                  onClick={() => startQuiz(quiz)} 
                  className="w-full"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Quiz
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredQuizzes.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <HelpCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No quizzes found</h3>
            <p className="text-muted-foreground">
              Try adjusting your filters or check back later for new quizzes.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}