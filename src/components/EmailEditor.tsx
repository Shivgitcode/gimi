import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface EmailEditorProps {
  value: string;
  onChange: (value: string) => void;
  isLoading?: boolean;
}

export function EmailEditor({ value, onChange, isLoading }: EmailEditorProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value) return;
    
    await navigator.clipboard.writeText(value);
    setCopied(true);
    toast.success("Email copied to clipboard!");
    
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
          <h2 className="text-sm font-semibold text-foreground">Generated Email</h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          disabled={!value}
          className="gap-2"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </Button>
      </div>
      
      <div className="flex-1 relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-card/80 backdrop-blur-sm rounded-lg z-10">
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 border-3 border-primary/20 rounded-full"></div>
                <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin absolute inset-0"></div>
              </div>
              <p className="text-sm text-muted-foreground font-medium">Crafting your email...</p>
            </div>
          </div>
        )}
        
        <Textarea
          placeholder={value ? "" : "Your AI-generated email will appear here. Fill in your resume, job description, and click 'Generate Email' to get started."}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-full min-h-[400px] input-elevated resize-none text-sm leading-relaxed font-mono"
        />
      </div>
    </div>
  );
}
