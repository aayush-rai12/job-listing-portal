"use client"

import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Upload, Loader2, CheckCircle2, AlertCircle, FileText } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

type UploadResult = {
  text: string;
  skills: string[];
  totalPages: number;
  error?: string;
};

export const UploadResume = () => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<UploadResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const resetState = () => {
    setFile(null);
    setResult(null);
    setError(null);
    setInfoMsg(null);
    setLoading(false);
  };

  const handleMatchWithJobs = () => {
    setInfoMsg("Match with Jobs feature will be implemented soon. Stay tuned!");
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setInfoMsg(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await fetch("/api/upload-resume", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Upload failed. Please try again.");
        return;
      }

      setResult(data);
    } catch (err) {
      console.error("Upload error:", err);
      setError("Something went wrong. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog onOpenChange={(open) => { if (!open) resetState(); }}>
      <DialogTrigger asChild>
        <Button className="cursor-pointer outline-3 outline-offset-2 outline-double" variant="ghost">
          <Upload className="h-4 w-4" />
          Upload Resume
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Upload Resume</DialogTitle>
        </DialogHeader>
        <DialogDescription className="text-center">
          Upload your resume in PDF format to extract skills and match with jobs.
        </DialogDescription>

        {/* Upload Form — shown when no result yet */}
        {!result && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-lg border-2 border-dashed p-4 transition-colors hover:border-primary/50">
              <FileText className="h-8 w-8 text-muted-foreground shrink-0" />
              <div className="flex-1 min-w-0">
                <Input
                  type="file"
                  accept=".pdf"
                  className="cursor-pointer"
                  onChange={(e) => {
                    setFile(e.target.files?.[0] || null);
                    setError(null);
                    setInfoMsg(null);
                  }}
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  PDF format only · Max 5 MB
                </p>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <Button
              className="w-full cursor-pointer"
              onClick={handleUpload}
              disabled={loading || !file}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4" />
                  Upload & Extract Skills
                </>
              )}
            </Button>
          </div>
        )}

        {/* Results — shown after successful extraction */}
        {result && (
          <div className="space-y-4 text-center">
            <div className="flex items-center text-center gap-2 rounded-lg bg-green-500/10 p-3 text-sm text-green-700 dark:text-green-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Successfully extracted from {result.totalPages} page{result.totalPages !== 1 ? "s" : ""}
            </div>

            {result.skills.length > 0 ? (
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">Extracted Skills ({result.skills.length})</h4>
                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto justify-center">
                  {result.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-2">
                No specific technical skills were detected. Try uploading a more detailed resume.
              </p>
            )}

            {infoMsg && (
              <div className="text-sm text-blue-600 dark:text-blue-400 bg-blue-500/10 p-3 rounded-lg flex items-center justify-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {infoMsg}
              </div>
            )}

            <div className="flex justify-center gap-3 text-center">
              <Button
                type="button"
                variant="outline"
                className="w-auto cursor-pointer"
                onClick={resetState}
              >
                Upload Another Resume
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-auto cursor-pointer"
                onClick={handleMatchWithJobs}
              >
                Match with Jobs
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};