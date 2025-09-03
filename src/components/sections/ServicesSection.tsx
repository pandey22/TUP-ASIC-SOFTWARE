import { CheckCircle } from "lucide-react";

export const ServicesSection = () => {
  const services = [
    {
      title: "Contract ASIC/RTL Engineers On-Demand",
      description:
        "Scale your team instantly with expert ASIC/RTL engineers who can plug into ongoing projects and accelerate delivery.",
      features: [
        "RTL coding in Verilog, SystemVerilog, and VHDL",
        "Integration of ARM, RISC-V, and custom IPs into SoCs",
        "Timing optimization, lint, and CDC closure",
        "UVM-based verification and debug",
        "Collaboration across global, multi-site teams",
      ],
    },
    {
      title: "End-to-End ASIC & SoC Engineering Services",
      description:
        "Comprehensive RTL-to-silicon engineering services that take your semiconductor designs from concept through post-silicon validation.",
      features: [
        "Micro-architecture definition and IP development",
        "Front-end synthesis and timing analysis with Synopsys/Cadence",
        "Low-power and high-performance design methodologies",
        "DFT and boundary scan insertion for manufacturability",
        "Post-silicon bring-up and validation",
      ],
    },
  ];

  return (
    <section id="services" className="py-24 bg-muted/45">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            What{" "}
            <span className="bg-accent-gradient bg-clip-text text-transparent">
              We Do
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive ASIC/RTL engineering services tailored to
            your technology needs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card-gradient border border-card-border rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <h3 className="text-2xl font-bold mb-4 hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-start text-sm leading-relaxed animate-fade-in"
                    style={{
                      animationDelay: `${index * 200 + featureIndex * 100}ms`,
                    }}
                  >
                    <CheckCircle className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
