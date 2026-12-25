import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const experiences = [
  {
    period: "2026 — Present",
    role: "Founder / Engineering Consultant",
    company: "Sasha Intelligence",
    description:
      "Building AI-assisted engineering solutions focused on application modernisation, cloud infrastructure and customer ownership. Working directly with businesses to transform prototypes into independently hosted, maintainable applications.",
    technologies: [
      "Python",
      "TypeScript",
      "AWS",
      "Terraform",
      "React",
      "LLMs",
    ],
    current: true,
  },
  {
    period: "Feb 2026 — Nov 2026",
    role: "Senior Python Software Engineer / Data Engineer",
    company: "GoFibre",
    description:
      "Led technical development of automated fibre network provisioning. Designed event-driven services, reusable Python SDKs and data pipelines supporting telecommunications infrastructure, enterprise integrations and business-critical operations.",
    technologies: [
      "Python",
      "Azure",
      "Kafka",
      "Data Factory",
      "RESTCONF",
      "CI/CD",
    ],
    current: false,
  },
  {
    period: "2025",
    role: "Independent AI & Systems Research",
    company: "Independent R&D",
    description:
      "Explored LLM infrastructure, binary model formats, tensor inspection, quantisation and model security. Developed experimental Rust tooling for model parsing, validation and conversion, investigating resource-efficient inference architectures.",
    technologies: [
      "Rust",
      "Python",
      "GGUF",
      "SafeTensors",
      "LLMs",
      "llama.cpp",
    ],
    current: false,
  },
  {
    period: "Nov 2023 — May 2025",
    role: "Senior Software Engineer / Technical Consultant",
    company: "Version 1 / Companies House",
    description:
      "Modernised business-critical government systems spanning approximately 200,000 lines of legacy Perl. Reverse-engineered complex enterprise architectures and contributed to technical pre-sales, financial data engineering and AI proofs of concept.",
    technologies: [
      "Perl",
      "Python",
      "Java",
      "Oracle",
      "AWS",
      "KDB+",
    ],
    current: false,
  },
  {
    period: "Oct 2022 — Sep 2023",
    role: "Senior Python Engineer",
    company: "CRISIL / Bank of America",
    description:
      "Developed regulatory reporting and financial analytics pipelines within the Quartz platform. Implemented data transformation workflows, investigated production data issues and improved the reliability of enterprise financial reporting.",
    technologies: [
      "Python",
      "Quartz",
      "ETL",
      "Data Engineering",
      "Financial Analytics",
    ],
    current: false,
  },
  {
    period: "Nov 2021 — Oct 2022",
    role: "Lead Senior Python Engineer",
    company: "UK Health Security Agency",
    description:
      "Led architectural analysis and modernisation of the national COVID-19 Dashboard infrastructure. Reverse-engineered distributed data pipelines and optimised cloud resources and deployment workflows, reducing operational costs by approximately 50%.",
    technologies: [
      "Python",
      "Azure",
      "FastAPI",
      "Terraform",
      "Kubernetes",
      "PostgreSQL",
    ],
    current: false,
  },
  {
    period: "Jan 2021 — Nov 2021",
    role: "Senior Python Developer",
    company: "Schroders",
    description:
      "Developed data pipelines, backend services and reporting applications supporting sustainability analytics. Integrated cloud-native applications with AWS infrastructure and enterprise identity management systems.",
    technologies: [
      "Python",
      "Django",
      "Airflow",
      "AWS",
      "Redshift",
      "React",
    ],
    current: false,
  },
  {
    period: "Feb 2019 — Nov 2020",
    role: "Senior Python Developer",
    company: "Barclays Investment Bank",
    description:
      "Engineered high-throughput pricing services and asynchronous APIs for structured products trading. Developed FIX connectivity and reverse proxy components, contributed to database modernisation and mentored junior engineers.",
    technologies: [
      "Python",
      "FIX Protocol",
      "Tornado",
      "Flask",
      "Oracle",
      "Docker",
    ],
    current: false,
  },
  {
    period: "Sep 2018 — Nov 2018",
    role: "Senior Full Stack Developer",
    company: "J.P. Morgan",
    description:
      "Developed backend services and frontend applications for credit technology, supporting real-time compliance approval workflows within an enterprise financial environment.",
    technologies: [
      "Python",
      "React",
      "C++",
      "OpenFin",
    ],
    current: false,
  },
  {
    period: "Apr 2017 — Dec 2017",
    role: "Senior Python Engineer",
    company: "Barclays Cyber Security",
    description:
      "Supported production deployment of machine learning models for cybersecurity and fraud detection. Developed APIs, data pipelines and experimental cloud-native analytics services integrating machine learning and natural language processing.",
    technologies: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "AWS",
      "Neo4j",
      "NLP",
    ],
    current: false,
  },
  {
    period: "Jan 2015 — Oct 2015",
    role: "Principal Engineer",
    company: "iWebGate, Australia",
    description:
      "Contributed to low-latency peer-to-peer communication systems and high-performance web server development. Modernised desktop software and coordinated engineering activities across distributed teams.",
    technologies: [
      "C++",
      "Tcl/Tk",
      "Networking",
      "Distributed Systems",
    ],
    current: false,
  },
  {
    period: "Sep 2013 — Mar 2014",
    role: "Team Lead",
    company: "Citibank",
    description:
      "Developed shared software infrastructure supporting quantitative development teams. Consolidated common engineering functionality and contributed to building and developing the Budapest engineering teams.",
    technologies: [
      "C++",
      "Java",
      "Quantitative Development",
      "Technical Leadership",
    ],
    current: false,
  },
  {
    period: "Oct 2008 — Oct 2009",
    role: "Junior Quant Developer",
    company: "Redington",
    description:
      "Developed quantitative libraries and Monte Carlo simulation tooling within a distributed application environment, combining mathematical modelling with software engineering.",
    technologies: [
      "C++",
      "C#",
      "Perl",
      "Monte Carlo",
      "SQL Server",
    ],
    current: false,
  },
  {
    period: "Feb 2007 — Oct 2008",
    role: "Front Desk Analyst / Developer",
    company: "Asteri Capital",
    description:
      "Combined financial markets analysis with hands-on engineering, developing pricing models and trading tools while supporting market data connectivity and trading infrastructure.",
    technologies: [
      "C++",
      "C#",
      "Perl",
      "SQL Server",
      "Financial Modelling",
    ],
    current: false,
  },
  {
    period: "Jul 2005 — Nov 2006",
    role: "C++ Software Engineer",
    company: "Vistek / Pro-Bel",
    description:
      "Developed mission-critical distributed hardware control and monitoring software. Worked on multithreaded Linux servers, dynamic plugin architectures and frontend applications supporting continuous broadcast operations.",
    technologies: [
      "C",
      "C++",
      "Linux",
      "Java",
      "Perl",
      "Multithreading",
    ],
    current: false,
  },
];

export const Experience = () => {
  const [showAll, setShowAll] = useState(false);
  
  const visibleExperiences = showAll 
    ? experiences
    : experiences.slice(0, 6);


  return (
    <section id="experience" className="py-16 lg:py-20 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="text-secondary-foreground text-sm
           font-medium tracking-wider uppercase animate-fade-in"
          >
            Career Journey
          </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-foreground">
  A career shaped by
  <span className="font-serif italic font-normal text-primary">
    {" "}curiosity and change.
  </span>
</h2>

<p className="text-muted-foreground animate-fade-in animation-delay-200">
  A multidisciplinary journey across financial markets,
  quantitative analysis, software engineering, network engineering and data
  infrastructure, connecting business understanding
  with technical expertise.
</p>
        </div>

        {/* Timeline Start */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2" />

          {/* Experience Items */}
          <div className="space-y-12">
            {visibleExperiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border-border hover:border-primary/30 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-4">
                      {exp.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            </div>
        </div> {/* Timeline End */}
        <div className="mt-12 flex flex-col items-center gap-3">
            <AnimatedBorderButton
                onClick={() => setShowAll(!showAll)}
            >
                {showAll? "Show less" : "Explore earlier experience"}

                {showAll? (
                    <ChevronUp className="w-5 h-5" />
                ) : (
                    <ChevronDown className="w-5 h-5" />
                )}
            </AnimatedBorderButton>

            {!showAll && (
                <p className="text-xs text-muted-foreground">
                    { experiences.length - 6} additional career highlights
                </p>
            )}
        </div>
      </div>
    </section>
  );
};
