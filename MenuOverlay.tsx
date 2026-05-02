import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const links = [
    { name: "Collections", href: "#" },
    { name: "Material Library", href: "#" },
    { name: "Bespoke Configurator", href: "#" },
    { name: "Design Journal", href: "#" },
    { name: "Visit The Showroom", href: "#visit" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-charcoal text-ivory flex flex-col"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full h-24 flex items-center justify-between border-b border-ivory/10">
            <div className="text-xs uppercase tracking-[0.2em] font-medium opacity-50">
              Menu
            </div>
            <button 
              onClick={onClose}
              className="flex items-center gap-3 text-xs uppercase tracking-[0.1em] font-medium group hover:text-stone-300 transition-colors"
            >
              <span>Close</span>
              <X className="w-5 h-5 transition-transform group-hover:rotate-90" />
            </button>
          </div>

          <div className="flex-1 max-w-7xl mx-auto px-6 lg:px-12 w-full flex flex-col justify-center">
            <nav className="flex flex-col gap-6 lg:gap-8">
              {links.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={onClose}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center gap-6 font-serif text-4xl md:text-6xl lg:text-7xl hover:text-stone-400 transition-colors"
                >
                  <span>{link.name}</span>
                  <ArrowRight className="w-8 h-8 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
                </motion.a>
              ))}
            </nav>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-ivory/10 pt-8"
            >
              <div>
                <span className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Location</span>
                <span className="text-sm">Bhiwani, Haryana</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Email</span>
                <span className="text-sm hover:text-stone-400 transition cursor-pointer">inquire@suthar.com</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Social & Contact</span>
                <div className="flex flex-col gap-2">
                  <a href="https://wa.me/919817690804" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-stone-400 transition cursor-pointer">WhatsApp</a>
                  <div className="flex gap-4">
                    <span className="text-sm hover:text-stone-400 transition cursor-pointer">IG</span>
                    <span className="text-sm hover:text-stone-400 transition cursor-pointer">PT</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
