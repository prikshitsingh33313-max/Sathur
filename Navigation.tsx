import { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Menu } from 'lucide-react';
import MenuOverlay from './MenuOverlay';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  
  const background = useTransform(
    scrollY,
    [0, 100],
    ['rgba(250, 249, 246, 0)', 'rgba(250, 249, 246, 0.95)']
  );
  
  const textColor = useTransform(
    scrollY,
    [0, 100],
    ['#ffffff', '#1a1a1a']
  );

  const borderBottom = useTransform(
    scrollY,
    [0, 100],
    ['1px solid rgba(255,255,255,0)', '1px solid rgba(26,26,26,0.1)']
  );

  return (
    <>
      <motion.header 
        style={{ background, borderBottom }}
        className="fixed top-0 left-0 right-0 z-40 backdrop-blur-sm transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
          <motion.div style={{ color: textColor }} className="text-xs uppercase tracking-[0.2em] font-medium">
            Est. 1998
          </motion.div>
          
          <motion.div style={{ color: textColor }} className="font-serif text-2xl tracking-wide absolute left-1/2 -translate-x-1/2">
            SUTHAR
          </motion.div>
          
          <motion.button 
            style={{ color: textColor }} 
            onClick={() => setIsMenuOpen(true)}
            className="flex items-center gap-3 text-xs uppercase tracking-[0.1em] font-medium group"
          >
            <span>Menu</span>
            <Menu className="w-5 h-5 transition-transform group-hover:scale-110" />
          </motion.button>
        </div>
      </motion.header>

      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
