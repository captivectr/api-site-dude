import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText } from "lucide-react";
import { useParams } from "wouter";
import { Link } from "wouter";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface DocContent {
  id: string;
  title: string;
  description: string;
  author: string;
  updated: string;
  type: string;
  badge: string;
  content: string;
}

export default function Documentation() {
  const { docId } = useParams<{ docId: string }>();
  const [doc, setDoc] = useState<DocContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDoc = async () => {
      try {
        const response = await fetch("/docs.json");
        const docs = await response.json();
        const foundDoc = docs[docId];
        if (foundDoc) {
          setDoc(foundDoc);
        } else {
          toast.error("Documentation not found");
        }
      } catch (error) {
        console.error("Error loading docs:", error);
        toast.error("Failed to load documentation");
      } finally {
        setLoading(false);
      }
    };

    if (docId) {
      loadDoc();
    }
  }, [docId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
          <p className="mt-4 text-green-400">Loading documentation...</p>
        </div>
      </div>
    );
  }

  if (!doc) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">Documentation not found</p>
          <Link href="/resources">
            <Button className="bg-green-600 hover:bg-green-700 text-black font-bold">
              Back to Resources
            </Button>
          </Link>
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
          
          <Link href="/resources">
            <Button variant="ghost" className="text-green-400 hover:text-green-300 transition-colors">
              ← Back to Resources
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12 relative z-10 max-w-4xl">
        {/* Doc Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-900/40 text-green-300">
              {doc.badge}
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4 text-white">{doc.title}</h1>
          <p className="text-lg text-green-400/90 mb-4">{doc.description}</p>
          <div className="flex flex-col sm:flex-row gap-4 text-sm text-green-500/80">
            <div>Author: {doc.author}</div>
            <div>Updated: {doc.updated}</div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-green-900/20 via-green-900/50 to-green-900/20 my-8" />

        {/* Doc Content */}
        <div className="prose prose-invert max-w-none">
          <div className="space-y-6 text-green-300/90">
            {doc.content.split("\n\n").map((paragraph, idx) => {
              // Handle headers
              if (paragraph.startsWith("# ")) {
                return (
                  <h2 key={idx} className="text-3xl font-bold text-white mt-8 mb-4">
                    {paragraph.replace("# ", "")}
                  </h2>
                );
              }
              if (paragraph.startsWith("## ")) {
                return (
                  <h3 key={idx} className="text-2xl font-bold text-green-300 mt-6 mb-3">
                    {paragraph.replace("## ", "")}
                  </h3>
                );
              }
              if (paragraph.startsWith("### ")) {
                return (
                  <h4 key={idx} className="text-xl font-bold text-green-400 mt-4 mb-2">
                    {paragraph.replace("### ", "")}
                  </h4>
                );
              }

              // Handle lists
              if (paragraph.startsWith("- ")) {
                const items = paragraph.split("\n").filter(line => line.startsWith("- "));
                return (
                  <ul key={idx} className="list-disc list-inside space-y-2 ml-4">
                    {items.map((item, i) => (
                      <li key={i} className="text-green-300/90">
                        {item.replace("- ", "")}
                      </li>
                    ))}
                  </ul>
                );
              }

              // Handle code blocks
              if (paragraph.startsWith("```")) {
                const codeContent = paragraph
                  .split("\n")
                  .slice(1, -1)
                  .join("\n");
                return (
                  <pre key={idx} className="bg-black border border-green-900/30 rounded-lg p-4 overflow-x-auto">
                    <code className="text-green-400 text-sm font-mono">{codeContent}</code>
                  </pre>
                );
              }

              // Handle blockquotes
              if (paragraph.startsWith("> ")) {
                return (
                  <blockquote key={idx} className="border-l-4 border-green-500 pl-4 italic text-green-400/80">
                    {paragraph.replace("> ", "")}
                  </blockquote>
                );
              }

              // Regular paragraphs
              return (
                <p key={idx} className="text-green-300/90 leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 pt-8 border-t border-green-900/20 flex gap-4">
          <Link href="/resources">
            <Button className="bg-green-600 hover:bg-green-700 text-black font-bold flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Resources
            </Button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-green-900/20 backdrop-blur-xl bg-black/40 mt-20 relative z-10">
        <div className="container py-8">
          <div className="text-center text-green-500/80 text-sm">
            <p>© 2025 breach.rip. All rights reserved.</p>
            <p className="mt-2">For support, contact us at support@breach.rip</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
