import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ShoppingCart, Zap } from 'lucide-react';

// --- Mocking useTranslation for the sake of this component ---
const useTranslation = () => {
  return {
    t: (key) => {
      const dict = {
        'hero.title': 'The Future of Tech is Here',
        'hero.subtitle': 'Discover the latest laptops, smartphones, and accessories tailored for professionals and gamers.',
        'hero.cta': 'Shop Now',
        'categories.title': 'Shop by Category',
        'flash.title': '⚡ Flash Sales',
        'flash.endsIn': 'Ends in:',
        'featured.title': 'Featured Products',
        'newsletter.title': 'Subscribe & Get 10% Off',
        'newsletter.subtitle': 'Be the first to know about exclusive deals, new arrivals, and tech news.',
        'newsletter.placeholder': 'Enter your email address',
        'newsletter.button': 'Subscribe'
      };
      return dict[key] || key;
    },
    i18n: { dir: () => 'ltr' } // Can toggle to 'rtl' to test
  };
};

// --- Mock Data ---
const heroSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    title: 'MacBook Pro M3 Max',
    subtitle: 'Mind-blowing speed. Unbelievable battery life.',
    color: 'from-gray-900 to-black'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    title: 'iPhone 15 Pro Titanium',
    subtitle: 'Forged in titanium. The ultimate iPhone.',
    color: 'from-blue-900 to-indigo-900'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    title: 'Sony WH-1000XM5',
    subtitle: 'Industry-leading noise cancellation.',
    color: 'from-slate-800 to-gray-800'
  }
];

const categories = [
  { id: 1, name: 'Laptops & PCs', icon: '💻', count: '120+ Products', color: 'bg-blue-500/10 text-blue-500', link: '/laptops' },
  { id: 2, name: 'Smartphones', icon: '📱', count: '85+ Products', color: 'bg-teal-500/10 text-teal-500', link: '/mobiles' },
  { id: 3, name: 'Audio & Wearables', icon: '🎧', count: '45+ Products', color: 'bg-orange-500/10 text-orange-500', link: '/accessories' },
  { id: 4, name: 'Gaming Consoles', icon: '🎮', count: '30+ Products', color: 'bg-purple-500/10 text-purple-500', link: '/accessories' },
];

const featuredProducts = [
  { id: 1, name: 'Apple MacBook Air M2', price: '45,000 EGP', originalPrice: '48,000 EGP', rating: 4.9, reviews: 124, image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', badge: 'Best Seller' },
  { id: 2, name: 'Samsung Galaxy S24 Ultra', price: '52,000 EGP', originalPrice: null, rating: 4.8, reviews: 89, image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', badge: 'New' },
  { id: 3, name: 'Sony PlayStation 5', price: '28,500 EGP', originalPrice: '32,000 EGP', rating: 4.9, reviews: 342, image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', badge: '10% OFF' },
  { id: 4, name: 'Apple Watch Series 9', price: '18,000 EGP', originalPrice: null, rating: 4.7, reviews: 56, image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', badge: null },
];

export const HomePage = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === 'rtl';
  
  // Hero Slider State
  const [currentSlide, setCurrentSlide] = useState(0);

  // Flash Sale Timer State
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 25, seconds: 40 });

  // Auto-play Slider
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(slideInterval);
  }, []);

  // Countdown Timer Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide(prev => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide(prev => (prev === 0 ? heroSlides.length - 1 : prev - 1));

  return (
    <div className={`flex flex-col gap-12 pb-12 ${isRTL ? 'rtl' : 'ltr'}`} dir={i18n.dir()}>
      
      {/* 1. Hero Slider Section */}
      <section className="relative w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl group">
        {heroSlides.map((slide, index) => (
          <div 
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} opacity-80 mix-blend-multiply`}></div>
            <img src={slide.image} alt={slide.title} className="absolute inset-0 w-full h-full object-cover z-[-1]" />
            
            <div className="absolute inset-0 flex flex-col justify-center items-start p-8 md:p-16 max-w-2xl z-20">
              <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-white uppercase bg-[var(--color-accent)] rounded-full animate-fade-in-up">
                New Arrival
              </span>
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight drop-shadow-lg transform transition-all duration-700 translate-y-0">
                {slide.title}
              </h2>
              <p className="text-lg md:text-xl text-gray-200 mb-8 drop-shadow-md max-w-lg">
                {slide.subtitle}
              </p>
              <button className="btn-primary flex items-center gap-2 text-lg shadow-lg shadow-primary/30 hover:scale-105">
                {t('hero.cta')}
                <svg className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all focus:outline-none">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all focus:outline-none">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
        </button>

        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {heroSlides.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === idx ? 'w-8 bg-[var(--color-accent)]' : 'bg-white/50 hover:bg-white'}`}
            />
          ))}
        </div>
      </section>

      {/* 2. Categories Section */}
      <section>
        <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
          {t('categories.title')}
          <div className="h-1 w-12 bg-[var(--color-primary)] rounded-full"></div>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map(cat => (
            <Link to={cat.link} key={cat.id} className="card p-6 flex flex-col items-center justify-center text-center cursor-pointer group hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4 transition-transform duration-300 group-hover:scale-110 ${cat.color}`}>
                {cat.icon}
              </div>
              <h4 className="font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">{cat.name}</h4>
              <p className="text-sm text-[var(--color-text-secondary)] mt-1">{cat.count}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Flash Sales Section */}
      <section className="bg-gradient-to-r from-[var(--color-surface)] to-[var(--color-background)] border border-[var(--color-border)] rounded-3xl p-6 md:p-8 shadow-sm relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[var(--color-accent)]/10 rounded-full blur-3xl"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 relative z-10">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <h3 className="text-3xl font-extrabold text-[var(--color-text-primary)] tracking-tight">
              {t('flash.title')}
            </h3>
            <span className="animate-pulse bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 px-3 py-1 rounded-full text-sm font-bold">
              Live Now
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-[var(--color-text-secondary)] font-medium">{t('flash.endsIn')}</span>
            <div className="flex gap-2">
              <div className="bg-[var(--color-primary)] text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold shadow-lg">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <span className="text-xl font-bold text-[var(--color-primary)]">:</span>
              <div className="bg-[var(--color-primary)] text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold shadow-lg">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <span className="text-xl font-bold text-[var(--color-primary)]">:</span>
              <div className="bg-[var(--color-accent)] text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold shadow-lg animate-pulse">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>

        {/* Flash Sale Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {featuredProducts.map(product => (
            <div key={product.id} className="card bg-[var(--color-surface)] group relative">
              {/* Badges */}
              {product.badge && (
                <div className="absolute top-3 left-3 z-20">
                  <span className={`px-2 py-1 text-xs font-bold text-white rounded-md ${product.badge.includes('OFF') ? 'bg-[var(--color-danger)]' : 'bg-[var(--color-primary)]'}`}>
                    {product.badge}
                  </span>
                </div>
              )}
              {/* Wishlist Button */}
              <button className="absolute top-3 right-3 z-20 p-2 bg-white/80 dark:bg-black/50 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-all opacity-0 group-hover:opacity-100 focus:opacity-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </button>

              <div className="relative h-40 p-3 flex items-center justify-center overflow-hidden bg-white dark:bg-gray-800 border-b border-[var(--color-border)] rounded-t-xl">
                <img src={product.image} alt={product.name} className="object-contain max-h-full transition-transform duration-500 group-hover:scale-110" />
              </div>
              
              <div className="p-3">
                <div className="flex items-center gap-1 mb-1.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                  <span className="text-[10px] text-[var(--color-text-secondary)]">({product.reviews})</span>
                </div>
                <h4 className="font-semibold text-[var(--color-text-primary)] text-sm mb-1.5 line-clamp-2 min-h-[40px] group-hover:text-[var(--color-primary)] transition-colors leading-snug">
                  {product.name}
                </h4>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-extrabold text-base text-[var(--color-text-primary)]">{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-[var(--color-text-secondary)] line-through">{product.originalPrice}</span>
                  )}
                </div>
                
                {/* Progress Bar for stock */}
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2 overflow-hidden">
                  <div className="bg-[var(--color-accent)] h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <p className="text-xs text-[var(--color-text-secondary)] mb-4">Only 12 items left!</p>

                <div className="grid grid-cols-3 gap-2 mt-2">
                  <Link to="/product" className="flex flex-col items-center justify-center py-1.5 bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all group/btn shadow-sm hover:shadow">
                    <Eye className="w-4 h-4 mb-0.5 group-hover/btn:scale-110 transition-transform" />
                    <span className="text-[9px] font-bold uppercase tracking-wide">View</span>
                  </Link>
                  <button className="flex flex-col items-center justify-center py-1.5 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded-lg text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all group/btn shadow-sm hover:shadow">
                    <ShoppingCart className="w-4 h-4 mb-0.5 group-hover/btn:scale-110 transition-transform" />
                    <span className="text-[9px] font-bold uppercase tracking-wide">Cart</span>
                  </button>
                  <Link to="/checkout" className="flex flex-col items-center justify-center py-1.5 bg-[var(--color-accent)] rounded-lg text-white hover:brightness-110 transition-all shadow-md group/btn">
                    <Zap className="w-4 h-4 mb-0.5 group-hover/btn:scale-110 transition-transform" />
                    <span className="text-[9px] font-bold uppercase tracking-wide">Buy</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Newsletter Banner */}
      <section className="bg-[var(--color-primary)] rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl mt-8">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-64 h-64 bg-[var(--color-accent)] opacity-20 rounded-full blur-2xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white max-w-lg text-center md:text-left">
            <h3 className="text-3xl font-extrabold mb-3">{t('newsletter.title')}</h3>
            <p className="text-blue-100 text-lg">{t('newsletter.subtitle')}</p>
          </div>
          <form className="w-full max-w-md flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder={t('newsletter.placeholder')} 
              className="flex-grow px-5 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-white/30 text-[var(--color-text-primary)]"
              required
            />
            <button type="submit" className="bg-[var(--color-accent)] hover:brightness-110 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg active:scale-95 whitespace-nowrap">
              {t('newsletter.button')}
            </button>
          </form>
        </div>
      </section>

    </div>
  );
};
