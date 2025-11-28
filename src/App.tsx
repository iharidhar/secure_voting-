import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Vote from "./pages/Vote";
import Verify from "./pages/Verify";
import Admin from "./pages/Admin";
import Results from "./pages/Results";
import NotFound from "./pages/NotFound";
import ScanVoterIdPage from "./pages/ScanVoterId";
import { WarningDialogProvider, useWarningDialog } from "./contexts/WarningDialogContext";
import WarningDialog from "./components/WarningDialog";

const queryClient = new QueryClient();

const AppContent = () => {
  const { warning, hideWarning } = useWarningDialog();

  return (
    <>
      <WarningDialog
        isOpen={warning.isOpen}
        onClose={hideWarning}
        title={warning.title}
        description={warning.description}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vote" element={<Vote />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/results" element={<Results />} />
        <Route path="/scan-voter-id" element={<ScanVoterIdPage />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <WarningDialogProvider>
          <AppContent />
        </WarningDialogProvider>
      </TooltipProvider>
    </QueryClientProvider>
  </BrowserRouter>
);

export default App;
