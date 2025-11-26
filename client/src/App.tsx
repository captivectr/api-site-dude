import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Resources from "./pages/Resources";
import TOS from "./pages/TOS";
import Documentation from "./pages/Documentation";
import ApiDocumentation from "./pages/ApiDocumentation";
import Results from "./pages/Results";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/results"} component={Results} />
      <Route path={"/documentation"} component={ApiDocumentation} />
      <Route path={"/docs/:docId"} component={Documentation} />
      <Route path={"/resources"} component={Resources} />
      <Route path={"/tos"} component={TOS} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
