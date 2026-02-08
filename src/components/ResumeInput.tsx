import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FileText, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import * as pdfjsLib from "pdfjs-dist";

interface ResumeInputProps {
  value: string;
  onChange: (value: string) => void;
}

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export function ResumeInput({ value, onChange }: ResumeInputProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const extractResumeText = async (file: File) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items.map((item: any) => item.str).join(" ");
      text += pageText + "\n";
    }

    return text;
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (
      !file.name.endsWith(".txt") &&
      !file.name.endsWith(".pdf") &&
      !file.name.endsWith(".doc") &&
      !file.name.endsWith(".docx")
    ) {
      toast.error("Please upload a .txt, .pdf, .doc, or .docx file");
      return;
    }

    // For now, we'll read text files directly
    if (file.name.endsWith(".txt")) {
      const text = await file.text();
      onChange(text);
      setFileName(file.name);
      toast.success(`Loaded ${file.name}`);
    } else {
      // For PDF/DOC files, we'll just store the filename and show a message
      const text = await extractResumeText(file);
      console.log(text);
      setFileName(file.name);
      onChange(text);

      toast.info(
        "File uploaded! For best results with PDF/DOC, please also paste the text content.",
      );
    }
  };

  const handleRemoveFile = () => {
    setFileName(null);
    onChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-3 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <FileText className="h-4 w-4 text-primary" />
          </div>
          <Label
            htmlFor="resume"
            className="text-sm font-semibold text-foreground"
          >
            Your Resume
          </Label>
        </div>

        <div className="flex items-center gap-2">
          {fileName && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-lg text-xs">
              <span className="text-primary font-medium truncate max-w-[150px]">
                {fileName}
              </span>
              <button
                onClick={handleRemoveFile}
                className="text-muted-foreground hover:text-destructive transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".txt,.pdf,.doc,.docx"
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="gap-1.5 text-xs"
          >
            <Upload className="h-3 w-3" />
            Upload
          </Button>
        </div>
      </div>

      <Textarea
        id="resume"
        placeholder="Paste your resume content here... Include your skills, experience, education, and achievements."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[180px] input-elevated resize-none text-sm leading-relaxed"
      />
    </div>
  );
}
