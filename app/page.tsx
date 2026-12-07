import Sidebar from "../components/Sidebar";
import Spotlight from "../components/Spotlight";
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
      <div id="top" className="ambient-top relative min-h-screen">
        <Spotlight />
        <div className="mx-auto min-h-screen max-w-6xl px-6 py-10 md:px-10 md:py-16 lg:flex lg:justify-between lg:gap-16 lg:py-0">
          <Sidebar />
          <main className="pt-14 lg:w-[56%] lg:py-24">
            <Experience />
            <Work />
            <Architecture />
            <Skills />
            <Contact />
            <Footer />
          </main>
        </div>
      </div>
    </LanguageProvider>
  );
}
