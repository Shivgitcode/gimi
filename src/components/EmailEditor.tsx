import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy, Check, Sparkles, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface EmailEditorProps {
  value: string;
  onChange: (value: string) => void;
  isLoading?: boolean;
  recipientEmail?: string;
}

export function EmailEditor({ value, onChange, isLoading, recipientEmail }: EmailEditorProps) {
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleCopy = async () => {
    if (!value) return;
    
    await navigator.clipboard.writeText(value);
    setCopied(true);
    toast.success("Email copied to clipboard!");
    
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendEmail = async () => {
    if (!value || !recipientEmail) {
      toast.error("Please generate an email first");
      return;
    }

    setIsSending(true);
    
    // Simulate sending email (frontend only)
    setTimeout(() => {
      setIsSending(false);
      toast.success(`Email ready to send to ${recipientEmail}!`, {
        description: "In production, this would send the email via your email service."
      });
    }, 1500);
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
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            disabled={!value || isLoading}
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
      </div>
      
      <div className="flex-1 relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-card/90 backdrop-blur-sm rounded-lg z-10">
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-primary/20"></div>
                <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin absolute inset-0"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                </div>
              </div>
              <div className="text-center space-y-1">
                <p className="text-sm font-medium text-foreground">Crafting your email...</p>
                <p className="text-xs text-muted-foreground">AI is analyzing your resume & job description</p>
              </div>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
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

      {/* Send Email Button - Only shows after email is generated */}
      {value && !isLoading && (
        <div className="mt-4 animate-fade-in">
          <Button
            onClick={handleSendEmail}
            disabled={isSending}
            variant="gradient"
            size="lg"
            className="w-full gap-2"
          >
            {isSending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Preparing to Send...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Email
              </>
            )}
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Email will be sent to: <span className="font-medium text-foreground">{recipientEmail || "No recipient"}</span>
          </p>
        </div>
      )}
    </div>
  );
}
