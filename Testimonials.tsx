import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section className="py-32 lg:py-48 bg-ivory flex items-center justify-center text-center px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <span className="text-4xl lg:text-7xl font-serif text-stone-300 block mb-8">"</span>
          <p className="font-serif text-2xl lg:text-5xl leading-tight text-charcoal mb-12">
            The furniture transformed our home into a space of remarkable warmth and sophistication.
          </p>
          <div className="w-12 h-[1px] bg-charcoal mx-auto mb-8"></div>
          <span className="text-xs uppercase tracking-[0.2em] text-stone-muted">
            Private Client, Gurugram
          </span>
        </motion.div>
      </div>
    </section>
  );
}
