import Nav from "../components/fx/Nav";
import Hero from "../components/fx/Hero";
import StatGrid from "../components/fx/StatGrid";
import MarqueeBands from "../components/fx/MarqueeBands";
import DockingTicker from "../components/fx/CryptoTicker";
import Pipeline from "../components/fx/Pipeline";
import WhyChooseUs from "../components/fx/WhyChooseUs";
import FAQ from "../components/fx/FAQ";
import Footer from "../components/fx/Footer";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-base text-ink">
      <Nav />
      <main>
        <Hero />
        <StatGrid />
        <MarqueeBands />
        <DockingTicker />
        <Pipeline />
        <WhyChooseUs />
        <FAQ />
        <Footer />
      </main>
    </div>
  );
}
