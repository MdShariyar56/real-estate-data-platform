import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import ModuleCards from "@/components/home/ModuleCards";
import TrustStrip from "@/components/home/TrustStrip";
import ActivityTicker from "@/components/home/ActivityTicker";
import ValueEstimator from "@/components/home/ValueEstimator";
import LiveSky from "@/components/home/LiveSky";
import DataMapPreview from "@/components/home/DataMapPreview";
import Audience from "@/components/home/Audience";
import FAQ from "@/components/home/FAQ";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar/>
      <main id="main">
        <Hero />
        <ModuleCards />
        <TrustStrip />
        <ActivityTicker />
        <ValueEstimator />
        <LiveSky />
        <DataMapPreview />
        <Audience />
        <FAQ />
        <Footer/>
      </main>
    </>
  );
}
