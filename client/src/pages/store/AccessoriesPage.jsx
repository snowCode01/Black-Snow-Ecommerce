import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ShoppingCart, Zap, LayoutGrid, List } from 'lucide-react';

const ACCESSORIES = [
  { id: 301, name: 'Sony WH-1000XM5 Wireless Headphones', brand: 'Sony', price: 18500, oldPrice: 20000, rating: 4.8, stock: 25, specs: { type: 'Audio' }, images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=500&q=60', 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=500&q=60'] },
  { id: 302, name: 'Logitech MX Master 3S Mouse', brand: 'Logitech', price: 4500, oldPrice: null, rating: 4.9, stock: 40, specs: { type: 'Peripherals' }, images: ['https://images.unsplash.com/photo-1527814050087-37938154733c?auto=format&fit=crop&w=500&q=60', 'https://images.unsplash.com/photo-1527814050087-37938154733c?auto=format&fit=crop&w=500&q=60'] },
  { id: 303, name: 'Anker 737 Power Bank (24K)', brand: 'Anker', price: 6500, oldPrice: 7000, rating: 4.7, stock: 12, specs: { type: 'Charging' }, images: ['https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=500&q=60', 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=500&q=60'] },
];

export const AccessoriesPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');
  
  const [priceRange, setPriceRange] = useState(30000);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const handleBrandToggle = (brand) => setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  const handleTypeToggle = (type) => setSelectedTypes(prev => prev.includes(type) ? prev.filter(x => x !== type) : [...prev, type]);

  const filteredProducts = useMemo(() => {
    return ACCESSORIES.filter(p => p.price <= priceRange && (!selectedBrands.length || selectedBrands.includes(p.brand)) && (!selectedTypes.length || selectedTypes.includes(p.specs.type)))
    .sort((a, b) => sortBy === 'price-asc' ? a.price - b.price : sortBy === 'price-desc' ? b.price - a.price : sortBy === 'rating' ? b.rating - a.rating : b.id - a.id);
  }, [priceRange, selectedBrands, selectedTypes, sortBy]);

  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-fade-in-scale">
      <aside className="w-full lg:w-1/4 flex-shrink-0">
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 shadow-sm sticky top-24">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Accessories Filters</h2>
            <button onClick={() => { setPriceRange(30000); setSelectedBrands([]); setSelectedTypes([]); }} className="text-sm text-[var(--color-primary)] hover:underline">Reset</button>
          </div>

          <div className="mb-8">
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">Price Range</h3>
            <input type="range" min="500" max="30000" step="500" value={priceRange} onChange={(e) => setPriceRange(Number(e.target.value))} className="w-full accent-[var(--color-primary)] h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
            <div className="flex justify-between mt-2 text-sm text-[var(--color-text-secondary)]">
              <span>500</span><span className="font-bold text-[var(--color-primary)]">Up to {priceRange.toLocaleString()}</span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">Brand</h3>
            <div className="space-y-3">
              {['Sony', 'Logitech', 'Anker', 'Apple'].map(brand => (
                <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => handleBrandToggle(brand)} className="w-5 h-5 rounded border-gray-300 text-[var(--color-primary)] focus:ring-[var(--color-primary)]" />
                  <span className="text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)] transition-colors">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">Accessory Type</h3>
            <div className="flex flex-wrap gap-2">
              {['Audio', 'Peripherals', 'Charging', 'Cases'].map(t => (
                <button key={t} onClick={() => handleTypeToggle(t)} className={`px-3 py-1.5 text-sm rounded-lg border transition-all ${selectedTypes.includes(t) ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]' : 'bg-transparent text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'}`}>{t}</button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      <section className="w-full lg:w-3/4 flex flex-col gap-6">
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4 shadow-sm flex justify-between items-center">
          <p className="text-[var(--color-text-secondary)] font-medium">Showing <span className="font-bold text-[var(--color-text-primary)]">{filteredProducts.length}</span> Accessories</p>
          <div className="flex items-center gap-4">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-sm rounded-lg p-2 outline-none cursor-pointer">
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <div className="hidden sm:flex bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg p-1">
              <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-[var(--color-surface)] text-[var(--color-primary)] shadow-sm' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}><LayoutGrid className="w-5 h-5"/></button>
              <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-[var(--color-surface)] text-[var(--color-primary)] shadow-sm' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}><List className="w-5 h-5"/></button>
            </div>
          </div>
        </div>

        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' : 'flex flex-col gap-6'}>
          {filteredProducts.map(product => (
            <div key={product.id} className={`card group relative bg-[var(--color-surface)] ${viewMode === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col'}`} onMouseEnter={() => setHoveredProduct(product.id)} onMouseLeave={() => setHoveredProduct(null)}>
              <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
                {product.oldPrice && <span className="px-2 py-1 text-xs font-bold text-white bg-[var(--color-danger)] rounded-md shadow-sm">Sale</span>}
              </div>
              <div className={`relative bg-white dark:bg-gray-800 flex items-center justify-center p-4 border-b sm:border-b-0 sm:border-r border-[var(--color-border)] overflow-hidden ${viewMode === 'list' ? 'w-full sm:w-1/3 min-h-[200px]' : 'h-48'}`}>
                <img src={hoveredProduct === product.id && product.images[1] ? product.images[1] : product.images[0]} alt={product.name} className={`object-contain max-h-full transition-all duration-700 ${hoveredProduct === product.id ? 'scale-110' : 'scale-100'}`} />
              </div>
              <div className={`p-4 flex flex-col justify-between ${viewMode === 'list' ? 'w-full sm:w-2/3' : 'flex-grow'}`}>
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-[var(--color-primary)] uppercase mb-1">{product.brand}</div>
                  <Link to="/product" className="font-bold text-[var(--color-text-primary)] text-base mb-1.5 line-clamp-2 hover:text-[var(--color-primary)] transition-colors cursor-pointer block leading-tight">{product.name}</Link>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="text-xs px-2 py-1 rounded bg-[var(--color-background)] border border-[var(--color-border)]">{product.specs.type}</span>
                  </div>
                </div>
                <div className="mt-auto">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="font-extrabold text-xl text-[var(--color-text-primary)]">{product.price.toLocaleString()} EGP</span>
                    {product.oldPrice && <span className="text-xs text-[var(--color-text-secondary)] line-through">{product.oldPrice.toLocaleString()} EGP</span>}
                  </div>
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
