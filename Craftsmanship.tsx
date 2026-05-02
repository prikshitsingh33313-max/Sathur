import { motion } from 'motion/react';

export default function Craftsmanship() {
  return (
    <section className="relative py-32 lg:py-48 bg-charcoal text-ivory overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=2000" 
          alt="Wood grain detail" 
          className="w-full h-full object-cover grayscale mix-blend-overlay"
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-bronze mb-8 block">
            The Atelier
          </span>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.1] mb-12">
            Built with Patience.<br/>
            <span className="italic font-light text-stone-muted">Finished with Precision.</span>
          </h2>
          <p className="text-lg md:text-xl font-light text-stone-light/80 text-balance max-w-xl">
            We approach wood not as a material, but as a living medium. Every joint, every curve, and every finishing stroke is a testament to our obsession with creating furniture that gracefully endures generations.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
