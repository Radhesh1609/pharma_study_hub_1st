"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  RotateCcw, 
  Plus, 
  BookOpen, 
  ChevronLeft, 
  ChevronRight,
  Shuffle,
  CheckCircle,
  XCircle,
  Edit3,
  Trash2
} from "lucide-react";

// Mock data for flashcards
const flashcardsData = [
  {
    id: "1",
    front: "What is the primary function of the skeletal system?",
    back: "The skeletal system provides structural support, protects internal organs, facilitates movement, stores minerals, and produces blood cells.",
    subject: "Human Anatomy",
    difficulty: "easy"
  },
  {
    id: "2",
    front: "What is HPLC?",
    back: "High Performance Liquid Chromatography - a technique used to separate, identify, and quantify components in a mixture.",
    subject: "Pharmaceutical Analysis",
    difficulty: "medium"
  },
  {
    id: "3",
    front: "What are excipients?",
    back: "Inactive substances used as carriers for active ingredients in medications. They include binders, fillers, disintegrants, lubricants, and coatings.",
    subject: "Pharmaceutics",
    difficulty: "easy"
  },
  {
    id: "4",
    front: "What is a functional group?",
    back: "A specific group of atoms within a molecule that is responsible for the characteristic chemical reactions of that molecule.",
    subject: "Organic Chemistry",
    difficulty: "medium"
  },
  {
    id: "5",
    front: "Name the three types of muscle tissue.",
    back: "Skeletal muscle (voluntary), cardiac muscle (heart), and smooth muscle (involuntary, found in organs).",
    subject: "Human Anatomy",
    difficulty: "easy"
  }
];

const subjects = ["All Subjects", "Human Anatomy", "Pharmaceutical Analysis", "Pharmaceutics", "Organic Chemistry"];
const difficulties = ["All", "easy", "medium", "hard"];

export default function FlashcardsPage() {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("All Subjects");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [isAddingCard, setIsAddingCard] = useState(false);

  // Filter flashcards based on selections
  const filteredFlashcards = flashcardsData.filter(card => {
    const matchesSubject = selectedSubject === "All Subjects" || card.subject === selectedSubject;
    const matchesDifficulty = selectedDifficulty === "All" || card.difficulty === selectedDifficulty;
    const matchesSearch = card.front.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         card.back.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSubject && matchesDifficulty && matchesSearch;
  });

  const currentCard = filteredFlashcards[currentCardIndex];

  const flipCard = () => {
    setIsFlipped(!isFlipped);
    setShowAnswer(!showAnswer);
  };

  const nextCard = () => {
    setIsFlipped(false);
    setShowAnswer(false);
    setCurrentCardIndex((prev) => (prev + 1) % filteredFlashcards.length);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setShowAnswer(false);
    setCurrentCardIndex((prev) => (prev - 1 + filteredFlashcards.length) % filteredFlashcards.length);
  };

  const shuffleCards = () => {
    setIsFlipped(false);
    setShowAnswer(false);
    setCurrentCardIndex(0);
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

  if (filteredFlashcards.length === 0) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Flashcards</h1>
            <p className="text-muted-foreground">
              Test your knowledge with interactive flashcards
            </p>
          </div>
          <Dialog open={isAddingCard} onOpenChange={setIsAddingCard}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Flashcard
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Flashcard</DialogTitle>
                <DialogDescription>
                  Create a new flashcard to add to your study collection.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Front (Question)</label>
                  <Input placeholder="Enter the question..." />
                </div>
                <div>
                  <label className="text-sm font-medium">Back (Answer)</label>
                  <Input placeholder="Enter the answer..." />
                </div>
                <div>
                  <label className="text-sm font-medium">Subject</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.slice(1).map(subject => (
                        <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Difficulty</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      {difficulties.slice(1).map(difficulty => (
                        <SelectItem key={difficulty} value={difficulty}>
                          {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddingCard(false)}>
                    Cancel
                  </Button>
                  <Button>Add Flashcard</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="text-center py-12">
          <CardContent>
            <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No flashcards found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or add some flashcards to get started.
            </p>
            <Button onClick={() => setIsAddingCard(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Flashcard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Flashcards</h1>
          <p className="text-muted-foreground">
            Test your knowledge with interactive flashcards
          </p>
        </div>
        <Dialog open={isAddingCard} onOpenChange={setIsAddingCard}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Flashcard
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Flashcard</DialogTitle>
              <DialogDescription>
                Create a new flashcard to add to your study collection.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Front (Question)</label>
                <Input placeholder="Enter the question..." />
              </div>
              <div>
                <label className="text-sm font-medium">Back (Answer)</label>
                <Input placeholder="Enter the answer..." />
              </div>
              <div>
                <label className="text-sm font-medium">Subject</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.slice(1).map(subject => (
                      <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium">Difficulty</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    {difficulties.slice(1).map(difficulty => (
                      <SelectItem key={difficulty} value={difficulty}>
                        {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddingCard(false)}>
                  Cancel
                </Button>
                <Button>Add Flashcard</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium">Subject</label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map(subject => (
                    <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Difficulty</label>
              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {difficulties.map(difficulty => (
                    <SelectItem key={difficulty} value={difficulty}>
                      {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Search</label>
              <Input
                placeholder="Search flashcards..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-end">
              <Button variant="outline" onClick={shuffleCards} className="w-full">
                <Shuffle className="h-4 w-4 mr-2" />
                Shuffle
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Flashcard */}
      <div className="flex justify-center">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-4">
            <p className="text-sm text-muted-foreground">
              Card {currentCardIndex + 1} of {filteredFlashcards.length}
            </p>
          </div>
          
          <div 
            className="relative h-80 cursor-pointer perspective-1000"
            onClick={flipCard}
          >
            <div className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
              {/* Front of card */}
              <Card className="absolute inset-0 w-full h-full backface-hidden border-2 hover:border-primary/50 transition-colors">
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="outline">{currentCard.subject}</Badge>
                    <Badge className={getDifficultyColor(currentCard.difficulty)}>
                      {currentCard.difficulty}
                    </Badge>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <p className="text-lg text-center font-medium">
                      {currentCard.front}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Click to flip</p>
                  </div>
                </CardContent>
              </Card>

              {/* Back of card */}
              <Card className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 border-2 border-primary/50 bg-primary/5">
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="outline">{currentCard.subject}</Badge>
                    <Badge className={getDifficultyColor(currentCard.difficulty)}>
                      {currentCard.difficulty}
                    </Badge>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <p className="text-lg text-center">
                      {currentCard.back}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Click to flip back</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-6">
            <Button variant="outline" onClick={prevCard}>
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <XCircle className="h-4 w-4 mr-1" />
                Need Practice
              </Button>
              <Button variant="outline" size="sm">
                <CheckCircle className="h-4 w-4 mr-1" />
                Know It
              </Button>
            </div>

            <Button variant="outline" onClick={nextCard}>
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Progress</span>
            <span className="text-sm text-muted-foreground">
              {Math.round((currentCardIndex + 1) / filteredFlashcards.length * 100)}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 mt-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentCardIndex + 1) / filteredFlashcards.length) * 100}%` }}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}