import React, { useState } from 'react';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-ink p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Nav Links - Desktop */}
          <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
            <Link to="/shop" className="hover:text-sage transition-colors">Tienda</Link>
            <Link to="/collections" className="hover:text-sage transition-colors">Colecciones</Link>
            <Link to="/about" className="hover:text-sage transition-colors">Nosotros</Link>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-display font-bold tracking-tighter uppercase">
              Linen <span className="font-light">&</span> Loom
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-ink hover:text-sage transition-colors hidden sm:block">
              <Search size={20} />
            </button>
            <button className="text-ink hover:text-sage transition-colors">
              <User size={20} />
            </button>
            <Link to="/cart" className="text-ink hover:text-sage transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 bg-sage text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-black/5 py-4 px-4 space-y-4 text-sm font-medium uppercase tracking-widest">
          <Link to="/shop" className="block hover:text-sage transition-colors" onClick={() => setIsMenuOpen(false)}>Tienda</Link>
          <Link to="/collections" className="block hover:text-sage transition-colors" onClick={() => setIsMenuOpen(false)}>Colecciones</Link>
          <Link to="/about" className="block hover:text-sage transition-colors" onClick={() => setIsMenuOpen(false)}>Nosotros</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
