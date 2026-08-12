import AboutSection from "./components/about";
import Footer from "./components/footer";
import HeroComponent from "./components/hero";
import { Navbar } from "./components/navbar";
import ProjectsSection from "./components/projects";

import { LanguageProvider } from "./languageContext";

function App() {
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