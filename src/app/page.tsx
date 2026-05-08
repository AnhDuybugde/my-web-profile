import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectGallery from "@/components/ProjectGallery";
import TechnicalSkills from "@/components/TechnicalSkills";
import Timeline from "@/components/Timeline";
import KnowledgeBase from "@/components/KnowledgeBase";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <ProjectGallery />
        <div className="section-divider" />
        <TechnicalSkills />
        <div className="section-divider" />
        <Timeline />
        <div className="section-divider" />
        <KnowledgeBase />
        <div className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
