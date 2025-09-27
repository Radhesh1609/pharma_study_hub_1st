"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AuthGuard } from "@/components/auth/auth-guard";
import { 
  Upload, 
  FileText, 
  Image, 
  Plus, 
  CheckCircle,
  XCircle,
  Download,
  Eye,
  Trash2,
  Edit3,
  FolderOpen
} from "lucide-react";

// Mock data for existing notes
const existingNotes = [
  {
    id: "1",
    title: "Introduction to Human Anatomy",
    type: "pdf",
    subject: "Human Anatomy",
    topic: "Skeletal System",
    uploadDate: "2024-01-15",
    fileSize: "2.4 MB"
  },
  {
    id: "2",
    title: "Muscle Types and Functions",
    type: "text",
    subject: "Human Anatomy",
    topic: "Muscular System",
    uploadDate: "2024-01-14",
    fileSize: "15 KB"
  },
  {
    id: "3",
    title: "HPLC Instrumentation Diagram",
    type: "image",
    subject: "Pharmaceutical Analysis",
    topic: "Chromatography",
    uploadDate: "2024-01-13",
    fileSize: "856 KB"
  }
];

const subjects = ["Human Anatomy", "Pharmaceutical Analysis", "Pharmaceutics", "Organic Chemistry"];
const topics = {
  "Human Anatomy": ["Skeletal System", "Muscular System", "Nervous System", "Cardiovascular System"],
  "Pharmaceutical Analysis": ["Chromatography", "Spectroscopy", "Titration", "Quality Control"],
  "Pharmaceutics": ["Tablet Formulation", "Capsule Manufacturing", "Sterile Products", "Drug Delivery"],
  "Organic Chemistry": ["Functional Groups", "Reaction Mechanisms", "Stereochemistry", "Aromatic Compounds"]
};

export default function UploadPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadContent, setUploadContent] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [previewMode, setPreviewMode] = useState(false);
  const [previewNote, setPreviewNote] = useState<any>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      if (!uploadTitle) {
        setUploadTitle(file.name.replace(/\.[^/.]+$/, ""));
      }
    }
  };

  const handleUpload = async () => {
    if (!uploadTitle.trim()) {
      setUploadError("Please enter a title for your note");
      return;
    }

    if (!selectedSubject) {
      setUploadError("Please select a subject");
      return;
    }

    if (!selectedFile && !uploadContent.trim()) {
      setUploadError("Please either upload a file or enter text content");
      return;
    }

    setIsUploading(true);
    setUploadError("");

    // Simulate upload process
    setTimeout(() => {
      setIsUploading(false);
      setUploadSuccess(true);
      
      // Reset form
      setSelectedFile(null);
      setUploadTitle("");
      setUploadContent("");
      setSelectedSubject("");
      setSelectedTopic("");
      
      // Hide success message after 3 seconds
      setTimeout(() => setUploadSuccess(false), 3000);
    }, 2000);
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <FileText className="h-5 w-5 text-red-500" />;
      case "image":
        return <Image className="h-5 w-5 text-green-500" />;
      default:
        return <FileText className="h-5 w-5 text-blue-500" />;
    }
  };

  const getFileTypeLabel = (type: string) => {
    switch (type) {
      case "pdf":
        return "PDF Document";
      case "image":
        return "Image File";
      case "text":
        return "Text Content";
      default:
        return "File";
    }
  };

  const previewNoteContent = (note: any) => {
    setPreviewNote(note);
    setPreviewMode(true);
  };

  return (
    <AuthGuard requireAdmin={true}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Upload Notes</h1>
            <p className="text-muted-foreground">
              Admin panel for uploading study materials and resources
            </p>
          </div>
          <Badge variant="outline" className="flex items-center gap-1">
            <FolderOpen className="h-4 w-4" />
            Admin Only
          </Badge>
        </div>

        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Upload New Note
            </CardTitle>
            <CardDescription>
              Upload PDF, image files, or create text-based study materials
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Success/Error Messages */}
            {uploadSuccess && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  Note uploaded successfully!
                </AlertDescription>
              </Alert>
            )}

            {uploadError && (
              <Alert className="border-red-200 bg-red-50">
                <XCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {uploadError}
                </AlertDescription>
              </Alert>
            )}

            {/* Title Input */}
            <div>
              <label className="text-sm font-medium">Title *</label>
              <Input
                placeholder="Enter note title..."
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
                className="mt-1"
              />
            </div>

            {/* Subject and Topic Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Subject *</label>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map(subject => (
                      <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium">Topic</label>
                <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedSubject && topics[selectedSubject as keyof typeof topics]?.map(topic => (
                      <SelectItem key={topic} value={topic}>{topic}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* File Upload */}
            <div>
              <label className="text-sm font-medium">Upload File</label>
              <div className="mt-1">
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-muted-foreground/25 rounded-lg cursor-pointer bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="h-8 w-8 mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PDF, PNG, JPG up to 10MB
                      </p>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.png,.jpg,.jpeg"
                      onChange={handleFileSelect}
                    />
                  </label>
                </div>
                {selectedFile && (
                  <div className="mt-2 flex items-center justify-between p-2 bg-muted rounded">
                    <div className="flex items-center gap-2">
                      {getFileIcon(selectedFile.type.includes('pdf') ? 'pdf' : selectedFile.type.includes('image') ? 'image' : 'text')}
                      <span className="text-sm font-medium">{selectedFile.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                    >
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Text Content */}
            <div>
              <label className="text-sm font-medium">Or enter text content</label>
              <Textarea
                placeholder="Enter your note content here..."
                value={uploadContent}
                onChange={(e) => setUploadContent(e.target.value)}
                className="mt-1 min-h-[100px]"
              />
            </div>

            {/* Upload Button */}
            <Button 
              onClick={handleUpload} 
              disabled={isUploading}
              className="w-full"
            >
              {isUploading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Uploading...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Upload Note
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Existing Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Existing Notes</CardTitle>
            <CardDescription>
              Manage previously uploaded study materials
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {existingNotes.map((note) => (
                <div key={note.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    {getFileIcon(note.type)}
                    <div>
                      <p className="font-medium">{note.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {note.subject}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {note.topic}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {note.fileSize}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => previewNoteContent(note)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit3 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Preview Dialog */}
        <Dialog open={previewMode} onOpenChange={setPreviewMode}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{previewNote?.title}</DialogTitle>
              <DialogDescription>
                {getFileTypeLabel(previewNote?.type)} • {previewNote?.subject} • {previewNote?.topic}
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-96 overflow-y-auto">
              {previewNote?.type === "text" ? (
                <div className="prose prose-sm max-w-none">
                  <p>This is a preview of the text content. In a real application, this would show the actual content of the note.</p>
                </div>
              ) : (
                <div className="text-center py-8">
                  {getFileIcon(previewNote?.type)}
                  <p className="text-muted-foreground mt-4">
                    File preview not available for {getFileTypeLabel(previewNote?.type)}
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
      </div>
    </AuthGuard>
  );
}