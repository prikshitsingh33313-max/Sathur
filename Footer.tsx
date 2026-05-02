export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory py-16 lg:py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-24">
          <div className="lg:col-span-2">
            <h4 className="font-serif text-3xl mb-6">SUTHAR</h4>
            <p className="text-stone-muted font-light max-w-sm">
              Contemporary luxury furniture crafted with architectural precision for spaces that demand distinction.
            </p>
          </div>
          
          <div>
            <span className="text-xs uppercase tracking-widest text-stone-500 mb-6 block">Menu</span>
            <ul className="space-y-4 text-sm font-light text-stone-300">
              <li><a href="#" className="hover:text-white transition">Collections</a></li>
              <li><a href="#" className="hover:text-white transition">Bespoke Configurator</a></li>
              <li><a href="#" className="hover:text-white transition">Material Library</a></li>
              <li><a href="#" className="hover:text-white transition">Design Journal</a></li>
            </ul>
          </div>
          
          <div>
            <span className="text-xs uppercase tracking-widest text-stone-500 mb-6 block">Connect</span>
            <ul className="space-y-4 text-sm font-light text-stone-300">
              <li><a href="#" className="hover:text-white transition">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition">Pinterest</a></li>
              <li><a href="#" className="hover:text-white transition">LinkedIn</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between border-t border-white/10 pt-8 text-xs text-stone-500">
          <p>&copy; {new Date().getFullYear()} Suthar Furniture. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
