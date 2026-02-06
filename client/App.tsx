import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Proposal from "./pages/Proposal";
import Acceptance from "./pages/Acceptance";
import Gifts from "./pages/Gifts";
import Countdown from "./pages/Countdown";
import Forever from "./pages/Forever";
import Final from "./pages/Final";
import NotFound from "./pages/NotFound";

declare global {
  interface Window {
    __REACT_ROOT_CREATED__?: boolean;
  }
}

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Proposal />} />
            <Route path="/acceptance" element={<Acceptance />} />
            <Route path="/gifts" element={<Gifts />} />
            <Route path="/countdown" element={<Countdown />} />
            <Route path="/forever" element={<Forever />} />
            <Route path="/final" element={<Final />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

if (!window.__REACT_ROOT_CREATED__) {
  const container = document.getElementById("root");
  if (container) {
    createRoot(container).render(<App />);
    window.__REACT_ROOT_CREATED__ = true;
  }
}
