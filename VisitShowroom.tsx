import { motion } from 'motion/react';

export default function VisitShowroom() {
  return (
    <section id="visit" className="py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="aspect-[4/5] lg:aspect-square bg-stone-200 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200" 
              alt="Showroom space"
              className="w-full h-full object-cover grayscale opacity-90"
            />
          </div>
          
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-4xl lg:text-6xl mb-16">Visit The Showroom</h2>
            
            <div className="space-y-12 mb-16">
              <div>
                <span className="block text-xs uppercase tracking-widest text-stone-muted mb-4">Location</span>
                <p className="text-lg font-light">
                  Suthar House<br/>
                  Industrial Area, Phase 1<br/>
                  Bhiwani, Haryana 127021
                </p>
              </div>
              
              <div>
                <span className="block text-xs uppercase tracking-widest text-stone-muted mb-4">Hours & Appointments</span>
                <p className="text-lg font-light mb-2">Monday — Saturday: 10AM — 7PM</p>
                <p className="text-lg font-light text-stone-muted">Viewings by private appointment generally preferred to ensure dedicated consultation.</p>
              </div>
            </div>
            
            <div>
              <a 
                href="https://wa.me/919817690804?text=Hello%2C%20I%20would%20like%20to%20schedule%20a%20private%20visit%20to%20the%20showroom."
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-charcoal text-ivory px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-stone-800 transition-colors"
              >
                Schedule a Private Visit
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
