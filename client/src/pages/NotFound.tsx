import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  const handleGoHome = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative flex items-center justify-center">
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

      {/* 404 Content */}
      <div className="container max-w-2xl relative z-10 text-center px-4">
        <div className="mb-8">
          <h1 className="text-9xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent mb-4">
            404
          </h1>
          <h2 className="text-4xl font-bold text-white mb-4">
            Page Not Found
          </h2>
          <p className="text-lg text-green-200/80 mb-8">
            Sorry, the page you are looking for doesn't exist.
            <br />
            It may have been moved or deleted.
          </p>
        </div>

        {/* Go Back Button */}
        <Button
          onClick={handleGoHome}
          className="bg-green-600 hover:bg-green-700 text-black font-bold px-8 py-3 rounded-lg transition-all duration-300 shadow-lg shadow-green-600/30 flex items-center gap-2 mx-auto"
        >
          <ArrowLeft className="h-5 w-5" />
          Go Back
        </Button>
      </div>
    </div>
  );
}
