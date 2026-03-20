import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Trash2, ArrowRight, ChevronLeft } from 'lucide-react';
import { PRODUCTS } from '../constants';

const Cart: React.FC = () => {
  // Mock cart items
  const cartItems = [
    { ...PRODUCTS[0], quantity: 1, selectedColor: 'Sage', selectedSize: 'M' },
    { ...PRODUCTS[1], quantity: 2, selectedColor: 'Sand', selectedSize: 'L' }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : 15.00;
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 space-y-4 md:space-y-0">
        <div className="space-y-2">
          <Link to="/shop" className="flex items-center text-[10px] uppercase tracking-widest text-ink/40 hover:text-sage transition-colors mb-4">
            <ChevronLeft size={12} className="mr-2" />
            Seguir Comprando
          </Link>
          <h1 className="text-4xl md:text-5xl font-display font-light tracking-tight leading-tight">Tu Bolsa de Compra</h1>
        </div>
        <p className="text-sm text-ink/40 uppercase tracking-widest">({cartItems.length} Artículos)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-12">
          {cartItems.map((item, idx) => (
            <div key={idx} className="flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-10 pb-12 border-b border-black/5 last:border-0">
              {/* Image */}
              <div className="w-full sm:w-48 aspect-[3/4] bg-cream overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Info */}
              <div className="flex-1 flex flex-col justify-between py-2">
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h3 className="text-lg font-display font-medium text-ink hover:text-sage transition-colors">
                        <Link to={`/product/${item.id}`}>{item.name}</Link>
                      </h3>
                      <p className="text-xs text-ink/40 uppercase tracking-widest">{item.category}</p>
                    </div>
                    <p className="text-lg font-bold text-ink">${item.price.toFixed(2)}</p>
                  </div>

                  <div className="flex flex-wrap gap-x-12 gap-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-ink/40">Color</span>
                      <p className="text-xs font-medium text-ink uppercase tracking-widest">{item.selectedColor}</p>
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-ink/40">Talla</span>
                      <p className="text-xs font-medium text-ink uppercase tracking-widest">{item.selectedSize}</p>
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-ink/40">Cantidad</span>
                      <div className="flex items-center space-x-4 pt-1">
                        <button className="text-ink/40 hover:text-sage transition-colors">-</button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button className="text-ink/40 hover:text-sage transition-colors">+</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-8">
                  <button className="text-[10px] uppercase tracking-widest text-ink/40 hover:text-red-500 transition-colors flex items-center">
                    <Trash2 size={12} className="mr-2" />
                    Eliminar
                  </button>
                  <p className="text-sm font-bold text-ink">Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-cream p-10 space-y-10">
            <h2 className="text-xl font-display font-bold tracking-tighter uppercase">Resumen del Pedido</h2>
            
            <div className="space-y-6">
              <div className="flex justify-between text-sm">
                <span className="text-ink/60">Subtotal</span>
                <span className="font-bold text-ink">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-ink/60">Envío</span>
                <span className="font-bold text-ink">{shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-ink/60">Impuestos</span>
                <span className="font-bold text-ink">$0.00</span>
              </div>
              <div className="pt-6 border-t border-black/10 flex justify-between items-end">
                <span className="text-xs font-bold uppercase tracking-widest">Total</span>
                <span className="text-2xl font-display font-bold text-ink">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-4">
              <button className="w-full bg-ink text-white h-16 text-xs font-bold uppercase tracking-widest hover:bg-sage transition-all duration-300 flex items-center justify-center group">
                Proceder al Pago
                <ArrowRight size={16} className="ml-3 transform group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-[10px] text-center text-ink/40 uppercase tracking-widest leading-relaxed">
                Envío gratuito en pedidos superiores a $150. <br />
                Devoluciones gratuitas en 30 días.
              </p>
            </div>

            {/* Promo Code */}
            <div className="pt-6 border-t border-black/10 space-y-4">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-ink">Código Promocional</h3>
              <div className="flex border-b border-ink/20 pb-2">
                <input 
                  type="text" 
                  placeholder="Introduce tu código" 
                  className="bg-transparent border-none focus:outline-none text-xs w-full uppercase tracking-widest"
                />
                <button className="text-xs font-bold uppercase tracking-widest text-ink hover:text-sage transition-colors">
                  Aplicar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
