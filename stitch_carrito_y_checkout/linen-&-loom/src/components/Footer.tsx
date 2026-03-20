import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-cream border-t border-black/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <h2 className="text-xl font-display font-bold tracking-tighter uppercase">
            Linen <span className="font-light">&</span> Loom
          </h2>
          <p className="text-sm text-ink/60 leading-relaxed">
            Sostenibilidad y estilo atemporal en cada prenda. Confeccionamos con lino 100% orgánico para un futuro más consciente.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-ink/60 hover:text-sage transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-ink/60 hover:text-sage transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-ink/60 hover:text-sage transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        {/* Shop */}
        <div className="space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ink">Tienda</h3>
          <ul className="space-y-4 text-sm text-ink/60">
            <li><a href="#" className="hover:text-sage transition-colors">Nuevas Llegadas</a></li>
            <li><a href="#" className="hover:text-sage transition-colors">Best Sellers</a></li>
            <li><a href="#" className="hover:text-sage transition-colors">Colección Verano</a></li>
            <li><a href="#" className="hover:text-sage transition-colors">Accesorios</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ink">Soporte</h3>
          <ul className="space-y-4 text-sm text-ink/60">
            <li><a href="#" className="hover:text-sage transition-colors">Envíos y Devoluciones</a></li>
            <li><a href="#" className="hover:text-sage transition-colors">Guía de Tallas</a></li>
            <li><a href="#" className="hover:text-sage transition-colors">Preguntas Frecuentes</a></li>
            <li><a href="#" className="hover:text-sage transition-colors">Contacto</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ink">Newsletter</h3>
          <p className="text-sm text-ink/60">Suscríbete para recibir actualizaciones y ofertas exclusivas.</p>
          <div className="flex border-b border-ink/20 pb-2">
            <input 
              type="email" 
              placeholder="Tu email" 
              className="bg-transparent border-none focus:outline-none text-sm w-full"
            />
            <button className="text-ink/40 hover:text-sage transition-colors">
              <Mail size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-10 border-t border-black/5 flex flex-col md:row justify-between items-center text-[10px] uppercase tracking-widest text-ink/40 space-y-4 md:space-y-0">
        <p>© 2024 Linen & Loom. Todos los derechos reservados.</p>
        <div className="flex space-x-8">
          <a href="#" className="hover:text-sage transition-colors">Privacidad</a>
          <a href="#" className="hover:text-sage transition-colors">Términos</a>
          <a href="#" className="hover:text-sage transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
