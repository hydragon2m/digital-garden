import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Principles from "../components/Principles";
import Experience from "../components/Experience";
import Work from "../components/Work";
import Architecture from "../components/Architecture";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { LanguageProvider } from "./LanguageContext";

export default function Home() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <Principles />
        <Experience />
        <Work />
        <Architecture />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
