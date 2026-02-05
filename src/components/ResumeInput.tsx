import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FileText } from "lucide-react";

interface ResumeInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function ResumeInput({ value, onChange }: ResumeInputProps) {
  return (
    <div className="space-y-3 animate-fade-in">
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-lg bg-primary/10">
          <FileText className="h-4 w-4 text-primary" />
        </div>
        <Label htmlFor="resume" className="text-sm font-semibold text-foreground">
          Your Resume
        </Label>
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
