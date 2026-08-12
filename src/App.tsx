import AboutSection from "./components/about";
import HeroComponent from "./components/hero";
import { Navbar } from "./components/navbar";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <HeroComponent />
        <AboutSection />
      </main>
    </>
  );
}

export default App;
