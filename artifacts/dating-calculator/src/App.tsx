import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import NotFound from "@/pages/not-found";

// Components
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeartParticles from "@/components/HeartParticles";

// Pages
import Home from "@/pages/Home";
import BirthdayCompatibility from "@/pages/BirthdayCompatibility";
import AnniversaryTracker from "@/pages/AnniversaryTracker";
import ZodiacCompatibility from "@/pages/ZodiacCompatibility";
import LoveLanguageQuiz from "@/pages/LoveLanguageQuiz";
import MatchFinder from "@/pages/MatchFinder";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow pt-16 relative">
        <HeartParticles />
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/birthday-compatibility" component={BirthdayCompatibility} />
          <Route path="/anniversary-tracker" component={AnniversaryTracker} />
          <Route path="/zodiac-compatibility" component={ZodiacCompatibility} />
          <Route path="/love-language-quiz" component={LoveLanguageQuiz} />
          <Route path="/find-your-match" component={MatchFinder} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
