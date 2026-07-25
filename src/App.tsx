import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { useLenis } from "./hooks/useLenis";
import LandingPage from "./pages/LandingPage";

// The login page drags in the Supabase client and GSAP, neither of which the
// landing page touches. Loading it on demand keeps that weight off the first
// paint for everyone who never signs in.
const LoginPage = lazy(() => import("./pages/LoginPage"));

export default function App() {
  useLenis();

  return (
    <Suspense fallback={<div className="min-h-screen bg-base" />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </Suspense>
  );
}
