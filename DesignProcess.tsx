import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const steps = [
  { number: "01", title: "Consultation", desc: "Understanding the vision, lifestyle, and architectural context." },
  { number: "02", title: "Spatial Understanding", desc: "Studying light, volume, and flow of the intended environment." },
  { number: "03", title: "Material Curation", desc: "Selecting timbers and finishes that converse with the space." },
  { number: "04", title: "Precision Crafting", desc: "Executing the design with uncompromising attention to detail." },
  { number: "05", title: "Installation", desc: "Final placement ensuring perfect harmony within the home." }
];

export default function DesignProcess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const x = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "-50%"]);

  return (
    <section ref={containerRef} className="py-32 bg-[#FAF9F6] text-charcoal overflow-hidden border-y border-charcoal/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <h2 className="font-serif text-3xl lg:text-4xl text-charcoal">The Process</h2>
      </div>
      
      <div className="relative flex w-full">
        <motion.div style={{ x }} className="flex gap-12 lg:gap-24 px-6 lg:px-12 w-max">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col w-[300px] lg:w-[400px]">
              <span className="font-serif text-7xl lg:text-9xl text-stone-light/50 select-none mb-6">
                {step.number}
              </span>
              <div className="border-t border-charcoal pt-6"></div>
              <h3 className="text-xl uppercase tracking-widest font-medium mb-4">{step.title}</h3>
              <p className="text-stone-muted font-light leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
