import { ThemeProvider } from "./context/ThemeContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Certificates from "./components/Certificates.jsx";
import Timeline from "./components/Timeline.jsx";
import WhyIBuild from "./components/WhyIBuild.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-bg text-ink font-body">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certificates />
          <Timeline />
          <WhyIBuild />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
