import { motion } from 'motion/react';

export default function AboutHouse() {
  return (
    <section className="py-32 bg-stone-100 text-charcoal">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-xs uppercase tracking-[0.2em] text-stone-muted mb-8 block">The House</span>
            <h2 className="font-serif text-4xl lg:text-6xl mb-8 leading-[1.1]">
              A legacy of craftsmanship evolving into contemporary design.
            </h2>
            <p className="text-lg font-light text-charcoal/70 mb-8 leading-relaxed">
              Founded on the principles of material obsession and exacting standards, Suthar Furniture bridges the gap between traditional techniques and modern architectural needs. We don't just build furniture; we curate the atmosphere of your space.
            </p>
            <button className="text-xs uppercase tracking-[0.1em] border-b border-charcoal pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors">
              Read Our Story
            </button>
          </motion.div>
          
          <div className="relative">
            <motion.img 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              src="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=1200" 
              alt="Designer working on furniture"
              className="w-full aspect-[3/4] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
