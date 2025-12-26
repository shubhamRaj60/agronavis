/**
 * @file AppRoutes.tsx
 * @description Defines the main routing structure for AgroNavis.
 * Handles Public (Landing), Auth (Login), Onboarding, and Protected (Dashboard) zones.
 */

import { Navigate, Route, Routes } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import ModernLoader from "../components/ui/ModernLoader";
import Landing from "../pages/Landing";
import Login from "../pages/auth/Login";
// --- Protected Dashboard Pages ---
// import DashboardHome from "@/pages/dashboard/Overview";
// import CropsPage from "@/pages/dashboard/Crops";
// import SoilPage from "@/pages/dashboard/Soil";
// import MarketPage from "@/pages/dashboard/Market";
// import FleetPage from "@/pages/dashboard/Fleet";
// import SettingsPage from "@/pages/dashboard/Settings";

export default function AppRoutes() {
  // Consuming AuthContext.
  // 'user' is the Supabase auth object.
  // 'profile' contains the farm data (to check if they need onboarding).
  const { user, loading } = useAuth();

  // Helper to check if user has finished the wizard
  const hasCompletedOnboarding = !!user?.pincode;

  if (loading) {
    return <ModernLoader />;
  }

  return (
    <Routes>
      {/* --- PUBLIC ZONES --- */}

      {/* Root: Landing Page */}
      <Route
        path="/"
        element={
          // If logged in, send to App. If not, show Marketing Landing Page.
          user ? <Navigate to="/app/dashboard" replace /> : <Landing />
        }
      />

      {/* Login Page */}
      <Route
        path="/login"
        element={user ? <Navigate to="/app/dashboard" replace /> : <Login />}
      />

      {/* --- SEMI-PROTECTED ZONES --- */}

      {/* Onboarding Wizard */}
      <Route
        path="/onboarding"
        element={
          !user ? (
            // If not logged in, go to Login
            <Navigate to="/login" replace />
          ) : hasCompletedOnboarding ? (
            // If already setup, go to Dashboard
            <Navigate to="/app/dashboard" replace />
          ) : (
            // Otherwise, show Wizard
            <OnboardingPage />
          )
        }
      />

      {/* --- PROTECTED APP ZONES --- */}

      {/* All Dashboard routes live under /app */}
      <Route
        path="/app"
        element={
          !user ? (
            <Navigate to="/login" replace />
          ) : !hasCompletedOnboarding ? (
            // Force Onboarding if they try to skip to /app
            <Navigate to="/onboarding" replace />
          ) : (
            // Show the Sidebar/Navbar Layout
            <DashboardLayout />
          )
        }
      >
        {/* Redirect /app to /app/dashboard */}
        <Route index element={<Navigate to="dashboard" replace />} />

        {/* Core Features */}
        <Route path="dashboard" element={<DashboardHome />} />
        <Route path="crops" element={<CropsPage />} />
        <Route path="soil" element={<SoilPage />} />
        <Route path="market" element={<MarketPage />} />

        {/* Community Features */}
        <Route path="fleet" element={<FleetPage />} />

        {/* Settings */}
        <Route path="settings" element={<SettingsPage />} />

        {/* Catch-all inside App (404s go to dashboard) */}
        <Route path="*" element={<Navigate to="dashboard" />} />
      </Route>

      {/* --- GLOBAL CATCH-ALL --- */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
