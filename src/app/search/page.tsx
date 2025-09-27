"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Search, 
  Filter, 
  ExternalLink, 
  FileText, 
  BookOpen, 
  HelpCircle,
  Calendar,
  Target,
  Globe,
  Loader2
} from "lucide-react";
import { AuthGuard } from "@/components/auth/auth-guard";
import { apiService } from "@/lib/api/api-service";

// Mock data for search
const mockNotes = [
  {
    id: "1",
    title: "Bone Structure and Function",
    content: "Bones provide structural support, protect organs, facilitate movement, store minerals, and produce blood cells. The human skeleton consists of 206 bones in adults...",
    type: "note",
    subject: "Human Anatomy",
    topic: "Skeletal System",
    fileType: "text"
  },
  {
    id: "2",
    title: "Major Bones of the Body",
    content: "Document detailing the major bones of the human body including femur, tibia, fibula, humerus, radius, ulna, and skull bones...",
    type: "note",
    subject: "Human Anatomy",
    topic: "Skeletal System",
    fileType: "pdf"
  },
  {
    id: "3",
    title: "HPLC Principles",
    content: "High Performance Liquid Chromatography separates compounds based on their interaction with stationary and mobile phases...",
    type: "note",
    subject: "Pharmaceutical Analysis",
    topic: "Chromatography",
    fileType: "text"
  }
];

const mockFlashcards = [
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
  }
];

const mockQuizzes = [
  {
    id: "1",
    title: "Human Anatomy Basics",
    description: "Test your knowledge of basic human anatomy concepts",
    subject: "Human Anatomy",
    difficulty: "easy",
    questions: 3
  },
  {
    id: "2",
    title: "Pharmaceutical Analysis",
    description: "Advanced concepts in pharmaceutical analysis",
    subject: "Pharmaceutical Analysis",
    difficulty: "medium",
    questions: 5
  }
];

const mockTasks = [
  {
    id: "1",
    title: "Study Chapter 5: Skeletal System",
    description: "Review all bones and their functions in the human skeletal system",
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    category: "study"
  },
  {
    id: "2",
    title: "Complete HPLC Quiz",
    description: "Take the pharmaceutical analysis quiz on HPLC principles",
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    category: "quiz"
  }
];

const searchTypes = [
  { value: "all", label: "All Content" },
  { value: "notes", label: "Notes" },
  { value: "flashcards", label: "Flashcards" },
  { value: "quizzes", label: "Quizzes" },
  { value: "tasks", label: "Tasks" },
  { value: "external", label: "External Sources" }
];

const subjects = ["All Subjects", "Human Anatomy", "Pharmaceutical Analysis", "Pharmaceutics", "Organic Chemistry"];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("All Subjects");
  const [isSearching, setIsSearching] = useState(false);
  const [isSearchingExternal, setIsSearchingExternal] = useState(false);
  const [searchResults, setSearchResults] = useState<{
    notes: any[];
    flashcards: any[];
    quizzes: any[];
    tasks: any[];
    external: any[];
  }>({
    notes: [],
    flashcards: [],
    quizzes: [],
    tasks: [],
    external: []
  });
  const [activeTab, setActiveTab] = useState("all");

  const performSearch = async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);

    // Simulate search delay
    setTimeout(() => {
      const query = searchQuery.toLowerCase();
      
      // Search notes
      const filteredNotes = mockNotes.filter(note => 
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query) ||
        note.subject.toLowerCase().includes(query) ||
        note.topic.toLowerCase().includes(query)
      );

      // Search flashcards
      const filteredFlashcards = mockFlashcards.filter(card => 
        card.front.toLowerCase().includes(query) ||
        card.back.toLowerCase().includes(query) ||
        card.subject.toLowerCase().includes(query)
      );

      // Search quizzes
      const filteredQuizzes = mockQuizzes.filter(quiz => 
        quiz.title.toLowerCase().includes(query) ||
        quiz.description.toLowerCase().includes(query) ||
        quiz.subject.toLowerCase().includes(query)
      );

      // Search tasks
      const filteredTasks = mockTasks.filter(task => 
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
      );

      setSearchResults({
        notes: filteredNotes,
        flashcards: filteredFlashcards,
        quizzes: filteredQuizzes,
        tasks: filteredTasks,
        external: []
      });

      setIsSearching(false);

      // If external search is selected, perform Wikipedia search
      if (selectedType === "external" || selectedType === "all") {
        performExternalSearch(query);
      }
    }, 1000);
  };

  const performExternalSearch = async (query: string) => {
    setIsSearchingExternal(true);
    try {
      const wikipediaResults = await apiService.searchWikipedia(query, 5);
      setSearchResults(prev => ({
        ...prev,
        external: wikipediaResults
      }));
    } catch (error) {
      console.error('External search failed:', error);
    } finally {
      setIsSearchingExternal(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch();
  };

  const getTotalResults = () => {
    return Object.values(searchResults).reduce((total, results) => total + results.length, 0);
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <FileText className="h-4 w-4 text-red-500" />;
      case "image":
        return <FileText className="h-4 w-4 text-green-500" />;
      default:
        return <FileText className="h-4 w-4 text-blue-500" />;
    }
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

  return (
    <AuthGuard>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Search</h1>
          <p className="text-muted-foreground">
            Search across all your study materials and external resources
          </p>
        </div>

        {/* Search Form */}
        <Card>
          <CardContent className="pt-6">
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    placeholder="Search notes, flashcards, quizzes, tasks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="text-lg"
                  />
                </div>
                <Button type="submit" disabled={isSearching}>
                  {isSearching ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="text-sm font-medium">Search Type</label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {searchTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1">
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
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Search Results */}
        {getTotalResults() > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                Search Results ({getTotalResults()} found)
              </h2>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Filter className="h-4 w-4" />
                Filtered by: {searchTypes.find(t => t.value === selectedType)?.label}
              </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="all">
                  All ({getTotalResults()})
                </TabsTrigger>
                <TabsTrigger value="notes">
                  Notes ({searchResults.notes.length})
                </TabsTrigger>
                <TabsTrigger value="flashcards">
                  Flashcards ({searchResults.flashcards.length})
                </TabsTrigger>
                <TabsTrigger value="quizzes">
                  Quizzes ({searchResults.quizzes.length})
                </TabsTrigger>
                <TabsTrigger value="external">
                  External ({searchResults.external.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                <div className="grid gap-4">
                  {searchResults.notes.map(note => (
                    <SearchResultNote key={note.id} note={note} />
                  ))}
                  {searchResults.flashcards.map(card => (
                    <SearchResultFlashcard key={card.id} card={card} />
                  ))}
                  {searchResults.quizzes.map(quiz => (
                    <SearchResultQuiz key={quiz.id} quiz={quiz} />
                  ))}
                  {searchResults.external.map(result => (
                    <SearchResultExternal key={result.url} result={result} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="notes" className="space-y-4">
                {searchResults.notes.length > 0 ? (
                  searchResults.notes.map(note => (
                    <SearchResultNote key={note.id} note={note} />
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-2" />
                    <p>No notes found matching your search</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="flashcards" className="space-y-4">
                {searchResults.flashcards.length > 0 ? (
                  searchResults.flashcards.map(card => (
                    <SearchResultFlashcard key={card.id} card={card} />
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <HelpCircle className="h-12 w-12 mx-auto mb-2" />
                    <p>No flashcards found matching your search</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="quizzes" className="space-y-4">
                {searchResults.quizzes.length > 0 ? (
                  searchResults.quizzes.map(quiz => (
                    <SearchResultQuiz key={quiz.id} quiz={quiz} />
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <HelpCircle className="h-12 w-12 mx-auto mb-2" />
                    <p>No quizzes found matching your search</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="external" className="space-y-4">
                {isSearchingExternal ? (
                  <div className="text-center py-8">
                    <Loader2 className="h-12 w-12 mx-auto animate-spin text-primary mb-4" />
                    <p className="text-muted-foreground">Searching external resources...</p>
                  </div>
                ) : searchResults.external.length > 0 ? (
                  searchResults.external.map(result => (
                    <SearchResultExternal key={result.url} result={result} />
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Globe className="h-12 w-12 mx-auto mb-2" />
                    <p>No external resources found matching your search</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        )}

        {/* No Results */}
        {searchQuery && !isSearching && !isSearchingExternal && getTotalResults() === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No results found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search terms or filters
              </p>
              <div className="space-y-2 text-left max-w-md mx-auto text-sm">
                <p>• Try using different keywords</p>
                <p>• Check your spelling</p>
                <p>• Try searching in a specific category</p>
                <p>• Use more general terms</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Initial State */}
        {!searchQuery && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <BookOpen className="h-12 w-12 mx-auto text-blue-500 mb-4" />
                <h3 className="font-semibold mb-2">Search Notes</h3>
                <p className="text-sm text-muted-foreground">
                  Find study materials, lecture notes, and resources
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <HelpCircle className="h-12 w-12 mx-auto text-green-500 mb-4" />
                <h3 className="font-semibold mb-2">Search Flashcards</h3>
                <p className="text-sm text-muted-foreground">
                  Locate specific flashcards by question or answer
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Globe className="h-12 w-12 mx-auto text-purple-500 mb-4" />
                <h3 className="font-semibold mb-2">External Resources</h3>
                <p className="text-sm text-muted-foreground">
                  Search Wikipedia and other external sources
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}

// Search Result Components
function SearchResultNote({ note }: { note: any }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-4 w-4 text-blue-500" />
              <h3 className="font-semibold">{note.title}</h3>
              <Badge variant="outline" className="text-xs">
                {note.subject}
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {note.topic}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              {note.content.substring(0, 200)}...
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>Type: {note.fileType}</span>
              <span>•</span>
              <span>Subject: {note.subject}</span>
            </div>
          </div>
          <Button variant="outline" size="sm">
            View Note
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function SearchResultFlashcard({ card }: { card: any }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="h-4 w-4 text-green-500" />
              <h3 className="font-semibold">Flashcard</h3>
              <Badge variant="outline" className="text-xs">
                {card.subject}
              </Badge>
              <Badge className={`text-xs ${getDifficultyColor(card.difficulty)}`}>
                {card.difficulty}
              </Badge>
            </div>
            <p className="text-sm font-medium mb-2">Q: {card.front}</p>
            <p className="text-sm text-muted-foreground mb-3">
              A: {card.back.substring(0, 150)}...
            </p>
          </div>
          <Button variant="outline" size="sm">
            View Card
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function SearchResultQuiz({ quiz }: { quiz: any }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="h-4 w-4 text-purple-500" />
              <h3 className="font-semibold">{quiz.title}</h3>
              <Badge variant="outline" className="text-xs">
                {quiz.subject}
              </Badge>
              <Badge className={`text-xs ${getDifficultyColor(quiz.difficulty)}`}>
                {quiz.difficulty}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              {quiz.description}
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{quiz.questions} questions</span>
              <span>•</span>
              <span>Subject: {quiz.subject}</span>
            </div>
          </div>
          <Button variant="outline" size="sm">
            Start Quiz
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function SearchResultExternal({ result }: { result: any }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="h-4 w-4 text-orange-500" />
              <h3 className="font-semibold">{result.name}</h3>
              <Badge variant="outline" className="text-xs">
                Wikipedia
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              {result.snippet}
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>External source</span>
              <span>•</span>
              <span className="truncate">{result.url}</span>
            </div>
          </div>
          <Button variant="outline" size="sm" asChild>
            <a href={result.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-1" />
              Visit
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function getDifficultyColor(difficulty: string) {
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
}