import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { CaseStudies } from "@/sections/CaseStudies";
import { Experience } from "@/sections/Experience";
import { Skills } from "@/sections/Skills";
import { Services } from "@/sections/Services";
import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
        <Navbar />
        <main>
            <Hero />
            <About />
                {/*            <Projects />
            <CaseStudies />
            <Experience />
            <Skills />
            <Services />
            <Testimonials />
            <Contact /> */}
        </main>
    </div>
  )
}

export default App;
