import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { Filter, ChevronDown, Grid, List } from 'lucide-react';

const ProductList: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const categories = ['Todos', 'Vestidos', 'Camisas', 'Pantalones', 'Tops'];

  const filteredProducts = selectedCategory === 'Todos' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0">
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-sage">Colección 2024</span>
          <h1 className="text-5xl md:text-7xl font-display font-light tracking-tight leading-tight">Nuestra Colección</h1>
        </div>
        <p className="text-sm text-ink/40 uppercase tracking-widest">({filteredProducts.length} Productos)</p>
      </div>

      {/* Filters & Sorting */}
      <div className="flex flex-col md:flex-row justify-between items-center py-8 border-y border-black/5 mb-16 space-y-6 md:space-y-0">
        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-widest text-ink/40">
          {categories.map((cat) => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`hover:text-sage transition-colors ${selectedCategory === cat ? 'text-ink border-b border-sage pb-1' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* View & Sort */}
        <div className="flex items-center space-x-12">
          <div className="flex items-center space-x-4 text-ink/40">
            <button className="hover:text-sage transition-colors"><Grid size={18} /></button>
            <button className="hover:text-sage transition-colors"><List size={18} /></button>
          </div>
          <button className="flex items-center text-[10px] font-bold uppercase tracking-widest text-ink hover:text-sage transition-colors">
            Filtrar
            <Filter size={14} className="ml-2" />
          </button>
          <button className="flex items-center text-[10px] font-bold uppercase tracking-widest text-ink hover:text-sage transition-colors">
            Ordenar por
            <ChevronDown size={14} className="ml-2" />
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-24 flex justify-center items-center space-x-8 text-[10px] font-bold uppercase tracking-widest">
        <button className="text-ink/20 cursor-not-allowed">Anterior</button>
        <div className="flex space-x-6">
          <button className="text-ink border-b border-sage pb-1">01</button>
          <button className="text-ink/40 hover:text-sage transition-colors">02</button>
          <button className="text-ink/40 hover:text-sage transition-colors">03</button>
        </div>
        <button className="text-ink hover:text-sage transition-colors">Siguiente</button>
      </div>
    </div>
  );
};

export default ProductList;
