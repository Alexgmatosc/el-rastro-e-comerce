import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CategoryBento: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Left Column */}
        <div className="space-y-12 lg:space-y-20">
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-sage">Inspiración</span>
            <h2 className="text-4xl md:text-6xl font-display font-light tracking-tight leading-tight">
              Nuevas <br />
              <span className="italic font-serif">Llegadas</span>
            </h2>
            <p className="text-sm text-ink/60 leading-relaxed max-w-md font-light">
              Explora nuestra última colección de prendas de lino, diseñadas para brindar frescura y elegancia en cada momento.
            </p>
            <Link 
              to="/shop" 
              className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-ink hover:text-sage transition-colors group"
            >
              Ver Todo
              <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Large Image */}
          <div className="aspect-[3/4] bg-cream overflow-hidden relative group">
            <img 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200" 
              alt="Summer Essentials"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors duration-300"></div>
            <div className="absolute bottom-10 left-10 text-white space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">Colección</span>
              <h3 className="text-2xl font-display font-light tracking-tight">Esenciales de Verano</h3>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col justify-end space-y-12 lg:space-y-20">
          {/* Small Image */}
          <div className="aspect-[4/5] bg-cream overflow-hidden relative group">
            <img 
              src="https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=1200" 
              alt="Linen Shirts"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors duration-300"></div>
            <div className="absolute top-10 right-10 text-white text-right space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">Lo Más Vendido</span>
              <h3 className="text-2xl font-display font-light tracking-tight">Camisas de Lino</h3>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-display font-light tracking-tight leading-tight">
              Estilo <br />
              <span className="italic font-serif">Atemporal</span>
            </h2>
            <p className="text-sm text-ink/60 leading-relaxed max-w-md font-light">
              Nuestras piezas están diseñadas para trascender las tendencias pasajeras, enfocándonos en la calidad y la durabilidad.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="space-y-2">
                <span className="text-2xl font-display font-bold text-sage">100%</span>
                <p className="text-[10px] font-bold uppercase tracking-widest text-ink/40">Orgánico</p>
              </div>
              <div className="space-y-2">
                <span className="text-2xl font-display font-bold text-sage">Handmade</span>
                <p className="text-[10px] font-bold uppercase tracking-widest text-ink/40">Con Amor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryBento;
