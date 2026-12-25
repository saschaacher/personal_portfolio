import {
  Code2,
  Database,
  Cloud,
  BrainCircuit,
  RefreshCw,
  Network,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Design and development of reliable backend services, APIs, full-stack applications and bespoke software solutions.",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "Building robust data pipelines, ETL workflows, systems integrations and analytics platforms with a focus on data quality.",
  },
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description:
      "AWS and Azure infrastructure, infrastructure as code, deployment automation, CI/CD and cloud optimisation.",
  },
  {
    icon: BrainCircuit,
    title: "AI Engineering",
    description:
      "LLM integration, intelligent automation, AI-powered applications and rapid prototyping focused on practical business challenges.",
  },
  {
    icon: RefreshCw,
    title: "Application Modernisation",
    description:
      "Legacy system modernisation, architectural analysis, cloud migration and helping businesses regain ownership of their software.",
  },
  {
    icon: Network,
    title: "Technical Consulting",
    description:
      "Architecture reviews, technology evaluation, complex problem-solving, technical leadership and engineering guidance.",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-16 lg:py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Services
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 leading-tight animate-fade-in animation-delay-100 text-foreground">
            From complex challenges to
            <span className="font-serif italic font-normal text-primary">
              {" "}
              practical solutions.
            </span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Hands-on engineering and technical consulting, from initial concept
            through to production. Helping businesses build, modernise and
            operate technology that lasts.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div
              key={service.title}
              className="group glass p-8 rounded-2xl
                hover:border-primary/30
                transition-all duration-300 animate-fade-in"
              style={{
                animationDelay: `${(idx + 1) * 100}ms`,
              }}
            >
              <div
                className="w-12 h-12 rounded-xl bg-primary/10
                flex items-center justify-center mb-5
                group-hover:bg-primary/20 transition-colors"
              >
                <service.icon className="w-6 h-6 text-primary" />
              </div>

              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
