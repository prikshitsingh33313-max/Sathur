import { motion } from 'motion/react';

const pieces = [
  {
    name: "The Aethel Chair",
    material: "Solid Walnut, Bronze, Linen",
    philosophy: "A study in structural honesty and negative space.",
    customization: "Available in 4 wood finishes and bespoke upholstery options.",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=1200"
  },
  {
    name: "Monolith Dining Table",
    material: "Travertine, Ebonized Oak",
    philosophy: "Grounded weight meeting weightless surface.",
    customization: "Scalable up to 14 seats.",
    image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=1200"
  }
];

export default function SignaturePieces() {
  return (
    <section className="py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-24 flex flex-col items-center text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-stone-muted mb-4 block">Archive</span>
          <h2 className="font-serif text-4xl lg:text-5xl text-charcoal">Signature Pieces</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          {pieces.map((piece, i) => (
            <motion.div 
              key={piece.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: i * 0.2 }}
              className="flex flex-col group"
            >
              <div className="overflow-hidden mb-8 aspect-[3/4] bg-stone-100">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  src={piece.image} 
                  alt={piece.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-3xl text-charcoal mb-4">{piece.name}</h3>
                  <div className="grid grid-cols-1 gap-4 mb-8">
                    <div className="text-sm border-t border-charcoal/10 pt-4">
                      <span className="block text-xs uppercase tracking-widest text-stone-muted mb-1">Composition</span>
                      <span className="text-charcoal-light">{piece.material}</span>
                    </div>
                    <div className="text-sm border-t border-charcoal/10 pt-4">
                      <span className="block text-xs uppercase tracking-widest text-stone-muted mb-1">Philosophy</span>
                      <span className="italic text-charcoal-light">{piece.philosophy}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between border-t border-charcoal pt-6">
                  <span className="text-xs text-stone-muted uppercase tracking-wider">{piece.customization}</span>
                  <a 
                    href={`https://wa.me/919817690804?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20${encodeURIComponent(piece.name)}.`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.1em] text-charcoal hover:text-bronze transition-colors block"
                  >
                    Inquire
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
