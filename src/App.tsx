import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
// import { Projects } from "@/sections/Projects";
// import { CaseStudies } from "@/sections/CaseStudies";
import { Experience } from "@/sections/Experience";
// import { Skills } from "@/sections/Skills";
import { Services } from "@/sections/Services";
// import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";
import { Footer } from "./layout/Footer";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main className="pt-24">
        <Hero />
        <About />
        <Experience />
        <Services />
        <Contact />
        {/*            <Projects /> */}
        {/*            <CaseStudies />
            <Skills />
            <Services />
            <Testimonials />
            <Contact /> */}
      </main>
      <Footer />
    </div>
  );
}

export default App;
