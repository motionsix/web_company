import { useEffect } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { LanguageProvider } from "./contexts/LanguageContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Clients from "./components/Clients";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import StructuredData from "./components/StructuredData";
import { initGA } from "./lib/analytics";

export default function App() {
  // Initialize Google Analytics
  useEffect(() => {
    initGA();
  }, []);

  return (
    <ErrorBoundary>
      <LanguageProvider>
        <StructuredData />
        <div className="min-h-screen flex flex-col bg-base-100">
          <Header />
          <main className="flex-1">
            <Hero />
            <About />
            <Services />
            <Clients />
            <Contact />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ErrorBoundary>
  )
}
