import React from 'react';
import { Product } from '../types';
import { ShoppingBag, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group relative space-y-4">
      {/* Image Container */}
      <div className="aspect-[3/4] overflow-hidden bg-cream relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          <Link 
            to={`/product/${product.id}`}
            className="bg-white text-ink p-4 rounded-full hover:bg-sage hover:text-white transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
          >
            <Eye size={20} />
          </Link>
          <button className="bg-white text-ink p-4 rounded-full hover:bg-sage hover:text-white transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75">
            <ShoppingBag size={20} />
          </button>
        </div>

        {/* Badge */}
        <div className="absolute top-4 left-4 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-ink">
          Nuevo
        </div>
      </div>

      {/* Info */}
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-medium text-ink/80 group-hover:text-sage transition-colors">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <span className="text-sm font-bold text-ink">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-xs text-ink/40 uppercase tracking-widest">{product.category}</p>
      </div>

      {/* Color Dots */}
      <div className="flex space-x-2 pt-1">
        {product.colors.map((color, idx) => (
          <div 
            key={idx} 
            className={`w-2 h-2 rounded-full border border-black/10`}
            style={{ backgroundColor: color.toLowerCase() === 'sage' ? '#94A187' : color.toLowerCase() === 'sand' ? '#D9C5B2' : color.toLowerCase() === 'cream' ? '#F5F2ED' : color.toLowerCase() }}
            title={color}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default ProductCard;
