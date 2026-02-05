import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail } from "lucide-react";

interface RecipientInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function RecipientInput({ value, onChange }: RecipientInputProps) {
  return (
    <div className="space-y-3 animate-fade-in" style={{ animationDelay: "0.2s" }}>
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-lg bg-primary/10">
          <Mail className="h-4 w-4 text-primary" />
        </div>
        <Label htmlFor="email" className="text-sm font-semibold text-foreground">
          Recipient Email
        </Label>
      </div>
      <Input
        id="email"
        type="email"
        placeholder="recruiter@company.com"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-elevated"
      />
    </div>
  );
}
