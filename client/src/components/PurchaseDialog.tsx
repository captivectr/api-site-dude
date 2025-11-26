import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useRef } from "react";
import { toast } from "sonner";
import { TokenBTC, TokenLTC, TokenETH } from "@web3icons/react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { Check, ChevronRight } from "lucide-react";

interface PurchaseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Plan = "monthly" | "yearly";
type PaymentMethod = "btc" | "ltc" | "eth";

const plans = {
  monthly: { gbp: "£15", usd: "$20" },
  yearly: { gbp: "£60", usd: "$80" },
};

const cryptoAddresses = {
  btc: "bc1qrlkp7s48rzpfjsy8ag4yce5cfw0jsvl05448y9",
  ltc: "LN3R9MwmzK8XxxszajzDiEcRszfttwv1e9",
  eth: "0xD48350B1d4f00786025d22a3E944e8A2B72Dbb53",
};

const cryptoPrices = {
  monthly: {
    btc: "0.00022 BTC",
    ltc: "0.23 LTC",
    eth: "0.0066 ETH",
  },
  yearly: {
    btc: "0.00088 BTC",
    ltc: "0.92 LTC",
    eth: "0.0261 ETH",
  },
};

export default function PurchaseDialog({ open, onOpenChange }: PurchaseDialogProps) {
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null);
  const [txid, setTxid] = useState("");
  const [email, setEmail] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const captchaRef = useRef<HCaptcha>(null);

  const resetDialog = () => {
    setStep(1);
    setSelectedPlan(null);
    setSelectedPayment(null);
    setTxid("");
    setEmail("");
    setCaptchaToken("");
    setIsSubmitting(false);
  };

  const handleClose = () => {
    resetDialog();
    onOpenChange(false);
  };

  const handleNext = () => {
    if (step === 1 && !selectedPlan) {
      toast.error("Please select a plan");
      return;
    }
    if (step === 2 && !selectedPayment) {
      toast.error("Please select a payment method");
      return;
    }
    if (step === 4 && !txid.trim()) {
      toast.error("Please enter a transaction ID");
      return;
    }
    if (step === 5 && !email.trim()) {
      toast.error("Please enter your email");
      return;
    }
    if (step === 6 && !captchaToken) {
      toast.error("Please complete the captcha");
      return;
    }
    
    if (step < 6) {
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
      const webhookData = {
        embeds: [{
          title: "🛒 New Purchase",
          color: 0x00ff00,
          fields: [
            { name: "Plan", value: selectedPlan === "monthly" ? "Monthly" : "Yearly", inline: true },
            { name: "Price", value: `${plans[selectedPlan!].gbp} / ${plans[selectedPlan!].usd}`, inline: true },
            { name: "Payment Method", value: selectedPayment?.toUpperCase(), inline: true },
            { name: "Crypto Amount", value: cryptoPrices[selectedPlan!][selectedPayment!], inline: true },
            { name: "Transaction ID", value: txid, inline: false },
            { name: "Email", value: email, inline: false },
          ],
          timestamp: new Date().toISOString(),
        }],
      };

      const response = await fetch(
        "https://discord.com/api/webhooks/1443344826694369334/VzXgSGe_UlVx8QZxuptRZ_jnOpwxCv4ICphbG9Bc-ExlcYS-kqRubkCRjMR-DnWpyW1H",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(webhookData),
        }
      );

      if (response.ok) {
        toast.success("Purchase request submitted successfully!");
        handleClose();
      } else {
        toast.error("Failed to submit purchase request");
      }
    } catch (error) {
      console.error("Error submitting purchase:", error);
      toast.error("Failed to submit purchase request");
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
            {step === 1 && "Please Pick a Plan"}
            {step === 2 && "Select Payment Method"}
            {step === 3 && "Payment Details"}
            {step === 4 && "Enter Transaction ID"}
            {step === 5 && "Enter Email"}
            {step === 6 && "Verify & Submit"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Step 1: Plan Selection */}
          {step === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => setSelectedPlan("monthly")}
                className={`p-6 rounded-xl border-2 transition-all ${
                  selectedPlan === "monthly"
                    ? "border-green-500 bg-green-950/30"
                    : "border-green-900/30 bg-black/40 hover:border-green-700"
                }`}
              >
                <div className="text-center">
                  <h3 className="text-xl font-bold text-green-400 mb-2">Monthly</h3>
                  <div className="text-3xl font-bold text-white mb-1">£15 / $20</div>
                  <p className="text-sm text-green-600">per month</p>
                  {selectedPlan === "monthly" && (
                    <Check className="h-6 w-6 text-green-400 mx-auto mt-3" />
                  )}
                </div>
              </button>

              <button
                onClick={() => setSelectedPlan("yearly")}
                className={`p-6 rounded-xl border-2 transition-all ${
                  selectedPlan === "yearly"
                    ? "border-green-500 bg-green-950/30"
                    : "border-green-900/30 bg-black/40 hover:border-green-700"
                }`}
              >
                <div className="text-center">
                  <h3 className="text-xl font-bold text-green-400 mb-2">Yearly</h3>
                  <div className="text-3xl font-bold text-white mb-1">£60 / $80</div>
                  <p className="text-sm text-green-600">per year</p>
                  {selectedPlan === "yearly" && (
                    <Check className="h-6 w-6 text-green-400 mx-auto mt-3" />
                  )}
                </div>
              </button>
            </div>
          )}

          {/* Step 2: Payment Method */}
          {step === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => setSelectedPayment("btc")}
                className={`p-6 rounded-xl border-2 transition-all ${
                  selectedPayment === "btc"
                    ? "border-green-500 bg-green-950/30"
                    : "border-green-900/30 bg-black/40 hover:border-green-700"
                }`}
              >
                <div className="text-center">
                  <TokenBTC className="h-16 w-16 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-white">Bitcoin</h3>
                  <p className="text-sm text-green-600">BTC</p>
                  {selectedPayment === "btc" && (
                    <Check className="h-6 w-6 text-green-400 mx-auto mt-3" />
                  )}
                </div>
              </button>

              <button
                onClick={() => setSelectedPayment("ltc")}
                className={`p-6 rounded-xl border-2 transition-all ${
                  selectedPayment === "ltc"
                    ? "border-green-500 bg-green-950/30"
                    : "border-green-900/30 bg-black/40 hover:border-green-700"
                }`}
              >
                <div className="text-center">
                  <TokenLTC className="h-16 w-16 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-white">Litecoin</h3>
                  <p className="text-sm text-green-600">LTC</p>
                  {selectedPayment === "ltc" && (
                    <Check className="h-6 w-6 text-green-400 mx-auto mt-3" />
                  )}
                </div>
              </button>

              <button
                onClick={() => setSelectedPayment("eth")}
                className={`p-6 rounded-xl border-2 transition-all ${
                  selectedPayment === "eth"
                    ? "border-green-500 bg-green-950/30"
                    : "border-green-900/30 bg-black/40 hover:border-green-700"
                }`}
              >
                <div className="text-center">
                  <TokenETH className="h-16 w-16 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-white">Ethereum</h3>
                  <p className="text-sm text-green-600">ETH</p>
                  {selectedPayment === "eth" && (
                    <Check className="h-6 w-6 text-green-400 mx-auto mt-3" />
                  )}
                </div>
              </button>
            </div>
          )}

          {/* Step 3: Payment Details */}
          {step === 3 && selectedPayment && selectedPlan && (
            <div className="space-y-4">
              <div className="bg-green-950/20 border border-green-900/30 rounded-lg p-6">
                <h3 className="text-lg font-bold text-green-400 mb-4">Payment Information</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-green-600 mb-1">Amount to Send</p>
                    <p className="text-2xl font-bold text-white">
                      {cryptoPrices[selectedPlan][selectedPayment]}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-green-600 mb-1">Send to Address</p>
                    <div className="bg-black/50 border border-green-900/30 rounded p-3">
                      <code className="text-green-400 text-sm break-all">
                        {cryptoAddresses[selectedPayment]}
                      </code>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-green-700/70 text-center">
                Please send the exact amount to the address above, then click Next
              </p>
            </div>
          )}

          {/* Step 4: Transaction ID */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-green-400 mb-2">
                  Transaction ID <span className="text-red-400">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="Enter your transaction ID"
                  value={txid}
                  onChange={(e) => setTxid(e.target.value)}
                  className="bg-black/50 border-green-900/40 text-green-100 placeholder:text-green-900"
                />
              </div>
            </div>
          )}

          {/* Step 5: Email */}
          {step === 5 && (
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

          {/* Step 6: Captcha */}
          {step === 6 && (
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
            onClick={step === 6 ? handleSubmit : handleNext}
            disabled={isSubmitting}
            className="bg-green-600 hover:bg-green-700 text-black font-semibold"
          >
            {isSubmitting ? "Sending..." : step === 6 ? "Send" : "Next"}
            {!isSubmitting && step < 6 && <ChevronRight className="h-4 w-4 ml-1" />}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}