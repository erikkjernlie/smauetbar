import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import OpeningHours from "@/components/OpeningHours";
import Spor3 from "@/components/Spor3";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

const App = () => (
  <>
    <JsonLd />
    <div className="min-h-screen">
      <header>
        <Navigation />
      </header>
      <main>
        <Hero />
        <OpeningHours />
        <Spor3 />
        <Contact />
      </main>
      <Footer />
    </div>
  </>
);

export default App;
