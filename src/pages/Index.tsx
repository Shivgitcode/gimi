import { useState } from "react";
import { Header } from "@/components/Header";
import { ResumeInput } from "@/components/ResumeInput";
import { JobDescriptionInput } from "@/components/JobDescriptionInput";
import { RecipientInput } from "@/components/RecipientInput";
import { EmailEditor } from "@/components/EmailEditor";
import { Button } from "@/components/ui/button";
import { Wand2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import { getEmail } from "@/actions/data";

const Index = () => {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { mutateAsync } = useMutation({
    mutationFn: getEmail,
    onSuccess: (data) => {
      setGeneratedEmail(data.email_body);
      toast.success("Email generated");
      setIsLoading(false);
    },
    onMutate: () => {
      setIsLoading(true);
    },
    onError: (error) => {
      toast.error(error.message);
      setIsLoading(false);
    },
  });

  const handleGenerate = async () => {
    if (!resume.trim()) {
      toast.error("Please enter your resume");
      return;
    }
    if (!jobDescription.trim()) {
      toast.error("Please enter the job description");
      return;
    }
    if (!recipientEmail.trim()) {
      toast.error("Please enter the recipient's email");
      return;
    }

    setIsLoading(true);

    // Simulated AI response for now - will be replaced with actual AI call
    await mutateAsync({ resume_text: resume, job_description: jobDescription });
    //     setTimeout(() => {
    //       const sampleEmail = `Subject: Application for [Position] - Experienced Professional Ready to Contribute

    // Dear Hiring Manager,

    // I hope this email finds you well. I came across the job posting for [Position] at [Company] and was immediately drawn to the opportunity to contribute to your team.

    // With my background in [relevant experience from resume], I believe I would be a strong addition to your organization. The requirements outlined in your job description—particularly [specific requirements]—align closely with my professional experience and skills.

    // Throughout my career, I have:
    // • [Achievement 1 from resume]
    // • [Achievement 2 from resume]
    // • [Achievement 3 from resume]

    // I am particularly excited about [specific aspect of the role/company] and would welcome the opportunity to discuss how my experience can contribute to [Company]'s continued success.

    // I have attached my resume for your review and would be happy to provide any additional information you may need. I am available for an interview at your convenience and can be reached at this email address.

    // Thank you for considering my application. I look forward to the possibility of discussing this opportunity with you.

    // Best regards,
    // [Your Name]`;

    //       setGeneratedEmail(sampleEmail);
    //       setIsLoading(false);
    //   toast.success("Email generated successfully!");
    // }, 2000);
  };

  const isFormValid =
    resume.trim() && jobDescription.trim() && recipientEmail.trim();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Inputs */}
          <div className="space-y-6">
            <div className="glass-panel rounded-2xl p-6 space-y-6">
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-foreground">
                  Input Details
                </h2>
                <p className="text-sm text-muted-foreground">
                  Provide your information to generate a personalized cold email
                </p>
              </div>

              <ResumeInput value={resume} onChange={setResume} />
              <JobDescriptionInput
                value={jobDescription}
                onChange={setJobDescription}
              />
              <RecipientInput
                value={recipientEmail}
                onChange={setRecipientEmail}
              />

              <Button
                onClick={handleGenerate}
                disabled={!isFormValid || isLoading}
                variant="gradient"
                size="lg"
                className="w-full gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="h-4 w-4" />
                    Generate Email
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Right Panel - Editor */}
          <div className="glass-panel rounded-2xl p-6">
            <EmailEditor
              value={generatedEmail}
              onChange={setGeneratedEmail}
              isLoading={isLoading}
              recipientEmail={recipientEmail}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center">
          <p className="text-xs text-muted-foreground">
            Powered by AI • Edit and customize your email before sending
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
