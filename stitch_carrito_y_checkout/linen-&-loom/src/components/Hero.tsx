import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[85vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=1920" 
          alt="Linen Collection"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/80">Nueva Colección 2024</span>
            <h1 className="text-6xl md:text-8xl font-display font-light text-white leading-[0.9] tracking-tighter">
              Elegancia <br />
              <span className="italic font-serif">Sostenible</span>
            </h1>
          </div>
          <p className="text-lg text-white/90 max-w-md font-light leading-relaxed">
            Descubre la suavidad y frescura del lino orgánico. Diseños atemporales creados para durar toda la vida.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
            <Link 
              to="/shop" 
              className="bg-white text-ink px-10 py-5 text-xs font-bold uppercase tracking-widest hover:bg-sage hover:text-white transition-all duration-300 flex items-center justify-center group"
            >
              Comprar Ahora
              <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/collections" 
              className="border border-white/40 text-white px-10 py-5 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
            >
              Ver Colecciones
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4 animate-bounce">
        <div className="w-[1px] h-12 bg-white/40"></div>
      </div>
    </section>
  );
};

export default Hero;
