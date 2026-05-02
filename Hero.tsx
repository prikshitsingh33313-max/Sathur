import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-charcoal">
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury minimalist furniture with cinematic lighting" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/30 via-transparent to-charcoal/80" />
      </motion.div>

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-ivory text-center px-4">
        <motion.h1 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight text-balance max-w-5xl"
        >
          Furniture, Crafted as Architecture
        </motion.h1>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-lg md:text-xl font-light text-stone-light max-w-2xl text-balance"
        >
          Bespoke furniture designed with precision for spaces that demand distinction.
        </motion.p>
        
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 flex flex-col items-center gap-8"
        >
          <button className="nav-pill border border-ivory/30 rounded-full px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-ivory hover:text-charcoal transition-colors duration-500">
            Explore the Collection
          </button>
          
          <a href="#visit" className="text-xs uppercase tracking-[0.1em] text-stone-muted hover:text-ivory transition-colors duration-300 border-b border-transparent hover:border-ivory pb-1">
            Visit Our Studio
          </a>
        </motion.div>
      </div>
    </section>
  );
}
