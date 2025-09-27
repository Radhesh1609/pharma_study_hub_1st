"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  BookOpen, 
  FileText, 
  Image, 
  Download, 
  Eye,
  ChevronRight,
  Plus
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Mock data for subjects and topics
const subjectsData = [
  {
    id: "1",
    name: "Human Anatomy",
    description: "Study of the structure of the human body",
    topics: [
      {
        id: "1",
        name: "Skeletal System",
        notes: [
          {
            id: "1",
            title: "Bone Structure and Function",
            type: "text",
            content: "Bones provide structural support, protect organs, facilitate movement, store minerals, and produce blood cells..."
          },
          {
            id: "2", 
            title: "Major Bones of the Body",
            type: "pdf",
            filePath: "/data/anatomy/major-bones.pdf"
          }
        ]
      },
      {
        id: "2",
        name: "Muscular System",
        notes: [
          {
            id: "3",
            title: "Muscle Types and Functions",
            type: "text",
            content: "There are three types of muscle tissue: skeletal, cardiac, and smooth muscle..."
          }
        ]
      }
    ]
  },
  {
    id: "2",
    name: "Pharmaceutical Analysis",
    description: "Chemical and physical analysis of pharmaceutical compounds",
    topics: [
      {
        id: "3",
        name: "Chromatography",
        notes: [
          {
            id: "4",
            title: "HPLC Principles",
            type: "text",
            content: "High Performance Liquid Chromatography separates compounds based on their interaction with stationary and mobile phases..."
          }
        ]
      }
    ]
  },
  {
    id: "3",
    name: "Pharmaceutics",
    description: "Science of dosage form design and development",
    topics: [
      {
        id: "4",
        name: "Tablet Formulation",
        notes: [
          {
            id: "5",
            title: "Excipients and Their Functions",
            type: "text",
            content: "Excipients are inactive substances used as carriers for active ingredients..."
          }
        ]
      }
    ]
  },
  {
    id: "4",
    name: "Organic Chemistry",
    description: "Study of carbon-containing compounds and their properties",
    topics: [
      {
        id: "5",
        name: "Functional Groups",
        notes: [
          {
            id: "6",
            title: "Common Functional Groups in Pharma",
            type: "text",
            content: "Functional groups determine the chemical reactivity and properties of organic compounds..."
          }
        ]
      }
    ]
  }
];

export default function SubjectsPage() {
  const [selectedNote, setSelectedNote] = useState<any>(null);

  const getFileIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <FileText className="h-4 w-4 text-red-500" />;
      case "image":
        return <Image className="h-4 w-4 text-green-500" />;
      default:
        return <FileText className="h-4 w-4 text-blue-500" />;
    }
  };

  const getFileTypeLabel = (type: string) => {
    switch (type) {
      case "pdf":
        return "PDF";
      case "image":
        return "Image";
      default:
        return "Text";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Subjects</h1>
          <p className="text-muted-foreground">
            Browse study materials organized by subject and topic
          </p>
        </div>
        <Button className="hidden">
          <Plus className="h-4 w-4 mr-2" />
          Add Subject
        </Button>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {subjectsData.map((subject) => (
          <Card key={subject.id} className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                {subject.name}
              </CardTitle>
              <CardDescription>{subject.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {subject.topics.map((topic) => (
                  <AccordionItem key={topic.id} value={topic.id}>
                    <AccordionTrigger className="text-sm">
                      <div className="flex items-center gap-2">
                        <ChevronRight className="h-4 w-4" />
                        {topic.name}
                        <Badge variant="secondary" className="ml-2">
                          {topic.notes.length} notes
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2">
                        {topic.notes.map((note) => (
                          <div
                            key={note.id}
                            className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              {getFileIcon(note.type)}
                              <div>
                                <p className="font-medium text-sm">{note.title}</p>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="outline" className="text-xs">
                                    {getFileTypeLabel(note.type)}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setSelectedNote(note)}
                                  >
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>{note.title}</DialogTitle>
                                    <DialogDescription>
                                      {getFileTypeLabel(note.type)} • {topic.name}
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="max-h-96 overflow-y-auto">
                                    {note.type === "text" ? (
                                      <div className="prose prose-sm max-w-none">
                                        <p>{note.content}</p>
                                      </div>
                                    ) : (
                                      <div className="text-center py-8">
                                        <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                                        <p className="text-muted-foreground">
                                          File preview not available
                                        </p>
                                        <Button variant="outline" className="mt-4">
                                          <Download className="h-4 w-4 mr-2" />
                                          Download File
                                        </Button>
                                      </div>
                                    )}
                                  </div>
                                </DialogContent>
                              </Dialog>
                              {note.filePath && (
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State (if no subjects) */}
      {subjectsData.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No subjects available</h3>
            <p className="text-muted-foreground mb-4">
              Start by adding your first subject and organizing your study materials.
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Subject
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}