import { motion } from 'motion/react';

const collections = [
  {
    title: "Living",
    image: "https://images.unsplash.com/photo-1618221118493-9cfa1a1c00a5?auto=format&fit=crop&q=80&w=1600",
    align: "left"
  },
  {
    title: "Dining",
    image: "https://images.unsplash.com/photo-1617806118233-18e1c0945594?auto=format&fit=crop&q=80&w=1600",
    align: "right"
  },
  {
    title: "Bedroom",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1600",
    align: "left"
  },
  {
    title: "Executive",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1600",
    align: "right"
  },
  {
    title: "Bespoke",
    image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=1600",
    align: "left"
  }
];

export default function FeaturedCollections() {
  return (
    <section className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-32">
        {collections.map((item, index) => (
          <div 
            key={item.title} 
            className={`flex flex-col ${item.align === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-24`}
          >
            <motion.div 
              initial={{ opacity: 0, clipPath: 'inset(10% 0 0 0)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-3/5 overflow-hidden group"
            >
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 2, ease: "easeOut" }}
                src={item.image} 
                alt={`${item.title} Collection`}
                className="w-full max-h-[80vh] object-cover aspect-[4/5] lg:aspect-[3/4]"
              />
            </motion.div>
            
            <div className="w-full lg:w-2/5 flex flex-col items-start">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xs uppercase tracking-[0.2em] text-stone-muted mb-6 block"
              >
                0{index + 1}
              </motion.span>
              
              <motion.h3 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-serif text-4xl lg:text-6xl text-charcoal mb-8"
              >
                {item.title}
              </motion.h3>
              
              <motion.button 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="group flex items-center gap-4 text-xs uppercase tracking-[0.1em] text-charcoal"
              >
                <span>View Collection</span>
                <span className="w-8 h-px bg-charcoal transition-all duration-300 group-hover:w-16"></span>
              </motion.button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
