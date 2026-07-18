import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ShoppingCart, Zap, Star, LayoutGrid, List } from 'lucide-react';

import { productService } from '../../services/api';

export const LaptopsPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await productService.getProducts();
        // Since seed categories are random, we'll just show all products for the demo.
        // In reality you'd filter: data.products.filter(p => p.category.name === 'Laptop')
        setProducts(data.products || data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  
  const [priceRange, setPriceRange] = useState(150000);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedRam, setSelectedRam] = useState([]);
  const [minRating, setMinRating] = useState(0);

  const [hoveredProduct, setHoveredProduct] = useState(null);

  const handleBrandToggle = (brand) => setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  const handleRamToggle = (ram) => setSelectedRam(prev => prev.includes(ram) ? prev.filter(r => r !== ram) : [...prev, ram]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => (p.basePrice || 0) <= priceRange && (!selectedBrands.length || selectedBrands.includes(p.brand)))
    .sort((a, b) => sortBy === 'price-asc' ? (a.basePrice || 0) - (b.basePrice || 0) : sortBy === 'price-desc' ? (b.basePrice || 0) - (a.basePrice || 0) : -1);
  }, [products, priceRange, selectedBrands, selectedRam, minRating, sortBy]);

  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-slide-in-right">
      
      {/* 1. Left Sidebar: Filters */}
      <aside className="w-full lg:w-1/4 flex-shrink-0">
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 shadow-sm sticky top-24">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Laptops Filters</h2>
            <button onClick={() => { setPriceRange(150000); setSelectedBrands([]); setSelectedRam([]); setMinRating(0); }} className="text-sm text-[var(--color-primary)] hover:underline">Reset</button>
          </div>

          <div className="mb-8">
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">Price Range</h3>
            <input type="range" min="10000" max="150000" step="5000" value={priceRange} onChange={(e) => setPriceRange(Number(e.target.value))} className="w-full accent-[var(--color-primary)] h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
            <div className="flex justify-between mt-2 text-sm text-[var(--color-text-secondary)]">
              <span>10K</span><span className="font-bold text-[var(--color-primary)]">Up to {priceRange.toLocaleString()}</span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">Brand</h3>
            <div className="space-y-3">
              {['Apple', 'Dell', 'Lenovo', 'ASUS', 'HP'].map(brand => (
                <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => handleBrandToggle(brand)} className="w-5 h-5 rounded border-gray-300 text-[var(--color-primary)] focus:ring-[var(--color-primary)]" />
                  <span className="text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)] transition-colors">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">RAM</h3>
            <div className="flex flex-wrap gap-2">
              {['8GB', '16GB', '32GB'].map(ram => (
                <button key={ram} onClick={() => handleRamToggle(ram)} className={`px-3 py-1.5 text-sm rounded-lg border transition-all ${selectedRam.includes(ram) ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]' : 'bg-transparent text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'}`}>{ram}</button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* 2. Main Area */}
      <section className="w-full lg:w-3/4 flex flex-col gap-6">
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4 shadow-sm flex justify-between items-center">
          <p className="text-[var(--color-text-secondary)] font-medium">Showing <span className="font-bold text-[var(--color-text-primary)]">{filteredProducts.length}</span> Laptops</p>
          <div className="flex items-center gap-4">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-sm rounded-lg p-2 outline-none cursor-pointer">
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <div className="hidden sm:flex bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg p-1">
              <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-[var(--color-surface)] text-[var(--color-primary)] shadow-sm' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}><LayoutGrid className="w-5 h-5"/></button>
              <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-[var(--color-surface)] text-[var(--color-primary)] shadow-sm' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}><List className="w-5 h-5"/></button>
            </div>
          </div>
        </div>

        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' : 'flex flex-col gap-6'}>
          {filteredProducts.map(product => (
            <div key={product._id} className={`card group relative bg-[var(--color-surface)] ${viewMode === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col'}`} onMouseEnter={() => setHoveredProduct(product._id)} onMouseLeave={() => setHoveredProduct(null)}>
              
              <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
                {product.oldPrice && <span className="px-2 py-1 text-xs font-bold text-white bg-[var(--color-danger)] rounded-md shadow-sm">Sale</span>}
              </div>

              <div className={`relative bg-white dark:bg-gray-800 flex items-center justify-center p-4 border-b sm:border-b-0 sm:border-r border-[var(--color-border)] overflow-hidden ${viewMode === 'list' ? 'w-full sm:w-1/3 min-h-[200px]' : 'h-48'}`}>
                <img src={hoveredProduct === product._id && product.images?.[1] ? product.images[1] : (product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=60')} alt={product.name} className={`object-contain max-h-full transition-all duration-700 ${hoveredProduct === product._id ? 'scale-110' : 'scale-100'}`} />
              </div>
              
              <div className={`p-4 flex flex-col justify-between ${viewMode === 'list' ? 'w-full sm:w-2/3' : 'flex-grow'}`}>
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-[var(--color-primary)] uppercase mb-1">{product.brand}</div>
                  <Link to="/product" className="font-bold text-[var(--color-text-primary)] text-base mb-1.5 line-clamp-2 hover:text-[var(--color-primary)] transition-colors cursor-pointer block leading-tight">{product.name}</Link>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {product.tags?.map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 rounded bg-[var(--color-background)] border border-[var(--color-border)]">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="font-extrabold text-xl text-[var(--color-text-primary)]">{(product.basePrice || 0).toLocaleString()} EGP</span>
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
      </section>
    </div>
  );
};
