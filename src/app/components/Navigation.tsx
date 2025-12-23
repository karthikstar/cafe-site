import { Coffee } from 'lucide-react';

export function Navigation() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Coffee className="text-amber-700" size={28} strokeWidth={1.5} />
          <span className="text-stone-900">The Cozy Cup</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-stone-700 hover:text-amber-700 transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('menu')}
            className="text-stone-700 hover:text-amber-700 transition-colors"
          >
            Menu
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-stone-700 hover:text-amber-700 transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
}
