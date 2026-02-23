import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuraProvider } from "@/contexts/AuraContext";
import AuraHeader from "@/components/AuraHeader";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import ParentForm from "./pages/ParentForm";
import Games from "./pages/Games";
import Analysis from "./pages/Analysis";
import Results from "./pages/Results";
import ChildZone from "./pages/ChildZone";
import LearningGames from "./pages/LearningGames";
import CommunicationBoard from "./pages/CommunicationBoard";
import EmotionMirror from "./pages/EmotionMirror";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuraProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuraHeader />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/parent-form" element={<ParentForm />} />
            <Route path="/games" element={<Games />} />
            <Route path="/analysis" element={<Analysis />} />
            <Route path="/results" element={<Results />} />
            <Route path="/child" element={<ChildZone />} />
            <Route path="/child/learn" element={<LearningGames />} />
            <Route path="/child/talk" element={<CommunicationBoard />} />
            <Route path="/child/feelings" element={<EmotionMirror />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuraProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
