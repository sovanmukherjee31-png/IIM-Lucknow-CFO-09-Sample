import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Plus, CheckCircle } from "lucide-react";

const modules = [
  {
    id: "01",
    title: "Value Creation & Capital Allocation",
    content: "Master the art of long-term value creation. Focus on investment appraisal, real options, and portfolio optimization for diversified conglomerates.",
    highlights: ["Advanced Risk Assessment", "Behavioral Finance in CEO Relations"],
  },
  {
    id: "02",
    title: "Digital Transformation & Fintech Strategy",
    content: "Navigate the evolving landscape of digital finance. Learn to leverage AI, blockchain, and data analytics for strategic competitive advantage.",
    highlights: ["AI in Strategic Planning", "Fintech Ecosystem Integration"],
  },
  {
    id: "03",
    title: "Corporate Restructuring & M&A",
    content: "Deep dive into complex deal structures, valuation methodologies, and post-merger integration strategies to drive inorganic growth.",
    highlights: ["Cross-border M&A Valuation", "Distressed Asset Management"],
  },
  {
    id: "04",
    title: "Leadership in the Boardroom",
    content: "Develop the soft skills and executive presence required to influence board decisions and lead organizational change at the highest level.",
    highlights: ["Boardroom Communication", "Ethical Governance Frameworks"],
  },
];

export default function Curriculum() {
  const [activeId, setActiveId] = useState<string | null>("01");

  return (
    <section className="py-24 bg-surface-container-low" id="curriculum">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-bold text-primary mb-4">The Strategic CFO Framework</h2>
          <p className="text-on-surface-variant text-lg">A 6-month intensive modular journey designed for the modern finance leader.</p>
        </div>

        <div className="space-y-4">
          {modules.map((module) => (
            <div key={module.id} className="bg-surface-container-lowest rounded-md overflow-hidden shadow-sm border border-primary/5">
              <button
                onClick={() => setActiveId(activeId === module.id ? null : module.id)}
                className="w-full px-8 py-6 flex justify-between items-center text-left group transition-all"
              >
                <span className={`font-headline text-lg font-bold transition-colors ${activeId === module.id ? "text-secondary" : "text-primary"}`}>
                  Module {module.id}: {module.title}
                </span>
                {activeId === module.id ? (
                  <ChevronDown className="text-secondary transition-transform rotate-180" />
                ) : (
                  <Plus className="text-outline group-hover:text-primary transition-colors" />
                )}
              </button>
              
              <AnimatePresence>
                {activeId === module.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-8 pt-2">
                      <p className="text-on-surface-variant mb-6 leading-relaxed">
                        {module.content}
                      </p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {module.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-center gap-3 text-sm text-primary font-semibold">
                            <CheckCircle className="text-secondary w-5 h-5" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
