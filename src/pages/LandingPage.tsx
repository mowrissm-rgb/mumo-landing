import { useState } from "react";
import LoadingScreen from "../components/LoadingScreen";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Capabilities from "../components/Capabilities";
import Pipeline from "../components/Pipeline";
import Stats from "../components/Stats";
import Footer from "../components/Footer";

export default function LandingPage() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="bg-bg text-text-primary">
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <Navbar />
      <main>
        <Hero />
        <Capabilities />
        <Pipeline />
        <Stats />
        <Footer />
      </main>
    </div>
  );
}
