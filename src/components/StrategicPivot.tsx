import { motion } from "motion/react";
import { History, Share2, TrendingUp } from "lucide-react";

const steps = [
  {
    title: "The Legacy Accountant",
    description: "Buried in historical data, compliance hurdles, and transactional reporting. Reactive decision making.",
    stage: "Stage 01",
    icon: History,
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
  {
    title: "The Value Integrator",
    description: "Synthesizing financial metrics with operational KPIs. Bridging the gap between siloed departments.",
    stage: "Stage 02",
    icon: Share2,
    color: "text-primary",
    bgColor: "bg-primary/5",
  },
  {
    title: "The Strategic Partner",
    description: "Driving M&A, capital allocation strategies, and digital transformation. The CEO's primary advisor.",
    stage: "The Transformation",
    icon: TrendingUp,
    color: "text-secondary",
    isMain: true,
  },
];

export default function StrategicPivot() {
  return (
    <section className="py-24 bg-surface" id="pivot">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-20">
          <span className="text-secondary font-body text-sm font-bold tracking-[0.3em] uppercase block mb-4">Strategic Pivot</span>
          <h2 className="font-headline text-4xl md:text-5xl text-primary font-bold max-w-3xl leading-tight">
            Escape the 'Accountant Trap'. Lead as a Partner.
          </h2>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-outline-variant/30 hidden md:block"></div>

          <div className="space-y-24">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row items-center gap-12 ${!isEven ? "md:flex-row-reverse" : ""}`}
                >
                  <div className={`md:w-1/2 ${isEven ? "md:text-right" : "md:text-left"}`}>
                    <h4 className={`font-headline ${step.isMain ? "text-2xl font-bold" : "text-xl"} ${step.color} mb-2`}>
                      {step.title}
                    </h4>
                    <p className={`text-on-surface-variant max-w-sm ${isEven ? "md:ml-auto" : "md:mr-auto"}`}>
                      {step.description}
                    </p>
                  </div>

                  <div className="relative z-10">
                    <div
                      className={`rounded-full border-4 border-surface flex items-center justify-center shadow-sm transition-all duration-500
                        ${step.isMain ? "w-20 h-20 gold-metallic text-white scale-125 shadow-xl" : `w-14 h-14 ${step.bgColor} ${step.color}`}
                      `}
                    >
                      <Icon size={step.isMain ? 32 : 24} />
                    </div>
                  </div>

                  <div className={`md:w-1/2 ${isEven ? "md:text-left" : "md:text-right"}`}>
                    <span className={`text-xs font-body uppercase tracking-widest ${step.isMain ? "text-secondary font-bold" : "text-outline"}`}>
                      {step.stage}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
