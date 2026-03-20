import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { ShoppingBag, ChevronRight, Heart, Share2, Info, Truck, RotateCcw } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center space-y-6">
        <h2 className="text-2xl font-display font-light">Producto no encontrado</h2>
        <Link to="/shop" className="bg-ink text-white px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-sage transition-colors">
          Volver a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-ink/40 mb-12">
        <Link to="/" className="hover:text-sage transition-colors">Inicio</Link>
        <ChevronRight size={10} />
        <Link to="/shop" className="hover:text-sage transition-colors">Tienda</Link>
        <ChevronRight size={10} />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Product Gallery */}
        <div className="space-y-8">
          <div className="aspect-[3/4] bg-cream overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="aspect-[3/4] bg-cream overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800" 
                alt="Detail 1"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-[3/4] bg-cream overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=800" 
                alt="Detail 2"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col space-y-10">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-sage">{product.category}</span>
                <h1 className="text-4xl md:text-5xl font-display font-light tracking-tight leading-tight">{product.name}</h1>
              </div>
              <div className="flex space-x-4">
                <button className="text-ink/40 hover:text-sage transition-colors"><Heart size={20} /></button>
                <button className="text-ink/40 hover:text-sage transition-colors"><Share2 size={20} /></button>
              </div>
            </div>
            <p className="text-2xl font-medium text-ink">${product.price.toFixed(2)}</p>
          </div>

          <p className="text-sm text-ink/60 leading-relaxed font-light">
            {product.description}
          </p>

          {/* Selection */}
          <div className="space-y-8">
            {/* Colors */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-widest">Color: <span className="text-ink/40">{selectedColor}</span></span>
              </div>
              <div className="flex space-x-4">
                {product.colors.map((color) => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 transition-all duration-300 p-1 ${selectedColor === color ? 'border-sage scale-110' : 'border-transparent hover:border-black/10'}`}
                  >
                    <div 
                      className="w-full h-full rounded-full" 
                      style={{ backgroundColor: color.toLowerCase() === 'sage' ? '#94A187' : color.toLowerCase() === 'sand' ? '#D9C5B2' : color.toLowerCase() === 'cream' ? '#F5F2ED' : color.toLowerCase() }}
                    ></div>
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-widest">Talla: <span className="text-ink/40">{selectedSize}</span></span>
                <button className="text-[10px] uppercase tracking-widest text-ink/40 hover:text-sage transition-colors underline underline-offset-4">Guía de Tallas</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[56px] h-12 flex items-center justify-center text-xs font-bold uppercase tracking-widest border transition-all duration-300 ${selectedSize === size ? 'bg-ink text-white border-ink' : 'bg-white text-ink border-black/10 hover:border-sage'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <div className="flex items-center border border-black/10 h-16 px-6 space-x-8">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-ink/40 hover:text-sage transition-colors">-</button>
                <span className="text-sm font-bold w-4 text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="text-ink/40 hover:text-sage transition-colors">+</button>
              </div>
              <button className="flex-1 bg-ink text-white h-16 text-xs font-bold uppercase tracking-widest hover:bg-sage transition-all duration-300 flex items-center justify-center group">
                Añadir a la Bolsa
                <ShoppingBag size={18} className="ml-3 transform group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>

          {/* Info Accordions */}
          <div className="border-t border-black/5 pt-10 space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-cream p-3 rounded-full text-sage"><Truck size={20} /></div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-widest">Envío Gratuito</h4>
                <p className="text-xs text-ink/60 leading-relaxed">En pedidos superiores a $150. Entrega estimada en 3-5 días hábiles.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-cream p-3 rounded-full text-sage"><RotateCcw size={20} /></div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-widest">Devoluciones Fáciles</h4>
                <p className="text-xs text-ink/60 leading-relaxed">Tienes 30 días para devolver tu pedido de forma totalmente gratuita.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-cream p-3 rounded-full text-sage"><Info size={20} /></div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-widest">Cuidado de la Prenda</h4>
                <p className="text-xs text-ink/60 leading-relaxed">Lavar a mano o en ciclo delicado con agua fría. No usar secadora.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
