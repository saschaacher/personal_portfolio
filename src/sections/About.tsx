import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Engineering Simplicity",
    description:
      "Solving complex problems without introducing unnecessary complexity.",
  },
  {
    icon: Rocket,
    title: "Production Mindset",
    description:
      "Building secure, scalable and reliable systems beyond the prototype.",
  },
  {
    icon: Users,
    title: "Business Understanding",
    description:
      "Connecting technical decisions with real business needs and human outcomes.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Exploration",
    description:
      "Questioning assumptions, experimenting with ideas and never stopping learning.",
  },
];


export const About = () => {
  return (
    <section id="about" className="py-16 lg:py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            
            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-foreground">
              Driven by curiosity,
              <span className="font-serif italic font-normal text-primary">
                {" "}grounded in engineering.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                <p>
                  My fascination with technology began at the age of 13,
                  driven by a curiosity about how things work and how
                  they could work better. That curiosity has stayed with
                  me throughout my career, from financial markets and
                  quantitative analysis to software and data engineering.
                </p>
                <p>
                  Today, I build systems that bring together software,
                  data, cloud infrastructure and artificial intelligence.
                  I'm particularly interested in bridging the gap between
                  experimental ideas and reliable, production-ready
                  solutions.
                </p>
                <p>
                  I believe technology should simplify complexity, not
                  create more of it. I value practical engineering,
                  independent thinking and continuous learning, with
                  a healthy curiosity for what comes next.
                </p>
            </div>
            
            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-2xl font-serif italic text-primary">
                Move fast. Then make it last.
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Technology should amplify human capability, simplify
                decision-making and solve meaningful problems.
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
