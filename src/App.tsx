import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { AuthPage } from "./components/AuthPage";
import { Dashboard } from "./components/Dashboard";
import { CareerAssessment } from "./components/CareerAssessment";
import { ResultsPage } from "./components/ResultsPage";
import { Toaster } from "./components/ui/sonner";

type PageView = "landing" | "auth" | "dashboard" | "assessment" | "results";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>("landing");

  const renderPage = () => {
    switch (currentPage) {
      case "landing":
        return <LandingPage onGetStarted={() => setCurrentPage("auth")} />;
      case "auth":
        return <AuthPage onLogin={() => setCurrentPage("dashboard")} />;
      case "dashboard":
        return (
          <Dashboard 
            onStartAssessment={() => setCurrentPage("assessment")}
            onViewResults={() => setCurrentPage("results")}
            onBackToHome={() => setCurrentPage("landing")}
          />
        );
      case "assessment":
        return (
          <CareerAssessment 
            onComplete={() => setCurrentPage("results")}
            onBack={() => setCurrentPage("dashboard")}
          />
        );
      case "results":
        return <ResultsPage onBack={() => setCurrentPage("dashboard")} />;
      default:
        return <LandingPage onGetStarted={() => setCurrentPage("auth")} />;
    }
  };

  return (
    <div className="min-h-screen w-full">
      {renderPage()}
      <Toaster position="top-right" />
    </div>
  );
}
