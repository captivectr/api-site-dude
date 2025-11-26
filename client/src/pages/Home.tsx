import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Settings, Search, ArrowRight, Shield, Zap, Target, BookOpen, Loader2, ShoppingCart, HeadphonesIcon } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";
import FingerprintJS from "@fingerprintjs/fingerprintjs";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import PurchaseDialog from "@/components/PurchaseDialog";
import SupportDialog from "@/components/SupportDialog";

export default function Home() {
  const [searchType, setSearchType] = useState<string>("username");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [fingerprint, setFingerprint] = useState<string>("");
  const [captchaToken, setCaptchaToken] = useState<string>("");
  const captchaRef = useRef<HCaptcha>(null);
  const [purchaseDialogOpen, setPurchaseDialogOpen] = useState(false);
  const [supportDialogOpen, setSupportDialogOpen] = useState(false);

  const searchTypes = [
    { value: "username", label: "Username" },
    { value: "email", label: "Email" },
    { value: "ip", label: "IP Address" },
    { value: "phone", label: "Phone Number" },
    { value: "password", label: "Password" },
  ];

  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();

  // Initialize fingerprint on mount
  useEffect(() => {
    const initFingerprint = async () => {
      try {
        const fp = await FingerprintJS.load();
        const result = await fp.get();
        setFingerprint(result.visitorId);
      } catch (error) {
        console.error("Failed to initialize fingerprint:", error);
        toast.error("Failed to initialize security check");
      }
    };
    initFingerprint();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchQuery.trim()) {
      toast.error("Please enter a search query");
      return;
    }

    if (!fingerprint) {
      toast.error("Security check not initialized. Please refresh the page.");
      return;
    }

    if (!captchaToken) {
      toast.error("Please complete the captcha verification");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/home-search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: searchQuery.trim(),
          type: searchType,
          fingerprint: fingerprint,
          captchaToken: captchaToken,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          toast.error(data.message || "Rate limit exceeded. Please try again later.");
        } else if (response.status === 403) {
          toast.error(data.message || "Captcha verification failed");
          // Reset captcha
          captchaRef.current?.resetCaptcha();
          setCaptchaToken("");
        } else {
          toast.error(data.message || "Failed to perform search");
        }
        return;
      }

      toast.success(`Found results for ${searchQuery}`);
      // Store search results and navigate to results page
      sessionStorage.setItem("searchResults", JSON.stringify(data));
      setLocation("/results");
      
      // Reset captcha for next search
      captchaRef.current?.resetCaptcha();
      setCaptchaToken("");
    } catch (error) {
      console.error("Search error:", error);
      toast.error("Failed to perform search. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCaptchaVerify = (token: string) => {
    setCaptchaToken(token);
  };

  const handleCaptchaExpire = () => {
    setCaptchaToken("");
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Animated background gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-green-950/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
      </div>

      {/* Anime Girl Illustration - Right Side */}
      <div className="fixed bottom-0 right-0 z-0 pointer-events-none">
        <img 
          src="/anime-girl.png" 
          alt="anime girl" 
          className="h-96 w-auto object-contain opacity-90"
        />
      </div>

      {/* Header */}
      <header className="border-b border-green-900/20 backdrop-blur-xl bg-black/40 sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <img src="/logo.png" alt="breach.rip" className="h-8 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xl bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">breach.rip</span>
            </div>
          </Link>
          
          <div className="flex items-center gap-3">
            <Button
              onClick={() => setPurchaseDialogOpen(true)}
              className="bg-green-600 hover:bg-green-700 text-black font-semibold rounded-lg shadow-lg shadow-green-600/30 hover:shadow-green-600/50 transition-all"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Purchase
            </Button>
            
            <Button
              onClick={() => setSupportDialogOpen(true)}
              variant="ghost"
              className="text-green-400 hover:text-green-300 hover:bg-green-950/30 transition-colors"
            >
              <HeadphonesIcon className="h-4 w-4 mr-2" />
              Support
            </Button>
            
            <DropdownMenu open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon"
                className="relative group text-green-400 hover:text-green-300 transition-all duration-300"
              >
                <div className="absolute -inset-2 bg-gradient-to-r from-green-600/30 to-green-400/20 rounded-full blur opacity-0 group-hover:opacity-100 transition duration-300" />
                <Settings 
                  className={`h-5 w-5 transition-transform duration-500 relative z-10 ${
                    isSettingsOpen ? 'rotate-90' : ''
                  }`} 
                />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="end" 
              className="w-56 bg-gradient-to-br from-neutral-900/98 to-neutral-950/98 border border-green-900/50 backdrop-blur-xl rounded-2xl shadow-2xl shadow-green-950/50 mt-2 p-2"
            >
              <div className="px-3 py-2 mb-2">
                <p className="text-xs font-semibold text-green-400 uppercase tracking-wider">Settings</p>
              </div>
              <DropdownMenuItem asChild>
                <Link href="/documentation" className="text-green-300 hover:text-green-200 focus:bg-green-950/50 focus:text-green-200 cursor-pointer rounded-lg transition-all px-3 py-2.5 flex items-center gap-2 group">
                  <BookOpen className="h-4 w-4 group-hover:scale-110 transition-transform" />
                  <span>API Documentation</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Dialogs */}
      <PurchaseDialog open={purchaseDialogOpen} onOpenChange={setPurchaseDialogOpen} />
      <SupportDialog open={supportDialogOpen} onOpenChange={setSupportDialogOpen} />

      {/* Main Content - Right Side */}
      <main className="container py-20 md:py-32 relative z-10 ml-auto max-w-3xl">
        {/* Main Hero */}
        <div className="text-center md:text-left mb-16">
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Uncover Intelligence
            <br />
            <span className="bg-gradient-to-r from-green-400 via-green-500 to-green-600 bg-clip-text text-transparent">
              In Seconds
            </span>
          </h1>
          
          <p className="text-xl text-green-200/70 mb-12 max-w-2xl leading-relaxed">
            Find what you need. Fast, accurate, and reliable. No BS, just results.
          </p>
        </div>

        {/* Search Interface - Premium Card */}
        <div className="mb-20">
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-green-600/20 to-green-400/10 rounded-3xl blur-2xl opacity-50" />
            
            {/* Card */}
            <div className="relative bg-black/60 backdrop-blur-xl border border-green-900/30 rounded-3xl p-8 shadow-2xl">
              {/* Search Type Selector - Horizontal Scroll */}
              <div className="mb-8">
                <p className="text-xs font-semibold text-green-400 uppercase tracking-wider mb-3">Search Type</p>
                <div className="flex flex-wrap gap-3">
                  {searchTypes.map((type) => (
                    <Button
                      key={type.value}
                      onClick={() => setSearchType(type.value)}
                      className={`rounded-lg transition-all duration-300 font-medium px-4 py-2 text-sm ${
                        searchType === type.value
                          ? "bg-green-600 hover:bg-green-700 text-black shadow-lg shadow-green-600/40 border border-green-500/50"
                          : "bg-neutral-800/50 border border-neutral-700/50 text-green-400 hover:bg-neutral-700/50 hover:text-green-300 hover:border-neutral-600/50"
                      }`}
                    >
                      {type.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Search Form */}
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-green-500 group-focus-within:text-green-400 transition-colors" />
                    <Input
                      type="text"
                      placeholder={`Enter ${searchTypes.find(t => t.value === searchType)?.label.toLowerCase()}...`}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-14 bg-black/50 border border-green-900/40 text-green-100 placeholder:text-green-900 focus:border-green-500 focus:ring-2 focus:ring-green-500/50 rounded-xl transition-all"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    size="lg"
                    disabled={isLoading || !captchaToken}
                    className="h-12 px-6 bg-green-600 hover:bg-green-700 text-black font-semibold rounded-lg shadow-lg shadow-green-600/30 hover:shadow-green-600/50 transition-all whitespace-nowrap border border-green-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Searching...
                      </>
                    ) : (
                      <>
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </>
                    )}
                  </Button>
                </div>

                {/* hCaptcha */}
                <div className="flex justify-center">
                  <HCaptcha
                    ref={captchaRef}
                    sitekey="26345062-42ae-4d96-9c90-f2587dce4236"
                    onVerify={handleCaptchaVerify}
                    onExpire={handleCaptchaExpire}
                    theme="dark"
                  />
                </div>

                <p className="text-xs text-green-700/60">
                  Real-time data • Verified sources • Instant results
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600/10 to-green-400/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
            <div className="relative bg-black/40 border border-green-900/20 rounded-2xl p-6 hover:border-green-900/40 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-950/50 rounded-lg">
                  <Zap className="h-6 w-6 text-green-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Lightning Fast</h3>
              </div>
              <p className="text-green-200/70 text-sm">
                Get results in milliseconds. Our distributed infrastructure ensures instant data retrieval.
              </p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600/10 to-green-400/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
            <div className="relative bg-black/40 border border-green-900/20 rounded-2xl p-6 hover:border-green-900/40 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-950/50 rounded-lg">
                  <Shield className="h-6 w-6 text-green-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Enterprise Secure</h3>
              </div>
              <p className="text-green-200/70 text-sm">
                Military-grade encryption. Zero data retention. Your privacy is our priority.
              </p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600/10 to-green-400/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
            <div className="relative bg-black/40 border border-green-900/20 rounded-2xl p-6 hover:border-green-900/40 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-950/50 rounded-lg">
                  <Target className="h-6 w-6 text-green-400" />
                </div>
                <h3 className="text-lg font-bold text-white">100% Accurate</h3>
              </div>
              <p className="text-green-200/70 text-sm">
                Zero false positives. Our validation algorithms ensure every result is verified.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-black/40 border border-green-900/20 rounded-2xl p-12 backdrop-blur-sm">
          <h2 className="text-3xl font-bold mb-4">Ready to Investigate?</h2>
          <p className="text-green-200/80 mb-8">
            Join security professionals, investigators, and analysts who trust breach.rip.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/">
              <Button 
                className="bg-green-600 hover:bg-green-700 text-black font-bold rounded-lg shadow-lg shadow-green-600/30 px-8 py-3 text-base border border-green-500/30"
              >
                Get Started
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link href="/documentation">
              <Button 
                variant="outline"
                className="border border-green-900/30 text-green-400 hover:bg-neutral-800/50 rounded-lg px-8 py-3 text-base"
              >
                API Documentation
              </Button>
            </Link>
          </div>
        </div>
      </main>

    </div>
  );
}
