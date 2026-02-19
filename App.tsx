import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Citizen
import CitizenLogin from "./pages/citizen/Login";
import CitizenDashboard from "./pages/citizen/Dashboard";
import NewReport from "./pages/citizen/NewReport";
import Awareness from "./pages/citizen/Awareness";

// Police
import PoliceLogin from "./pages/police/Login";
import PoliceDashboard from "./pages/police/Dashboard";
import PoliceReports from "./pages/police/Reports";

// Bank
import BankLogin from "./pages/bank/Login";
import BankDashboard from "./pages/bank/Dashboard";
import BankAdvisories from "./pages/bank/Advisories";

// Support
import SupportLogin from "./pages/support/Login";
import SupportDashboard from "./pages/support/Dashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />

              {/* Citizen */}
              <Route path="/citizen/login" element={<CitizenLogin />} />
              <Route path="/citizen/register" element={<CitizenLogin />} />
              <Route path="/citizen/dashboard" element={<CitizenDashboard />} />
              <Route path="/citizen/new-report" element={<NewReport />} />
              <Route path="/citizen/awareness" element={<Awareness />} />

              {/* Police */}
              <Route path="/police/login" element={<PoliceLogin />} />
              <Route path="/police/dashboard" element={<PoliceDashboard />} />
              <Route path="/police/reports" element={<PoliceReports />} />

              {/* Bank */}
              <Route path="/bank/login" element={<BankLogin />} />
              <Route path="/bank/dashboard" element={<BankDashboard />} />
              <Route path="/bank/advisories" element={<BankAdvisories />} />

              {/* Support */}
              <Route path="/support/login" element={<SupportLogin />} />
              <Route path="/support/dashboard" element={<SupportDashboard />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
