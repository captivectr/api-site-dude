import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useRef } from "react";
import { toast } from "sonner";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { ChevronRight, Shield, HelpCircle } from "lucide-react";

interface SupportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type SupportType = "blacklist" | "general";

export default function SupportDialog({ open, onOpenChange }: SupportDialogProps) {
  const [step, setStep] = useState(1);
  const [supportType, setSupportType] = useState<SupportType | null>(null);
  const [query, setQuery] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const captchaRef = useRef<HCaptcha>(null);

  const resetDialog = () => {
    setStep(1);
    setSupportType(null);
    setQuery("");
    setDescription("");
    setEmail("");
    setCaptchaToken("");
    setIsSubmitting(false);
  };

  const handleClose = () => {
    resetDialog();
    onOpenChange(false);
  };

  const handleNext = () => {
    if (step === 1 && !supportType) {
      toast.error("Please select a support type");
      return;
    }
    if (step === 2 && supportType === "blacklist" && !query.trim()) {
      toast.error("Please enter the query to blacklist");
      return;
    }
    if (step === 2 && supportType === "general" && !description.trim()) {
      toast.error("Please enter a description");
      return;
    }
    if (step === 3 && !email.trim()) {
      toast.error("Please enter your email");
      return;
    }
    if (step === 4 && !captchaToken) {
      toast.error("Please complete the captcha");
      return;
    }
    
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleSubmit = async () => {
    if (!captchaToken) {
      toast.error("Please complete the captcha");
      return;
    }

    setIsSubmitting(true);
    try {
      let webhookUrl = "";
      let webhookData: any = {};

      if (supportType === "blacklist") {
        webhookUrl = "https://discord.com/api/webhooks/1443345408662179940/L8_xyjd3_-Gbv25s7Lacuif5KAn3SkNPGZPmpB-CEQZRf-Ws6-Am6Ii_8GhwRKqDXjSK";
        webhookData = {
          embeds: [{
            title: "🛡️ Blacklist Request",
            color: 0xff0000,
            fields: [
              { name: "Query to Blacklist", value: query, inline: false },
              { name: "Email", value: email, inline: false },
            ],
            timestamp: new Date().toISOString(),
          }],
        };
      } else {
        webhookUrl = "https://discord.com/api/webhooks/1443345793489830169/FdC3X_-al2DRBNki0HKZU-XOJiX4KxPBpcCC5irtYZs2dyMC1FfwXfwe5CW6xiJgBrMb";
        webhookData = {
          embeds: [{
            title: "💬 General Support Request",
            color: 0x0099ff,
            fields: [
              { name: "Description", value: description, inline: false },
              { name: "Email", value: email, inline: false },
            ],
            timestamp: new Date().toISOString(),
          }],
        };
      }

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(webhookData),
      });

      if (response.ok) {
        toast.success("Support request submitted successfully!");
        handleClose();
      } else {
        toast.error("Failed to submit support request");
      }
    } catch (error) {
      console.error("Error submitting support request:", error);
      toast.error("Failed to submit support request");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCaptchaVerify = (token: string) => {
    setCaptchaToken(token);
  };

  const handleCaptchaExpire = () => {
    setCaptchaToken("");
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-black/95 border border-green-900/30 text-white max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-green-400">
            {step === 1 && "Support"}
            {step === 2 && (supportType === "blacklist" ? "Enter Query to Blacklist" : "Enter Description")}
            {step === 3 && "Enter Email"}
            {step === 4 && "Verify & Submit"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Step 1: Support Type Selection */}
          {step === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => setSupportType("blacklist")}
                className={`p-6 rounded-xl border-2 transition-all ${
                  supportType === "blacklist"
                    ? "border-green-500 bg-green-950/30"
                    : "border-green-900/30 bg-black/40 hover:border-green-700"
                }`}
              >
                <div className="text-center">
                  <Shield className="h-12 w-12 text-green-400 mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-white mb-2">Blacklist Support</h3>
                  <p className="text-sm text-green-600">Request to blacklist a query</p>
                </div>
              </button>

              <button
                onClick={() => setSupportType("general")}
                className={`p-6 rounded-xl border-2 transition-all ${
                  supportType === "general"
                    ? "border-green-500 bg-green-950/30"
                    : "border-green-900/30 bg-black/40 hover:border-green-700"
                }`}
              >
                <div className="text-center">
                  <HelpCircle className="h-12 w-12 text-green-400 mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-white mb-2">General Support</h3>
                  <p className="text-sm text-green-600">Get help with any issue</p>
                </div>
              </button>
            </div>
          )}

          {/* Step 2: Query/Description */}
          {step === 2 && supportType === "blacklist" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-green-400 mb-2">
                  Query to Blacklist <span className="text-red-400">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="Enter the query you want blacklisted"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="bg-black/50 border-green-900/40 text-green-100 placeholder:text-green-900"
                />
              </div>
            </div>
          )}

          {step === 2 && supportType === "general" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-green-400 mb-2">
                  Description <span className="text-red-400">*</span>
                </label>
                <Textarea
                  placeholder="Describe your issue or question"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="bg-black/50 border-green-900/40 text-green-100 placeholder:text-green-900 min-h-[120px]"
                />
              </div>
            </div>
          )}

          {/* Step 3: Email */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-green-400 mb-2">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/50 border-green-900/40 text-green-100 placeholder:text-green-900"
                />
              </div>
            </div>
          )}

          {/* Step 4: Captcha */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="flex justify-center">
                <HCaptcha
                  ref={captchaRef}
                  sitekey="26345062-42ae-4d96-9c90-f2587dce4236"
                  onVerify={handleCaptchaVerify}
                  onExpire={handleCaptchaExpire}
                  theme="dark"
                />
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-4 border-t border-green-900/30">
          <Button
            onClick={handleClose}
            variant="ghost"
            className="text-green-400 hover:text-green-300"
          >
            Cancel
          </Button>
          <Button
            onClick={step === 4 ? handleSubmit : handleNext}
            disabled={isSubmitting}
            className="bg-green-600 hover:bg-green-700 text-black font-semibold"
          >
            {isSubmitting ? "Sending..." : step === 4 ? "Send" : "Next"}
            {!isSubmitting && step < 4 && <ChevronRight className="h-4 w-4 ml-1" />}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}