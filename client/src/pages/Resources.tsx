import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight, BookOpen, FileText, Link2, User } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";

type FilterType = "all" | "guides" | "tutorials" | "reference";

interface Resource {
  id: string;
  title: string;
  description: string;
  type: FilterType;
  author: string;
  updated: string;
  icon: React.ReactNode;
  badge: string;
  badgeColor: string;
}

const resources: Resource[] = [
  {
    id: "get-started",
    title: "Get Started with breach.rip",
    description: "Learn the basics of the platform and how to perform your first search",
    type: "guides",
    author: "breach.rip Team",
    updated: "Feb 25, 2025",
    icon: <BookOpen className="h-6 w-6" />,
    badge: "guide",
    badgeColor: "bg-green-900/40 text-green-300",
  },
  {
    id: "how-osint-works",
    title: "How OSINT Works",
    description: "Comprehensive guide to understanding OSINT methodologies and best practices",
    type: "tutorials",
    author: "breach.rip Team",
    updated: "Feb 28, 2025",
    icon: <FileText className="h-6 w-6" />,
    badge: "tutorial",
    badgeColor: "bg-blue-900/40 text-blue-300",
  },
  {
    id: "api-reference",
    title: "API Reference Documentation",
    description: "Complete API documentation for integrating breach.rip into your workflow",
    type: "reference",
    author: "breach.rip Team",
    updated: "Feb 20, 2025",
    icon: <Link2 className="h-6 w-6" />,
    badge: "reference",
    badgeColor: "bg-purple-900/40 text-purple-300",
  },
  {
    id: "data-sources",
    title: "Data Source Specifications",
    description: "Detailed information about each integrated data source and coverage",
    type: "reference",
    author: "breach.rip Team",
    updated: "Feb 18, 2025",
    icon: <FileText className="h-6 w-6" />,
    badge: "reference",
    badgeColor: "bg-purple-900/40 text-purple-300",
  },
  {
    id: "advanced-search",
    title: "Advanced Search Techniques",
    description: "Learn powerful search operators and filtering methods for better results",
    type: "tutorials",
    author: "breach.rip Team",
    updated: "Feb 15, 2025",
    icon: <BookOpen className="h-6 w-6" />,
    badge: "tutorial",
    badgeColor: "bg-blue-900/40 text-blue-300",
  },
  {
    id: "privacy-ethics",
    title: "Privacy and Ethics in OSINT",
    description: "Understanding responsible OSINT practices and legal considerations",
    type: "guides",
    author: "breach.rip Team",
    updated: "Feb 10, 2025",
    icon: <User className="h-6 w-6" />,
    badge: "guide",
    badgeColor: "bg-green-900/40 text-green-300",
  },
];

export default function Resources() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "all" || resource.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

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
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <img src="/logo.png" alt="breach.rip" className="h-8 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xl bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">breach.rip</span>
            </div>
          </Link>
          
          <Link href="/">
            <Button variant="ghost" className="text-green-400 hover:text-green-300 transition-colors">
              ← Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-20 relative z-10">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Documentation & Resources
          </h1>
          <p className="text-lg text-green-200/80 mb-2">
            Guides, tutorials and reference materials for breach.rip.
          </p>
          <p className="text-green-700/70">
            Everything you need to master OSINT research and get the most out of breach.rip.
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-12">
          <div className="relative mb-6">
            <div className="absolute -inset-1 bg-gradient-to-r from-green-600/20 to-green-400/10 rounded-2xl blur-2xl opacity-50" />
            <div className="relative bg-black/60 backdrop-blur-xl border border-green-900/30 rounded-2xl p-6">
              {/* Search Bar */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="flex-1 relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-green-500 group-focus-within:text-green-400 transition-colors" />
                  <Input
                    type="text"
                    placeholder="Search resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-12 bg-black/50 border border-green-900/40 text-green-100 placeholder:text-green-900 focus:border-green-500 focus:ring-2 focus:ring-green-500/50 rounded-lg transition-all"
                  />
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-3">
                {(["all", "guides", "tutorials", "reference"] as const).map((filter) => (
                  <Button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-lg transition-all duration-300 font-medium px-4 py-2 text-sm capitalize ${
                      activeFilter === filter
                        ? "bg-green-600 hover:bg-green-700 text-black shadow-lg shadow-green-600/40 border border-green-500/50"
                        : "bg-neutral-800/50 border border-neutral-700/50 text-green-400 hover:bg-neutral-700/50 hover:text-green-300 hover:border-neutral-600/50"
                    }`}
                  >
                    {filter === "all" ? "All" : filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredResources.map((resource) => (
            <div key={resource.id} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600/10 to-green-400/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
              <div className="relative bg-black/40 border border-green-900/20 rounded-2xl p-6 hover:border-green-900/40 transition-all h-full flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-green-950/50 rounded-lg text-green-400">
                    {resource.icon}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${resource.badgeColor}`}>
                    {resource.badge}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                  {resource.title}
                </h3>
                <p className="text-green-200/70 text-sm mb-4 flex-grow">
                  {resource.description}
                </p>

                {/* Meta */}
                <div className="space-y-2 mb-4 text-xs text-green-700/70">
                  <div className="flex items-center gap-2">
                    <User className="h-3 w-3" />
                    <span>Author: {resource.author}</span>
                  </div>
                  <div>Updated: {resource.updated}</div>
                </div>

                {/* CTA Button */}
                <Link href={`/docs/${resource.id}`}>
                  <Button
                    className="w-full bg-black/40 border border-green-900/30 text-green-400 hover:bg-green-950/40 hover:text-green-300 hover:border-green-900/60 rounded-lg py-2 transition-all flex items-center justify-center gap-2"
                  >
                    <FileText className="h-4 w-4" />
                    Read Documentation
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <p className="text-green-700/70 text-lg">No resources found matching your search.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-green-900/20 backdrop-blur-xl bg-black/40 mt-20 relative z-10">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/logo.png" alt="breach.rip" className="h-6" />
                <span className="font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">breach.rip</span>
              </div>
              <p className="text-green-700 text-sm">Advanced OSINT intelligence platform for security professionals.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-green-600">
                <li><Link href="/documentation" className="hover:text-green-400 transition-colors">API Docs</Link></li>
                <li><Link href="/resources" className="hover:text-green-400 transition-colors">Guides</Link></li>
                <li><Link href="/tos" className="hover:text-green-400 transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-green-900/20 pt-8">
            <p className="text-green-700 text-sm text-center">© 2025 breach.rip. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
