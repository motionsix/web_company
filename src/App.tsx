import { useEffect } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { LanguageProvider } from "./contexts/LanguageContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import type { HeroSlide } from "./components/Hero";
import Work from "./components/Work";
import CtaBand from "./components/CtaBand";
import FloatingContact from "./components/FloatingContact";
import Services from "./components/Services";
import Clients from "./components/Clients";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { initGA } from "./lib/analytics";

interface AppProps {
  /** Work id -> cover photo URL */
  covers: Record<string, string>;
  /** Gallery photo URL -> small preview URL */
  thumbs: Record<string, string>;
  /** Gallery photo URL -> large copy for the main view */
  large: Record<string, string>;
  hero: HeroSlide[];
}

export default function App({ covers, thumbs, large, hero }: AppProps) {
  useEffect(() => {
    initGA();
  }, []);

  return (
    <ErrorBoundary>
      <LanguageProvider>
        <div className="min-h-screen flex flex-col bg-base-100">
          <Header />
          <main className="flex-1">
            <Hero slides={hero} />
            <Work covers={covers} thumbs={thumbs} large={large} />
            <Services />
            <CtaBand />
            <Clients thumbs={thumbs} large={large} />
            <About />
            <Contact />
          </main>
          <Footer />
          <FloatingContact />
        </div>
      </LanguageProvider>
    </ErrorBoundary>
  )
}
