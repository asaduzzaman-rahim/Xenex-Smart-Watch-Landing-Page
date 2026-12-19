import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ProductOverview from "./components/ProductOverview.jsx";
import FeatureSection from "./components/FeatureSection.jsx";
import SpecificationsSection from "./components/SpecificationsSection.jsx";
import CinematicHeroSection from "./components/CinematicHeroSection.jsx";
import CenteredVideoShowcase from "./components/CenteredVideoShowcase.jsx";
import LifestyleVideo from "./components/LifestyleVideo.jsx";
import FinalCTA from "./components/FinalCTA.jsx";
import Footer from "./components/Footer.jsx";
import { productVideoSections } from "./data/smartwatchData.js";

export default function App() {
  const [activePanel, setActivePanel] = useState("features");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.classList.toggle("red", activePanel === "specs");

    return () => document.body.classList.remove("red");
  }, [activePanel]);

  function switchPanel(panel) {
    setActivePanel(panel);
    document
      .getElementById(panel === "specs" ? "specifications" : "features")
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <>
      <Header />
      <main>
        <Hero activePanel={activePanel} onPanelChange={switchPanel} />
        <ProductOverview />
        <FeatureSection />
        <SpecificationsSection />
        <CinematicHeroSection
          section={productVideoSections.design}
          callingSection={productVideoSections.calling}
        />
        <CenteredVideoShowcase section={productVideoSections.details} />
        <LifestyleVideo />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
