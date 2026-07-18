import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ShoppingCart, Zap, Timer, Tag, Percent } from 'lucide-react';

import { productService } from '../../services/api';

export const OffersPage = () => {
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 48, minutes: 0, seconds: 0 });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch offers
  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const { data } = await productService.getProducts();
        // Since we don't have a real discount field, we'll slice a random chunk
        setProducts((data.products || data).slice(0, 8));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOffers();
  }, []);

  // Mock Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-fade-in-up">
      
      {/* Hero Section */}
      <div className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-r from-red-600 via-orange-500 to-red-500 mb-12 shadow-2xl flex flex-col md:flex-row items-center">
        {/* Abstract Background Vectors */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg className="absolute left-0 top-0 h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon fill="currentColor" className="text-white" points="0,100 100,0 100,100" />
          </svg>
        </div>

        <div className="relative z-10 p-8 md:p-12 lg:p-16 text-white w-full md:w-1/2 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-bold w-max mb-6 border border-white/30">
            <Tag className="w-4 h-4" /> Mega Sale Event
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight drop-shadow-lg">
            Flash <span className="text-yellow-300">Deals</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-md font-medium">
            Save up to 40% on top-tier electronics. Limited stock available. Don't miss out!
          </p>
          
          {/* Countdown */}
          <div className="flex items-center gap-4 bg-black/30 w-max px-6 py-4 rounded-2xl backdrop-blur-sm border border-white/10 shadow-inner">
            <Timer className="w-8 h-8 text-yellow-300 animate-pulse" />
            <div className="flex items-center gap-3 text-center">
              <div>
                <span className="block text-2xl font-black font-mono">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-white/70">Hours</span>
              </div>
              <span className="text-2xl font-black mb-4">:</span>
              <div>
                <span className="block text-2xl font-black font-mono">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-white/70">Mins</span>
              </div>
              <span className="text-2xl font-black mb-4">:</span>
              <div>
                <span className="block text-2xl font-black font-mono">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-white/70">Secs</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full md:w-1/2 h-64 md:h-full min-h-[300px] flex items-center justify-center p-8">
            <img 
              src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80" 
              alt="Sale Items" 
              className="object-contain w-full h-full drop-shadow-2xl hover:scale-105 transition-transform duration-700"
            />
            {/* Floating percentage badge */}
            <div className="absolute top-1/4 right-1/4 bg-yellow-400 text-black w-24 h-24 rounded-full flex flex-col items-center justify-center font-black shadow-2xl rotate-12 animate-bounce">
              <span className="text-3xl leading-none">40%</span>
              <span className="text-sm uppercase tracking-wide">Off</span>
            </div>
        </div>
      </div>

      {/* Filters/Categories bar */}
      <div className="flex flex-wrap items-center justify-between mb-8 gap-4 bg-[var(--color-surface)] p-4 rounded-2xl border border-[var(--color-border)] shadow-sm">
        <div className="flex items-center gap-2">
          <Percent className="w-5 h-5 text-red-500" />
          <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Exclusive Offers</h2>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-1.5 rounded-lg text-sm font-bold bg-[var(--color-primary)] text-white shadow-md">All Deals</button>
          <button className="px-4 py-1.5 rounded-lg text-sm font-bold bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">Laptops</button>
          <button className="px-4 py-1.5 rounded-lg text-sm font-bold bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">Mobiles</button>
        </div>
      </div>

      {/* Grid of Offers using the Compact Design */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(product => (
          <div key={product._id} className="card group relative bg-[var(--color-surface)] flex flex-col" onMouseEnter={() => setHoveredProduct(product._id)} onMouseLeave={() => setHoveredProduct(null)}>
            
            {/* Sale Badge */}
            <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
              <span className="px-2 py-1 text-xs font-bold text-white bg-[var(--color-danger)] rounded-md shadow-sm border border-red-400 flex items-center gap-1">
                <Tag className="w-3 h-3" /> Save {product.discount || 15}%
              </span>
            </div>

            {/* Compact Image Box */}
            <div className="relative bg-white dark:bg-gray-800 flex items-center justify-center p-4 border-b border-[var(--color-border)] overflow-hidden h-48">
              <img 
                src={product.images && product.images.length > 0 ? product.images[0] : 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=500&q=60'} 
                alt={product.name} 
                className={`object-contain max-h-full transition-all duration-700 ${hoveredProduct === product._id ? 'scale-110' : 'scale-100'}`} 
              />
            </div>
            
            {/* Compact Content */}
            <div className="p-4 flex flex-col flex-grow">
              <div>
                <div className="text-[10px] font-bold tracking-wider text-[var(--color-primary)] uppercase mb-1">{product.brand}</div>
                <Link to="/product" className="font-bold text-[var(--color-text-primary)] text-base mb-1.5 line-clamp-2 hover:text-[var(--color-primary)] transition-colors cursor-pointer block leading-tight">{product.name}</Link>
                <div className="flex flex-wrap gap-2 mb-3">
                  {product.tags?.map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 rounded bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-secondary)] font-medium">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="mt-auto">
                {/* Horizontal Pricing Layout */}
                <div className="mb-3 flex items-center gap-2">
                  <span className="font-extrabold text-xl text-red-500 dark:text-red-400">{(product.basePrice || 0).toLocaleString()} EGP</span>
                  <span className="text-xs text-[var(--color-text-secondary)] line-through">{((product.basePrice || 0) * 1.15).toLocaleString()} EGP</span>
                </div>
                
                {/* Stock Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs font-bold text-[var(--color-text-secondary)] mb-1">
                    <span>Available: {product.stock}</span>
                    <span className="text-red-500">Almost Sold Out!</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                    <div className="bg-red-500 h-1.5 rounded-full" style={{ width: `${(product.stock / 20) * 100}%` }}></div>
                  </div>
                </div>
                
                {/* The 3 New Action Buttons */}
                <div className="grid grid-cols-3 gap-2">
                  <Link to="/product" className="flex flex-col items-center justify-center py-1.5 bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all group/btn shadow-sm hover:shadow">
                    <Eye className="w-4 h-4 mb-0.5 group-hover/btn:scale-110 transition-transform" />
                    <span className="text-[9px] font-bold uppercase tracking-wide">View</span>
                  </Link>
                  <button className="flex flex-col items-center justify-center py-1.5 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded-lg text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all group/btn shadow-sm hover:shadow">
                    <ShoppingCart className="w-4 h-4 mb-0.5 group-hover/btn:scale-110 transition-transform" />
                    <span className="text-[9px] font-bold uppercase tracking-wide">Add Cart</span>
                  </button>
                  <Link to="/checkout" className="flex flex-col items-center justify-center py-1.5 bg-[var(--color-accent)] rounded-lg text-white hover:brightness-110 transition-all shadow-md group/btn">
                    <Zap className="w-4 h-4 mb-0.5 group-hover/btn:scale-110 transition-transform" />
                    <span className="text-[9px] font-bold uppercase tracking-wide">Buy Now</span>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
