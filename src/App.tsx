import { useLayoutEffect } from "react";
import AboutSection from "./components/about";
import Footer from "./components/footer";
import HeroComponent from "./components/hero";
import { Navbar } from "./components/navbar";
import ProjectsSection from "./components/projects";

import { LanguageProvider } from "./languageContext";

function App() {
  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <LanguageProvider>
      <Navbar />

      <main>
        <HeroComponent />
        <AboutSection />
        <ProjectsSection />
      </main>

      <Footer />
    </LanguageProvider>
  );
}

export default App;
