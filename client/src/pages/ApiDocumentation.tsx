import { Button } from "@/components/ui/button";
import { Copy, ArrowLeft, Check, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ApiDocumentation() {
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // Internal API endpoints
  const internalEndpoints = [
    {
      id: "crowsint",
      title: "CrowsInt - Main Database Search",
      description: "Search the CrowsInt breach database by username, email, IP, password, or UUID",
      endpoint: "/api/crowsint",
      curl: `curl -X POST "https://www.breach.rip/api/crowsint" \\
  -H "Content-Type: application/json" \\
  -d '{"query": "johndoe", "type": "username"}'`,
      params: [
        { name: "query", type: "string", required: true, description: "The search query" },
        { name: "type", type: "string", required: true, description: "Search type: username, email, ip, password, uuid" },
      ],
    },
    {
      id: "crowsint-social",
      title: "CrowsInt - Social Media Search",
      description: "Search for social media profiles across multiple platforms",
      endpoint: "/api/crowsint/social",
      curl: `curl -X POST "https://www.breach.rip/api/crowsint/social" \\
  -H "Content-Type: application/json" \\
  -d '{"username": "johndoe"}'`,
      params: [
        { name: "username", type: "string", required: true, description: "Username to search for" },
      ],
    },
    {
      id: "leakcheck",
      title: "IntelBase - LeakCheck",
      description: "Check if data has been compromised in breaches using IntelBase API",
      endpoint: "/api/leakcheck",
      curl: `curl -X POST "https://www.breach.rip/api/leakcheck" \\
  -H "Content-Type: application/json" \\
  -d '{"query": "test@example.com", "query_type": "auto"}'`,
      params: [
        { name: "query", type: "string", required: true, description: "Email, username, or other identifier to check" },
        { name: "query_type", type: "string", required: false, description: "Type of query (default: auto)" },
      ],
    },
    {
      id: "health",
      title: "Health Check",
      description: "Check if the API server is running",
      endpoint: "/api/health",
      curl: `curl "https://www.breach.rip/api/health"`,
      params: [],
    },
  ];

  // BreachHub API categories
  const breachHubCategories = [
    {
      name: "Core Services",
      endpoints: [
        {
          id: "snusbase",
          title: "Snusbase",
          description: "Comprehensive database search with advanced filtering capabilities",
          endpoint: "/api/breachhub/snusbase",
          params: [
            { name: "query", type: "string", required: true, description: "Search term (email, username, etc.)" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/snusbase?query=example@email.com"`,
        },
        {
          id: "leakosint",
          title: "LeakOsint",
          description: "OSINT search for leaked information across multiple sources",
          endpoint: "/api/breachhub/leakosint",
          params: [
            { name: "query", type: "string", required: true, description: "Search term" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/leakosint?query=example@email.com"`,
        },
        {
          id: "hudsonrock",
          title: "HudsonRock",
          description: "Cybercrime database of millions of machines compromised by global Infostealer campaigns",
          endpoint: "/api/breachhub/hudsonrock",
          params: [
            { name: "email", type: "string", required: true, description: "Email to query" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/hudsonrock?email=example@email.com"`,
        },
      ],
    },
    {
      name: "SEON Intelligence",
      endpoints: [
        {
          id: "seon-email",
          title: "SEON Email",
          description: "Email analysis and verification with digital footprint analysis",
          endpoint: "/api/breachhub/seon/email",
          params: [
            { name: "email", type: "string", required: true, description: "Email address to query" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/seon/email?email=target@example.com"`,
        },
        {
          id: "seon-phone",
          title: "SEON Phone",
          description: "Phone number analysis and intelligence",
          endpoint: "/api/breachhub/seon/phone",
          params: [
            { name: "phone", type: "string", required: true, description: "Phone number to query" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/seon/phone?phone=+1234567890"`,
        },
      ],
    },
    {
      name: "Oathnet Services",
      endpoints: [
        {
          id: "oathnet-breach",
          title: "Oathnet Breach",
          description: "General data breach search",
          endpoint: "/api/breachhub/oathnet/breach",
          params: [
            { name: "query", type: "string", required: true, description: "Search term" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/oathnet/breach?query=example@email.com"`,
        },
        {
          id: "oathnet-stealer",
          title: "Oathnet Stealer",
          description: "Stealer logs search by email/domain",
          endpoint: "/api/breachhub/oathnet/stealer",
          params: [
            { name: "query", type: "string", required: true, description: "Email or domain" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/oathnet/stealer?query=example.com"`,
        },
        {
          id: "oathnet-discord",
          title: "Oathnet Discord to Roblox",
          description: "Link Discord ID to Roblox account",
          endpoint: "/api/breachhub/oathnet/discordtoroblox",
          params: [
            { name: "discord_id", type: "string", required: true, description: "Discord user ID" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/oathnet/discordtoroblox?discord_id=123456789"`,
        },
      ],
    },
    {
      name: "Social & Gaming",
      endpoints: [
        {
          id: "memory",
          title: "Memory.lol",
          description: "Social media username history and tracking across platforms",
          endpoint: "/api/breachhub/memory",
          params: [
            { name: "username", type: "string", required: true, description: "Username to query" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/memory?username=exampleuser"`,
        },
        {
          id: "steam",
          title: "Steam Lookup",
          description: "Retrieves public user information from Steam using a SteamID64",
          endpoint: "/api/breachhub/steam",
          params: [
            { name: "steam_id", type: "string", required: true, description: "Steam ID" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/steam?steam_id=76561198000000000"`,
        },
        {
          id: "crowsint-mc",
          title: "CrowSint Minecraft",
          description: "Minecraft stealer logs and player data search",
          endpoint: "/api/breachhub/crowsint",
          params: [
            { name: "query", type: "string", required: true, description: "Username or email" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/crowsint?query=minecraft_user"`,
        },
      ],
    },
    {
      name: "Discord Intelligence",
      endpoints: [
        {
          id: "discord-lookup",
          title: "Discord Lookup",
          description: "Basic Discord user lookup",
          endpoint: "/api/breachhub/discord-lookup",
          params: [
            { name: "query", type: "string", required: true, description: "Discord user ID" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/discord-lookup?query=123456789"`,
        },
        {
          id: "discord-stalker",
          title: "Discord Stalker",
          description: "Advanced Discord user tracking",
          endpoint: "/api/breachhub/discord-stalker",
          params: [
            { name: "query", type: "string", required: true, description: "Discord user ID" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/discord-stalker?query=123456789"`,
        },
        {
          id: "cordcat",
          title: "Cord.cat",
          description: "Discord user lookup service",
          endpoint: "/api/breachhub/cordcat",
          params: [
            { name: "id", type: "string", required: true, description: "Discord user ID" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/cordcat?id=123456789"`,
        },
      ],
    },
    {
      name: "Breach Databases",
      endpoints: [
        {
          id: "leakcheck-v2",
          title: "LeakCheck V2",
          description: "Advanced search with pagination and filtering options",
          endpoint: "/api/breachhub/leakcheck/v2",
          params: [
            { name: "query", type: "string", required: true, description: "Search term" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/leakcheck/v2?query=example@email.com"`,
        },
        {
          id: "intelvault",
          title: "IntelVault",
          description: "Access IntelVault's comprehensive breach database",
          endpoint: "/api/breachhub/intelvault",
          params: [
            { name: "email", type: "string", required: true, description: "Search term" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/intelvault?email=example@example.com"`,
        },
        {
          id: "breachvip",
          title: "Breach.vip",
          description: "Category-based breach search supporting multiple data types",
          endpoint: "/api/breachhub/breachvip",
          params: [
            { name: "category", type: "string", required: true, description: "email, password, domain, username, ip, name, uuid, steamid, phone, discordid" },
            { name: "query", type: "string", required: true, description: "Search term" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/breachvip?category=email&query=example@email.com"`,
        },
        {
          id: "hackcheck",
          title: "HackCheck",
          description: "Fast breach checker supporting email, username, and password queries",
          endpoint: "/api/breachhub/hackcheck",
          params: [
            { name: "category", type: "string", required: true, description: "email, username, or password" },
            { name: "term", type: "string", required: true, description: "Search value" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/hackcheck?category=email&term=user@gmail.com"`,
        },
        {
          id: "breachbase",
          title: "Breachbase",
          description: "Comprehensive breach database with email, username, and password search",
          endpoint: "/api/breachhub/breachbase",
          params: [
            { name: "category", type: "string", required: true, description: "email, username, or password" },
            { name: "term", type: "string", required: true, description: "Search value" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/breachbase?category=email&term=example@email.com"`,
        },
        {
          id: "akula",
          title: "Akula Database",
          description: "Search Akula breach database by email or domain",
          endpoint: "/api/breachhub/akula",
          params: [
            { name: "category", type: "string", required: true, description: "email or domain" },
            { name: "term", type: "string", required: true, description: "Search term" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/akula?category=email&term=example@email.com"`,
        },
        {
          id: "leaksight",
          title: "LeakSight Platform",
          description: "Search LeakSight for emails or usernames",
          endpoint: "/api/breachhub/leaksight",
          params: [
            { name: "category", type: "string", required: true, description: "email or username" },
            { name: "term", type: "string", required: true, description: "Search term" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/leaksight?category=email&term=example@email.com"`,
        },
      ],
    },
    {
      name: "KeyScore Intelligence",
      endpoints: [
        {
          id: "keyscore-machineinfo",
          title: "KeyScore Machine Info",
          description: "Machine information with file data",
          endpoint: "/api/breachhub/keyscore/machineinfo",
          params: [
            { name: "uuid", type: "string", required: true, description: "Machine UUID" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/keyscore/machineinfo?uuid=abc-123"`,
        },
        {
          id: "keyscore-download",
          title: "KeyScore Download",
          description: "Download data by UUID & File Name",
          endpoint: "/api/breachhub/keyscore/download",
          params: [
            { name: "uuid", type: "string", required: true, description: "Machine UUID" },
            { name: "file", type: "string", required: false, description: "File name" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/keyscore/download?uuid=abc-123&file=data.txt"`,
        },
        {
          id: "keyscore-email",
          title: "KeyScore Email",
          description: "Email-based search",
          endpoint: "/api/breachhub/keyscore/email",
          params: [
            { name: "query", type: "string", required: true, description: "Email address" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/keyscore/email?query=example@email.com"`,
        },
        {
          id: "keyscore-url",
          title: "KeyScore URL",
          description: "URL-based search",
          endpoint: "/api/breachhub/keyscore/url",
          params: [
            { name: "query", type: "string", required: true, description: "URL to search" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/keyscore/url?query=https://example.com"`,
        },
      ],
    },
    {
      name: "INF0SEC Modules",
      endpoints: [
        {
          id: "inf0sec-leaks",
          title: "INF0SEC Leaks",
          description: "General data breach search",
          endpoint: "/api/breachhub/inf0sec",
          params: [
            { name: "module", type: "string", required: true, description: "leaks" },
            { name: "query", type: "string", required: true, description: "Search term" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/inf0sec?module=leaks&query=example@email.com"`,
        },
        {
          id: "inf0sec-discord",
          title: "INF0SEC Discord",
          description: "Discord-specific data including users, servers, tokens",
          endpoint: "/api/breachhub/inf0sec",
          params: [
            { name: "module", type: "string", required: true, description: "discord" },
            { name: "query", type: "string", required: true, description: "Search term" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/inf0sec?module=discord&query=123456789"`,
        },
        {
          id: "inf0sec-npd",
          title: "INF0SEC NPD",
          description: "National Public Data search with multiple criteria",
          endpoint: "/api/breachhub/inf0sec",
          params: [
            { name: "module", type: "string", required: true, description: "npd" },
            { name: "firstname", type: "string", required: false, description: "First name" },
            { name: "lastname", type: "string", required: false, description: "Last name" },
            { name: "phone", type: "string", required: false, description: "Phone number" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/inf0sec?module=npd&firstname=John&lastname=Doe"`,
        },
        {
          id: "inf0sec-domain",
          title: "INF0SEC Domain",
          description: "Domain intelligence and WHOIS data",
          endpoint: "/api/breachhub/inf0sec",
          params: [
            { name: "module", type: "string", required: true, description: "domain" },
            { name: "query", type: "string", required: true, description: "Domain name" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/inf0sec?module=domain&query=example.com"`,
        },
        {
          id: "inf0sec-username",
          title: "INF0SEC Username",
          description: "Username analysis across multiple platforms",
          endpoint: "/api/breachhub/inf0sec",
          params: [
            { name: "module", type: "string", required: true, description: "username" },
            { name: "query", type: "string", required: true, description: "Username" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/inf0sec?module=username&query=johndoe"`,
        },
        {
          id: "inf0sec-hlr",
          title: "INF0SEC HLR",
          description: "Phone number lookup and carrier information",
          endpoint: "/api/breachhub/inf0sec",
          params: [
            { name: "module", type: "string", required: true, description: "hlr" },
            { name: "query", type: "string", required: true, description: "Phone number" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/inf0sec?module=hlr&query=+1234567890"`,
        },
        {
          id: "inf0sec-cfx",
          title: "INF0SEC CFX",
          description: "CFX gaming platform data (FiveM/RedM)",
          endpoint: "/api/breachhub/inf0sec",
          params: [
            { name: "module", type: "string", required: true, description: "cfx" },
            { name: "query", type: "string", required: true, description: "Search term" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/inf0sec?module=cfx&query=player123"`,
        },
      ],
    },
    {
      name: "Utility Services",
      endpoints: [
        {
          id: "github",
          title: "GitHub OSINT",
          description: "Find GitHub accounts and activity via email address",
          endpoint: "/api/breachhub/github",
          params: [
            { name: "email", type: "string", required: true, description: "Email to search" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/github?email=example@email.com"`,
        },
        {
          id: "ipinfo",
          title: "IPinfo",
          description: "Retrieves detailed information about an IP address",
          endpoint: "/api/breachhub/ipinfo",
          params: [
            { name: "ip", type: "string", required: true, description: "IP address" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/ipinfo?ip=8.8.8.8"`,
        },
        {
          id: "binlist",
          title: "Binlist",
          description: "Bank Identification Number (BIN) lookup for card validation",
          endpoint: "/api/breachhub/binlist",
          params: [
            { name: "bin", type: "string", required: true, description: "6-8 digit BIN number" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/binlist?bin=45717360"`,
        },
        {
          id: "osintkit",
          title: "OsintKit",
          description: "Multi-category OSINT search supporting email, phone, and name lookups",
          endpoint: "/api/breachhub/osintkit",
          params: [
            { name: "category", type: "string", required: true, description: "email, phone, or name" },
            { name: "term", type: "string", required: true, description: "Search value" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/osintkit?category=email&term=user@example.com"`,
        },
        {
          id: "crypto",
          title: "Crypto Intelligence",
          description: "Cryptocurrency wallet intelligence for Bitcoin and Ethereum",
          endpoint: "/api/breachhub/crypto",
          params: [
            { name: "category", type: "string", required: true, description: "btc or eth" },
            { name: "term", type: "string", required: true, description: "Wallet address" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/crypto?category=btc&term=1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"`,
        },
        {
          id: "idleakcheck",
          title: "Idleakcheck",
          description: "Personal data leak checker with multiple search parameters",
          endpoint: "/api/breachhub/idleakcheck",
          params: [
            { name: "first_name", type: "string", required: true, description: "First name" },
            { name: "last_name", type: "string", required: true, description: "Last name" },
            { name: "phone", type: "string", required: false, description: "Phone number" },
          ],
          example: `curl "https://www.breach.rip/api/breachhub/idleakcheck?first_name=John&last_name=Doe"`,
        },
      ],
    },
  ];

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
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-20 relative z-10 max-w-7xl">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            API Documentation
          </h1>
          <p className="text-lg text-green-200/80 mb-4">
            Complete API reference for all breach.rip endpoints including internal APIs and BreachHub integration
          </p>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="crowsint" className="space-y-8">
          <TabsList className="bg-black/60 border border-green-900/30 p-1 h-auto gap-2">
            <TabsTrigger
              value="crowsint"
              className="data-[state=active]:bg-green-600 data-[state=active]:text-black text-green-400 px-6 py-2"
            >
              CrowsInt
            </TabsTrigger>
            <TabsTrigger
              value="intelbase"
              className="data-[state=active]:bg-green-600 data-[state=active]:text-black text-green-400 px-6 py-2"
            >
              IntelBase
            </TabsTrigger>
            <TabsTrigger
              value="breachhub"
              className="data-[state=active]:bg-green-600 data-[state=active]:text-black text-green-400 px-6 py-2"
            >
              BreachHub
            </TabsTrigger>
            <TabsTrigger
              value="intelx"
              className="data-[state=active]:bg-green-600 data-[state=active]:text-black text-green-400 px-6 py-2"
            >
              IntelX
            </TabsTrigger>
          </TabsList>

          {/* CrowsInt Tab */}
          <TabsContent value="crowsint" className="space-y-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-green-400 mb-2">CrowsInt API Endpoints</h2>
              <p className="text-green-200/70">Search the CrowsInt breach database and social media profiles</p>
            </div>

            {internalEndpoints.filter(e => e.id.startsWith('crowsint')).map((endpoint) => (
              <div key={endpoint.id} className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-green-600/20 to-green-400/10 rounded-2xl blur-2xl opacity-50" />
                
                <div className="relative bg-black/60 backdrop-blur-xl border border-green-900/30 rounded-2xl p-8">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-green-400 mb-2">{endpoint.title}</h2>
                    <p className="text-green-200/70">{endpoint.description}</p>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-green-400 uppercase tracking-wider">cURL Example</h3>
                      <Button
                        onClick={() => copyToClipboard(endpoint.curl, endpoint.id)}
                        size="sm"
                        variant="ghost"
                        className="text-green-400 hover:text-green-300 hover:bg-green-950/30"
                      >
                        {copiedIndex === endpoint.id ? (
                          <>
                            <Check className="h-4 w-4 mr-2" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 mr-2" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                    <pre className="bg-neutral-900/50 border border-green-900/30 rounded-lg p-4 overflow-x-auto">
                      <code className="text-green-300 text-sm font-mono">
                        {endpoint.curl}
                      </code>
                    </pre>
                  </div>

                  {endpoint.params.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-3">Parameters</h3>
                      <div className="space-y-3">
                        {endpoint.params.map((param, pIndex) => (
                          <div key={pIndex} className="bg-neutral-900/30 border border-green-900/20 rounded-lg p-4">
                            <div className="flex items-center gap-3 mb-2">
                              <code className="text-green-400 font-mono text-sm">{param.name}</code>
                              <span className="text-xs text-green-700/70">{param.type}</span>
                              {param.required && (
                                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-900/40 text-red-300">
                                  required
                                </span>
                              )}
                            </div>
                            <p className="text-green-200/70 text-sm">{param.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </TabsContent>

          {/* IntelBase Tab */}
          <TabsContent value="intelbase" className="space-y-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-green-400 mb-2">IntelBase API Endpoints</h2>
              <p className="text-green-200/70">Check if data has been compromised in breaches using IntelBase LeakCheck</p>
            </div>

            {internalEndpoints.filter(e => e.id === 'leakcheck' || e.id === 'health').map((endpoint) => (
              <div key={endpoint.id} className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-green-600/20 to-green-400/10 rounded-2xl blur-2xl opacity-50" />
                
                <div className="relative bg-black/60 backdrop-blur-xl border border-green-900/30 rounded-2xl p-8">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-green-400 mb-2">{endpoint.title}</h2>
                    <p className="text-green-200/70">{endpoint.description}</p>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-green-400 uppercase tracking-wider">cURL Example</h3>
                      <Button
                        onClick={() => copyToClipboard(endpoint.curl, endpoint.id)}
                        size="sm"
                        variant="ghost"
                        className="text-green-400 hover:text-green-300 hover:bg-green-950/30"
                      >
                        {copiedIndex === endpoint.id ? (
                          <>
                            <Check className="h-4 w-4 mr-2" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 mr-2" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                    <pre className="bg-neutral-900/50 border border-green-900/30 rounded-lg p-4 overflow-x-auto">
                      <code className="text-green-300 text-sm font-mono">
                        {endpoint.curl}
                      </code>
                    </pre>
                  </div>

                  {endpoint.params.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-3">Parameters</h3>
                      <div className="space-y-3">
                        {endpoint.params.map((param, pIndex) => (
                          <div key={pIndex} className="bg-neutral-900/30 border border-green-900/20 rounded-lg p-4">
                            <div className="flex items-center gap-3 mb-2">
                              <code className="text-green-400 font-mono text-sm">{param.name}</code>
                              <span className="text-xs text-green-700/70">{param.type}</span>
                              {param.required && (
                                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-900/40 text-red-300">
                                  required
                                </span>
                              )}
                            </div>
                            <p className="text-green-200/70 text-sm">{param.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </TabsContent>

          {/* BreachHub APIs Tab */}
          <TabsContent value="breachhub" className="space-y-8">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-900/40 text-green-300">
                  BREACHHUB API
                </span>
              </div>
              <h2 className="text-3xl font-bold text-green-400 mb-2">BreachHub API Endpoints</h2>
              <p className="text-green-200/70">
                Comprehensive suite of OSINT and data breach intelligence tools
              </p>
            </div>


            {/* BreachHub Categories Tabs */}
            <Tabs defaultValue={breachHubCategories[0].name} className="space-y-6">
              <TabsList className="bg-black/60 border border-green-900/30 p-1 flex-wrap h-auto gap-2">
                {breachHubCategories.map((category) => (
                  <TabsTrigger
                    key={category.name}
                    value={category.name}
                    className="data-[state=active]:bg-green-600 data-[state=active]:text-black text-green-400 px-4 py-2"
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {breachHubCategories.map((category) => (
                <TabsContent key={category.name} value={category.name} className="space-y-6">
                  {category.endpoints.map((endpoint) => (
                    <div key={endpoint.id} className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-green-600/20 to-green-400/10 rounded-2xl blur-2xl opacity-50" />
                      
                      <div className="relative bg-black/60 backdrop-blur-xl border border-green-900/30 rounded-2xl p-8">
                        <div className="mb-6">
                          <div className="flex items-center gap-3 mb-2">
                            <h2 className="text-2xl font-bold text-green-400">{endpoint.title}</h2>
                            <code className="text-xs bg-green-950/50 px-2 py-1 rounded text-green-300">
                              {endpoint.endpoint}
                            </code>
                          </div>
                          <p className="text-green-200/70">{endpoint.description}</p>
                        </div>

                        <div className="mb-6">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-sm font-semibold text-green-400 uppercase tracking-wider">cURL Example</h3>
                            <Button
                              onClick={() => copyToClipboard(endpoint.example, endpoint.id)}
                              size="sm"
                              variant="ghost"
                              className="text-green-400 hover:text-green-300 hover:bg-green-950/30"
                            >
                              {copiedIndex === endpoint.id ? (
                                <>
                                  <Check className="h-4 w-4 mr-2" />
                                  Copied!
                                </>
                              ) : (
                                <>
                                  <Copy className="h-4 w-4 mr-2" />
                                  Copy
                                </>
                              )}
                            </Button>
                          </div>
                          <pre className="bg-neutral-900/50 border border-green-900/30 rounded-lg p-4 overflow-x-auto">
                            <code className="text-green-300 text-sm font-mono">
                              {endpoint.example}
                            </code>
                          </pre>
                        </div>

                        {endpoint.params.length > 0 && (
                          <div>
                            <h3 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-3">Parameters</h3>
                            <div className="space-y-3">
                              {endpoint.params.map((param, pIndex) => (
                                <div key={pIndex} className="bg-neutral-900/30 border border-green-900/20 rounded-lg p-4">
                                  <div className="flex items-center gap-3 mb-2">
                                    <code className="text-green-400 font-mono text-sm">{param.name}</code>
                                    <span className="text-xs text-green-700/70">{param.type}</span>
                                    {param.required && (
                                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-900/40 text-red-300">
                                        required
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-green-200/70 text-sm">{param.description}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </TabsContent>
              ))}
            </Tabs>

          </TabsContent>

          {/* IntelX Tab */}
          <TabsContent value="intelx" className="space-y-8">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-900/40 text-green-300">
                  INTELX API
                </span>
              </div>
              <h2 className="text-3xl font-bold text-green-400 mb-2">IntelX Search Tool</h2>
              <p className="text-green-200/70 mb-4">
                IntelX search tool for archived data and documents
              </p>
            </div>

            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-600/20 to-green-400/10 rounded-2xl blur-2xl opacity-50" />
              
              <div className="relative bg-black/60 backdrop-blur-xl border border-green-900/30 rounded-2xl p-8">
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-green-400">IntelX Search</h2>
                    <code className="text-xs bg-green-950/50 px-2 py-1 rounded text-green-300">
                      /api/intelx
                    </code>
                  </div>
                  <p className="text-green-200/70">Search for archived data and documents across various buckets</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-green-400 uppercase tracking-wider">cURL Example</h3>
                    <Button
                      onClick={() => copyToClipboard(`curl "https://www.breach.rip/api/intelx?storage_id=example_id&bucket=leaks"`, 'intelx')}
                      size="sm"
                      variant="ghost"
                      className="text-green-400 hover:text-green-300 hover:bg-green-950/30"
                    >
                      {copiedIndex === 'intelx' ? (
                        <>
                          <Check className="h-4 w-4 mr-2" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 mr-2" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                  <pre className="bg-neutral-900/50 border border-green-900/30 rounded-lg p-4 overflow-x-auto">
                    <code className="text-green-300 text-sm font-mono">
                      {`curl "https://www.breach.rip/api/intelx?storage_id=example_id&bucket=leaks"`}
                    </code>
                  </pre>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-3">Parameters</h3>
                  <div className="space-y-3">
                    <div className="bg-neutral-900/30 border border-green-900/20 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <code className="text-green-400 font-mono text-sm">storage_id</code>
                        <span className="text-xs text-green-700/70">string</span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-900/40 text-red-300">
                          required
                        </span>
                      </div>
                      <p className="text-green-200/70 text-sm">Storage ID for the search</p>
                    </div>
                    <div className="bg-neutral-900/30 border border-green-900/20 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <code className="text-green-400 font-mono text-sm">bucket</code>
                        <span className="text-xs text-green-700/70">string</span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-900/40 text-red-300">
                          required
                        </span>
                      </div>
                      <p className="text-green-200/70 text-sm">Bucket to search in (see available buckets below)</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-3">Available Buckets</h3>
                  <div className="bg-neutral-900/30 border border-green-900/20 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <code className="text-green-400 font-mono">leaks.logs</code>
                        <p className="text-green-200/60 text-xs mt-1">Database and application logs</p>
                      </div>
                      <div>
                        <code className="text-green-400 font-mono">leaks.public</code>
                        <p className="text-green-200/60 text-xs mt-1">Publicly disclosed data breaches</p>
                      </div>
                      <div>
                        <code className="text-green-400 font-mono">leaks.private</code>
                        <p className="text-green-200/60 text-xs mt-1">Private/restricted leaked databases</p>
                      </div>
                      <div>
                        <code className="text-green-400 font-mono">pastes</code>
                        <p className="text-green-200/60 text-xs mt-1">Pastebin and similar paste sites</p>
                      </div>
                      <div>
                        <code className="text-green-400 font-mono">darknet.tor</code>
                        <p className="text-green-200/60 text-xs mt-1">Dark web and Tor network content</p>
                      </div>
                      <div>
                        <code className="text-green-400 font-mono">dns</code>
                        <p className="text-green-200/60 text-xs mt-1">DNS records and domain information</p>
                      </div>
                      <div>
                        <code className="text-green-400 font-mono">documents.public.scihub</code>
                        <p className="text-green-200/60 text-xs mt-1">Scientific publications and papers</p>
                      </div>
                      <div>
                        <code className="text-green-400 font-mono">dumpster</code>
                        <p className="text-green-200/60 text-xs mt-1">Miscellaneous data dumps</p>
                      </div>
                      <div>
                        <code className="text-green-400 font-mono">web.gov.ru</code>
                        <p className="text-green-200/60 text-xs mt-1">Russian government websites</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-green-900/20 backdrop-blur-xl bg-black/40 mt-20 relative z-10">
        <div className="container py-8">
          <div className="text-center text-green-700/70 text-sm">
            <p>© 2025 breach.rip. All rights reserved.</p>
            <p className="mt-2">API documentation for authorized use only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}