import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Briefcase } from "lucide-react";

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function JobDescriptionInput({ value, onChange }: JobDescriptionInputProps) {
  return (
    <div className="space-y-3 animate-fade-in" style={{ animationDelay: "0.1s" }}>
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-lg bg-accent/10">
          <Briefcase className="h-4 w-4 text-accent" />
        </div>
        <Label htmlFor="jd" className="text-sm font-semibold text-foreground">
          Job Description
        </Label>
      </div>
      <Textarea
        id="jd"
        placeholder="Paste the job description here... Include the role, responsibilities, and requirements."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[180px] input-elevated resize-none text-sm leading-relaxed"
      />
    </div>
  );
}
