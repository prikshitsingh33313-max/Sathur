import { motion } from 'motion/react';

export default function BrandStatement() {
  return (
    <section className="py-32 lg:py-48 px-6 bg-ivory text-charcoal flex items-center justify-center">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.2] md:leading-[1.1] text-balance font-light text-charcoal-light"
        >
          At Suthar Furniture, every piece is conceived as an extension of space itself — <span className="italic text-charcoal font-normal">timeless, intentional,</span> and <span className="italic text-charcoal font-normal">masterfully crafted.</span>
        </motion.h2>
        
        <motion.div
           initial={{ opacity: 0, scaleY: 0 }}
           whileInView={{ opacity: 1, scaleY: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: 0.5 }}
           className="w-px h-24 bg-stone-muted/50 mx-auto mt-24 origin-top"
        />
      </div>
    </section>
  );
}
