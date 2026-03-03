import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SplashPage from "./pages/SplashPage";
import MarketplacePage from "./pages/MarketplacePage";
import ListingDetailPage from "./pages/ListingDetailPage";
import SellPage from "./pages/SellPage";
import PriceTrendsPage from "./pages/PriceTrendsPage";
import VetDirectoryPage from "./pages/VetDirectoryPage";
import ProfilePage from "./pages/ProfilePage";
import AdminPage from "./pages/AdminPage";
import HelpPage from "./pages/HelpPage";
import SellLivestockPage from "./pages/SellLivestockPage";
import SellPetPage from "./pages/SellPetPage";
import SellPaymentPage from "./pages/SellPaymentPage";
import SellSuccessPage from "./pages/SellSuccessPage";
import BoostListingPage from "./pages/BoostListingPage";
import NotFound from "./pages/NotFound";
import { useAuthStore } from "./store/authStore";

const ProtectedRoute = ({ children, requireRole }: { children: React.ReactNode, requireRole?: "seller" | "admin" }) => {
  const { role } = useAuthStore();

  if (!role) return <Navigate to="/" replace />;

  if (requireRole === "seller" && role === "buyer") {
    // Buyers cannot access seller pages
    return <Navigate to="/marketplace" replace />;
  }

  if (requireRole === "admin" && role !== "admin") {
    // Only admins can access admin pages
    return <Navigate to="/marketplace" replace />;
  }

  return <>{children}</>;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SplashPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/marketplace/pets" element={<MarketplacePage />} />
          <Route path="/marketplace/all" element={<MarketplacePage />} />
          <Route path="/listing/:id" element={<ListingDetailPage />} />

          {/* Seller Routes */}
          <Route path="/sell" element={<ProtectedRoute requireRole="seller"><SellPage /></ProtectedRoute>} />
          <Route path="/sell/livestock" element={<ProtectedRoute requireRole="seller"><SellLivestockPage /></ProtectedRoute>} />
          <Route path="/sell/pet" element={<ProtectedRoute requireRole="seller"><SellPetPage /></ProtectedRoute>} />
          <Route path="/sell/payment" element={<ProtectedRoute requireRole="seller"><SellPaymentPage /></ProtectedRoute>} />
          <Route path="/sell/success" element={<ProtectedRoute requireRole="seller"><SellSuccessPage /></ProtectedRoute>} />
          <Route path="/boost/:id" element={<ProtectedRoute requireRole="seller"><BoostListingPage /></ProtectedRoute>} />

          <Route path="/price-trends" element={<PriceTrendsPage />} />
          <Route path="/vet-directory" element={<VetDirectoryPage />} />

          {/* Protected General Routes */}
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute requireRole="admin"><AdminPage /></ProtectedRoute>} />

          <Route path="/help" element={<HelpPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
