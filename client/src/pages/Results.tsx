import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Copy, AlertCircle } from "lucide-react";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface SearchResult {
  status: string;
  type: string;
  query: string;
  data: Record<string, any>;
}

export default function Results() {
  const [, setLocation] = useLocation();
  const [results, setResults] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedResults = sessionStorage.getItem("searchResults");
    if (storedResults) {
      try {
        const parsed = JSON.parse(storedResults);
        setResults(parsed);
      } catch (error) {
        console.error("Failed to parse results:", error);
        toast.error("Failed to load results");
        setLocation("/");
      }
    } else {
      setLocation("/");
    }
    setLoading(false);
  }, [setLocation]);

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const handleDownloadJSON = () => {
    if (!results) return;
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `breach-rip-results-${results.query}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Results downloaded");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
          <p className="mt-4 text-green-400">Loading results...</p>
        </div>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">No results found</p>
          <Button 
            onClick={() => setLocation("/")}
            className="bg-green-600 hover:bg-green-700 text-black font-bold"
          >
            Back to Search
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Animated background gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-green-950/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="border-b border-green-900/20 backdrop-blur-xl bg-black/40 sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="breach.rip" className="h-8" />
            <span className="font-bold text-xl bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">breach.rip</span>
          </div>
          
          <Button 
            onClick={() => setLocation("/")}
            variant="ghost"
            className="text-green-400 hover:text-green-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Search
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12 relative z-10 max-w-5xl">
        {/* Results Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-900/40 text-green-300">
              {results.type.toUpperCase()}
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-2 text-white">
            Search Results for <span className="text-green-400">{results.query}</span>
          </h1>
          <p className="text-green-200/70">
            Found results from CrowsInt database
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-8">
          <Button 
            onClick={handleDownloadJSON}
            className="bg-green-600 hover:bg-green-700 text-black font-bold flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Download JSON
          </Button>
          <Button 
            onClick={() => handleCopyToClipboard(JSON.stringify(results.data))}
            variant="outline"
            className="border-green-900/50 text-green-400 hover:bg-green-950/30 flex items-center gap-2"
          >
            <Copy className="h-4 w-4" />
            Copy Results
          </Button>
        </div>

        {/* Results Display */}
        <div className="space-y-6">
          {/* CrowsInt Results */}
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-green-600/20 to-green-400/10 rounded-2xl blur-2xl opacity-50" />
            
            {/* Card */}
            <div className="relative bg-black/60 backdrop-blur-xl border border-green-900/30 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-green-400 mb-4">CrowsInt Database Results</h3>
              
              {/* Check if crowsint results have data */}
              {!results.data.crowsint || Object.keys(results.data.crowsint).length === 0 ? (
                <div className="flex items-center gap-4 text-yellow-400">
                  <AlertCircle className="h-6 w-6 flex-shrink-0" />
                  <p>No data found in CrowsInt database for this query.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <pre className="bg-neutral-900/50 border border-green-900/30 rounded-lg p-4 overflow-x-auto max-h-96 overflow-y-auto">
                    <code className="text-green-300 text-sm font-mono">
                      {JSON.stringify(results.data.crowsint, null, 2)}
                    </code>
                  </pre>
                </div>
              )}
            </div>
          </div>

          {/* LeakCheck Results */}
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-purple-400/10 rounded-2xl blur-2xl opacity-50" />
            
            {/* Card */}
            <div className="relative bg-black/60 backdrop-blur-xl border border-purple-900/30 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-purple-400 mb-4">IntelBase LeakCheck Results</h3>
              
              {/* Check if leakcheck results have data */}
              {!results.data.leakcheck || Object.keys(results.data.leakcheck).length === 0 ? (
                <div className="flex items-center gap-4 text-yellow-400">
                  <AlertCircle className="h-6 w-6 flex-shrink-0" />
                  <p>No breach data found in LeakCheck for this query.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <pre className="bg-neutral-900/50 border border-purple-900/30 rounded-lg p-4 overflow-x-auto max-h-96 overflow-y-auto">
                    <code className="text-purple-300 text-sm font-mono">
                      {JSON.stringify(results.data.leakcheck, null, 2)}
                    </code>
                  </pre>
                </div>
              )}
            </div>
          </div>

          {/* Results Summary */}
          <div className="relative bg-black/60 backdrop-blur-xl border border-green-900/30 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-green-400 mb-4">Search Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-green-700/70 text-sm mb-1">Search Type</p>
                <p className="text-white font-semibold capitalize">{results.type}</p>
              </div>
              <div>
                <p className="text-green-700/70 text-sm mb-1">Query</p>
                <p className="text-white font-semibold break-all">{results.query}</p>
              </div>
              <div>
                <p className="text-green-700/70 text-sm mb-1">Status</p>
                <p className="text-green-400 font-semibold">{results.status}</p>
              </div>
              <div>
                <p className="text-green-700/70 text-sm mb-1">Timestamp</p>
                <p className="text-white font-semibold">{new Date().toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 pt-8 border-t border-green-900/20 flex gap-4">
          <Button 
            onClick={() => setLocation("/")}
            className="bg-green-600 hover:bg-green-700 text-black font-bold flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            New Search
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-green-900/20 backdrop-blur-xl bg-black/40 mt-20 relative z-10">
        <div className="container py-8">
          <div className="text-center text-green-700/70 text-sm">
            <p>© 2025 breach.rip. All rights reserved.</p>
            <p className="mt-2">Results are for authorized use only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
