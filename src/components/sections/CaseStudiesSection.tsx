import { useState } from "react";
import { Button } from "@/components/ui/enhanced-button";
import { ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export const CaseStudiesSection = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<number | null>(null);

  const caseStudies = [
    {
      company: "Intel",
      project: "SoC Integration Excellence",
      description:
        "Streamlined integration of IPs and subsystems for advanced SoCs",
      color: "text-blue-400",
      problem:
        "Intel’s large-scale SoC program faced significant challenges in integrating diverse IP blocks, each with unique timing constraints and verification requirements. Mismatched toolflows and repeated CDC violations slowed progress.",
      solution:
        "Teamup Tech engineers owned RTL synthesis, lint and CDC closure, and subsystem verification. They optimized IP interfaces, standardized verification flows, and ensured timing accuracy across hierarchical levels.",
      impact:
        "The program achieved first-pass silicon success, with reduced design bugs and minimized rework cycles. Intel’s engineering teams recognized Teamup Tech for improving quality while meeting aggressive tape-out schedules.",
      fullTechnologies:
        "Verilog, Synopsys DC, Spyglass CDC, VCS, Git, SystemVerilog Assertions",
    },
    {
      company: "NVIDIA",
      project: "GPU Front-End Pipeline Design",
      description:
        "Designed RTL for next-generation GPU pipelines and high-speed interconnects.",
      color: "text-red-400",
      problem:
        "NVIDIA’s upcoming GPU generation demanded new front-end pipelines capable of handling greater concurrency, while maintaining latency and throughput targets critical for AI/ML workloads.",
      solution:
        "Teamup Tech engineers designed RTL for NVLINK interconnects, PCIe bridges, and cache coherence logic. They worked closely with NVIDIA’s verification team to ensure correct protocol behavior under high stress scenarios.",
      impact:
        "The new pipelines improved GPU scalability and delivered smoother AI acceleration, reinforcing NVIDIA’s leadership in AI computing.",
      fullTechnologies:
        "SystemVerilog, AXI, PCIe, NVLINK, HBM2, UVM verification environments",
    },
    {
      company: "Broadcom",
      project: "Wireless Baseband ASIC",
      description:
        "Developed digital front-end filters and subsystems for advanced baseband processors.",
      color: "text-green-400",
      problem:
        "Broadcom needed advanced up/down conversion (DUC/DDC) subsystems to support multiple wireless protocols in a single chip, with strict power and area constraints.",
      solution:
        "Teamup Tech engineers delivered RTL for PFIR/CFIR filters, congestion managers, and fractional rate conversion units. They optimized datapath width and introduced clock gating for lower dynamic power.",
      impact:
        "The design enabled reliable support for 4G/5G systems, helping Broadcom expand into next-generation wireless markets.",
      fullTechnologies:
        "Verilog, FIR filter design, low-power synthesis, Synopsys PrimeTime",
    },
    {
      company: "AMD",
      project: "Power-Aware SoC Design",
      description:
        "Delivered low-power SoC designs with advanced timing closure.",
      color: "text-purple-400",
      problem:
        "At advanced nodes, AMD’s SoC design teams struggled to balance performance targets with energy consumption, particularly for consumer-grade high-performance products.",
      solution:
        "Teamup Tech implemented clock gating, UPF-driven power intent modeling, and static timing analysis optimization. Engineers worked alongside AMD’s physical design team to achieve tighter closure across corners.",
      impact:
        "The result was a competitive, power-efficient SoC that delivered high performance with reduced leakage, strengthening AMD’s portfolio in energy-conscious markets.",
      fullTechnologies:
        "Synopsys DC, PrimeTime, UPF, Verilog, 28nm/20nm nodes",
    },
  ];

  const openCaseStudy = (index: number) => {
    setSelectedCaseStudy(index);
  };

  const closeCaseStudy = () => {
    setSelectedCaseStudy(null);
  };

  return (
    <section id="case-studies" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Case Studies &{" "}
            <span className="bg-accent-gradient bg-clip-text text-transparent">
              Outcomes Delivered
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world impact through innovative ASIC/RTL engineering solutions
          </p>
        </div>

        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-card-gradient border border-card-border rounded-2xl p-6 sm:p-8 shadow-card hover:shadow-elegant transition-all duration-500 animate-fade-up group"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-accent mb-1 truncate">
                  {study.company}
                </h3>
                <h4 className="text-base sm:text-lg font-semibold mb-3 text-foreground">
                  {study.project}
                </h4>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
                {study.description}
              </p>

              <div className="flex justify-left">
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4 px-10 py-5 bg-blue-600 text-white font-semibold rounded-lg shadow-md 
             transition-all duration-300 ease-in-out 
             hover:bg-blue-700 hover:shadow-[0_0_15px_rgba(37,99,235,0.8)] 
             active:scale-95"
                  onClick={() => openCaseStudy(index)}
                >
                  Read Full Case Study
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Case Study Dialog */}
        <Dialog open={selectedCaseStudy !== null} onOpenChange={closeCaseStudy}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card-gradient border border-card-border">
            {selectedCaseStudy !== null && (
              <>
                <DialogHeader className="pb-6 border-b border-border/50">
                  <DialogTitle className="text-2xl font-bold text-accent mb-1">
                    {caseStudies[selectedCaseStudy]?.company}
                  </DialogTitle>
                  <DialogDescription className="text-lg font-semibold text-foreground">
                    {caseStudies[selectedCaseStudy]?.project}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 pt-6">
                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">Problem</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {caseStudies[selectedCaseStudy]?.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">Solution</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {caseStudies[selectedCaseStudy]?.solution}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">Impact</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {caseStudies[selectedCaseStudy]?.impact}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">
                      Tools & Technologies
                    </h4>
                    <p className="text-muted-foreground">
                      {caseStudies[selectedCaseStudy]?.fullTechnologies}
                    </p>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};
