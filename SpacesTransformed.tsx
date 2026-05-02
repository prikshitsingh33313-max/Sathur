import { motion } from 'motion/react';

export default function SpacesTransformed() {
  return (
    <section className="bg-charcoal text-ivory py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-24">
          <span className="text-xs uppercase tracking-[0.2em] text-bronze mb-4 block">Case Studies</span>
          <h2 className="font-serif text-4xl lg:text-5xl">Spaces Transformed</h2>
        </div>

        <div className="flex flex-col gap-32">
          <div className="relative group cursor-pointer">
            <div className="overflow-hidden aspect-video relative">
              <img 
                src="https://images.unsplash.com/photo-1505691938859-84001d6a8d55?auto=format&fit=crop&q=80&w=2000" 
                alt="Residential Study - Bhiwani" 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
            </div>
            <div className="absolute bottom-0 left-0 p-8 md:p-12 mix-blend-difference">
              <h3 className="font-serif text-3xl md:text-5xl text-white mb-2">Residential Study</h3>
              <span className="text-xs uppercase tracking-[0.2em] text-white/70">Bhiwani</span>
            </div>
          </div>
          
          <div className="relative group cursor-pointer">
            <div className="overflow-hidden aspect-video relative">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
                alt="Executive Office Installation" 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
            </div>
            <div className="absolute bottom-0 left-0 p-8 md:p-12 mix-blend-difference">
              <h3 className="font-serif text-3xl md:text-5xl text-white mb-2">Executive Office</h3>
              <span className="text-xs uppercase tracking-[0.2em] text-white/70">Installation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
