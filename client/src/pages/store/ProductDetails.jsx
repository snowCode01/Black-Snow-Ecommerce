import React, { useState, useRef, useEffect } from 'react';
import { productService } from '../../services/api';

export const ProductDetails = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [mainImage, setMainImage] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedStorage, setSelectedStorage] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs', 'desc', 'reviews'
  
  // Image Zoom State
  const [zoomStyle, setZoomStyle] = useState({ display: 'none' });
  const imageRef = useRef(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await productService.getProducts();
        const p = data.products?.[0] || data?.[0];
        
        if (p) {
          // Map DB product to rich UI structure
          const formattedProduct = {
            id: p._id,
            title: p.name,
            brand: p.brand || 'Generic',
            basePrice: p.basePrice || 0,
            originalPrice: (p.basePrice || 0) * 1.15, // fake a discount
            rating: p.rating || 4.5,
            reviewsCount: p.numReviews || Math.floor(Math.random() * 100),
            description: p.description || 'No description available.',
            images: p.images?.length > 0 ? p.images : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'],
            colors: p.colors || [{ name: 'Space Black', value: '#1a1a1a' }, { name: 'Silver', value: '#e3e4e5' }],
            storage: p.storage || [{ size: '1TB SSD', priceOffset: 0 }, { size: '2TB SSD', priceOffset: 15000 }],
            specs: p.specs || [
              { label: 'Weight', value: p.weight ? `${p.weight} kg` : 'Unknown' },
              { label: 'Category', value: p.category?.name || 'Electronics' }
            ],
            reviews: p.reviews || []
          };
          
          setProduct(formattedProduct);
          setMainImage(formattedProduct.images[0]);
          setSelectedColor(formattedProduct.colors[0]);
          setSelectedStorage(formattedProduct.storage[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, []);

  // Zoom Handler
  const handleMouseMove = (e) => {
    if (!imageRef.current) return;
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `url(${mainImage})`,
      backgroundSize: '200%' // Zoom level
    });
  };

  const handleMouseLeave = () => setZoomStyle({ display: 'none' });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--color-background)]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary)]"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--color-background)] text-[var(--color-text-primary)]">
        <h2>Product not found</h2>
      </div>
    );
  }

  const currentPrice = product.basePrice + (selectedStorage?.priceOffset || 0);
  const discountPercent = product.originalPrice ? Math.round(((product.originalPrice - currentPrice) / product.originalPrice) * 100) : 0;

  return (
    <div className="bg-[var(--color-background)] pb-24 lg:pb-12 animate-fade-in-scale">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Breadcrumb */}
        <nav className="flex text-sm text-[var(--color-text-secondary)] mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li><a href="/" className="hover:text-[var(--color-primary)]">Home</a></li>
            <li><span className="mx-2">/</span></li>
            <li><a href="/laptops" className="hover:text-[var(--color-primary)]">Store</a></li>
            <li><span className="mx-2">/</span></li>
            <li className="text-[var(--color-text-primary)] font-semibold" aria-current="page">{product.brand}</li>
          </ol>
        </nav>

        {/* Top Product Section */}
        <div className="flex flex-col lg:flex-row gap-12 mb-16">
          
          {/* 1. Image Gallery */}
          <div className="w-full lg:w-1/2 flex flex-col-reverse lg:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`w-20 h-20 rounded-xl border-2 flex-shrink-0 overflow-hidden ${mainImage === img ? 'border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/30' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'} transition-all`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            
            {/* Main Image with Zoom */}
            <div 
              className="relative flex-grow bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden cursor-crosshair h-[400px] lg:h-[500px]"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              ref={imageRef}
            >
              <img src={mainImage} alt={product.title} className="w-full h-full object-contain p-8 transition-opacity duration-300" />
              {/* Zoom Overlay Layer */}
              <div 
                className="absolute inset-0 pointer-events-none transition-opacity duration-200"
                style={zoomStyle}
              ></div>
              
              {discountPercent > 0 && (
                <div className="absolute top-4 left-4 bg-[var(--color-danger)] text-white font-bold px-3 py-1 rounded-lg shadow-md">
                  -{discountPercent}% OFF
                </div>
              )}
            </div>
          </div>

          {/* 2. Product Info & Actions */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <h1 className="text-3xl lg:text-4xl font-extrabold text-[var(--color-text-primary)] mb-2">
              {product.title}
            </h1>
            
            {/* Ratings */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[var(--color-border)]">
              <div className="flex items-center text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <a href="#reviews" className="text-sm font-medium text-[var(--color-primary)] hover:underline">
                {product.reviewsCount} Reviews
              </a>
              <span className="text-[var(--color-text-secondary)] text-sm">|</span>
              <span className="text-[var(--color-success)] text-sm font-bold flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                In Stock
              </span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-end gap-4">
                <span className="text-4xl font-extrabold text-[var(--color-text-primary)]">
                  {currentPrice.toLocaleString()} <span className="text-lg">EGP</span>
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-[var(--color-text-secondary)] line-through mb-1">
                    {(product.originalPrice + (selectedStorage?.priceOffset || 0)).toLocaleString()} EGP
                  </span>
                )}
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] mt-2">Prices include VAT where applicable.</p>
            </div>

            {/* Variants: Color */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-bold text-[var(--color-text-primary)] uppercase tracking-wider mb-3">
                  Color: <span className="text-[var(--color-text-secondary)] font-normal ml-1">{selectedColor?.name}</span>
                </h3>
                <div className="flex gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select ${color.name}`}
                      className={`w-10 h-10 rounded-full p-1 border-2 transition-all ${selectedColor?.name === color.name ? 'border-[var(--color-primary)] scale-110' : 'border-transparent hover:border-[var(--color-border)]'}`}
                    >
                      <div className="w-full h-full rounded-full shadow-inner border border-black/10" style={{ backgroundColor: color.value }}></div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Variants: Storage */}
            {product.storage && product.storage.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-bold text-[var(--color-text-primary)] uppercase tracking-wider mb-3">Storage</h3>
                <div className="grid grid-cols-3 gap-3">
                  {product.storage.map(storage => (
                    <button
                      key={storage.size}
                      onClick={() => setSelectedStorage(storage)}
                      className={`py-3 px-4 rounded-xl border text-sm font-bold transition-all ${selectedStorage?.size === storage.size ? 'bg-[var(--color-primary)]/10 border-[var(--color-primary)] text-[var(--color-primary)] ring-1 ring-[var(--color-primary)]' : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-secondary)]'}`}
                    >
                      {storage.size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Desktop Add to Cart */}
            <div className="hidden lg:flex items-center gap-4 mb-6">
              {/* Quantity */}
              <div className="flex items-center border border-[var(--color-border)] rounded-xl bg-[var(--color-surface)] h-14">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors h-full flex items-center justify-center">−</button>
                <span className="w-10 text-center font-bold text-[var(--color-text-primary)]">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors h-full flex items-center justify-center">+</button>
              </div>
              
              <button className="flex-1 btn-primary h-14 text-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                Add to Cart - {(currentPrice * quantity).toLocaleString()} EGP
              </button>

              <button className="h-14 w-14 flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:text-red-500 hover:border-red-500 transition-all focus:outline-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <span className="text-sm font-medium text-[var(--color-text-secondary)]">2 Year Warranty</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <span className="text-sm font-medium text-[var(--color-text-secondary)]">14-Day Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tabs Section */}
        <div id="reviews" className="card mt-12 bg-[var(--color-surface)] overflow-hidden">
          <div className="flex border-b border-[var(--color-border)] overflow-x-auto hide-scrollbar">
            {['specs', 'desc', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-8 text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors border-b-2 ${activeTab === tab ? 'border-[var(--color-primary)] text-[var(--color-primary)] bg-[var(--color-primary)]/5' : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}
              >
                {tab === 'specs' ? 'Technical Specs' : tab === 'desc' ? 'Description' : `Reviews (${product.reviewsCount})`}
              </button>
            ))}
          </div>
          
          <div className="p-6 md:p-8 min-h-[300px]">
            {/* Technical Specs Tab */}
            {activeTab === 'specs' && (
              <div className="animate-fade-in-up">
                <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6">Technical Specifications</h3>
                <div className="overflow-hidden rounded-xl border border-[var(--color-border)]">
                  <table className="w-full text-left text-sm text-[var(--color-text-secondary)]">
                    <tbody>
                      {product.specs.map((spec, index) => (
                        <tr key={index} className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-background)] transition-colors">
                          <th className="px-6 py-4 font-bold text-[var(--color-text-primary)] bg-[var(--color-background)]/50 w-1/3">{spec.label}</th>
                          <td className="px-6 py-4">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Description Tab */}
            {activeTab === 'desc' && (
              <div className="animate-fade-in-up max-w-3xl">
                <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">Product Overview</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed text-lg mb-6">{product.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="p-6 bg-[var(--color-background)] rounded-2xl">
                    <h4 className="font-bold text-[var(--color-text-primary)] mb-2">High Quality Build</h4>
                    <p className="text-sm text-[var(--color-text-secondary)]">Experience the best in class build quality and durability with this amazing product.</p>
                  </div>
                  <div className="p-6 bg-[var(--color-background)] rounded-2xl">
                    <h4 className="font-bold text-[var(--color-text-primary)] mb-2">Advanced Connectivity</h4>
                    <p className="text-sm text-[var(--color-text-secondary)]">Always stay connected with the latest networking modules and ports.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="animate-fade-in-up">
                <div className="flex flex-col lg:flex-row gap-12">
                  <div className="lg:w-2/3 space-y-6">
                    <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6">Customer Reviews</h3>
                    {product.reviews.length === 0 ? (
                      <p className="text-[var(--color-text-secondary)]">No reviews yet.</p>
                    ) : (
                      product.reviews.map(review => (
                        <div key={review._id || review.id} className="pb-6 border-b border-[var(--color-border)] last:border-0">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center font-bold">
                                {(review.user || 'A').charAt(0)}
                              </div>
                              <div>
                                <p className="font-bold text-[var(--color-text-primary)]">{review.user || 'Anonymous'}</p>
                                <p className="text-xs text-[var(--color-text-secondary)]">{review.date || 'Recently'}</p>
                              </div>
                            </div>
                            <div className="flex text-yellow-400">
                              {[...Array(5)].map((_, i) => (
                                <svg key={i} className={`w-4 h-4 ${i < (review.rating || 5) ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                              ))}
                            </div>
                          </div>
                          <p className="text-[var(--color-text-secondary)] text-sm ml-13">{review.comment}</p>
                        </div>
                      ))
                    )}
                  </div>
                  
                  {/* Write a review form */}
                  <div className="lg:w-1/3">
                    <div className="bg-[var(--color-background)] p-6 rounded-2xl border border-[var(--color-border)]">
                      <h4 className="font-bold text-[var(--color-text-primary)] mb-4">Write a Review</h4>
                      <form className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1">Rating</label>
                          <div className="flex text-gray-300 gap-1 cursor-pointer">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className="w-6 h-6 hover:text-yellow-400 transition-colors" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1">Your Review</label>
                          <textarea rows="4" className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-3 text-sm focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] text-[var(--color-text-primary)] resize-none" placeholder="What did you like or dislike?"></textarea>
                        </div>
                        <button type="button" className="w-full btn-primary py-2 text-sm">Submit Review</button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar for Mobile Only */}
      <div className="fixed bottom-0 left-0 w-full bg-[var(--color-surface)] border-t border-[var(--color-border)] p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 lg:hidden flex gap-3 items-center">
        <div className="flex-1 flex flex-col">
          <span className="text-xs text-[var(--color-text-secondary)] font-medium">Total</span>
          <span className="font-bold text-[var(--color-text-primary)] text-lg leading-none">{(currentPrice * quantity).toLocaleString()} EGP</span>
        </div>
        <button className="flex-2 btn-primary py-3 px-6 shadow-md flex items-center justify-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          Add to Cart
        </button>
      </div>
    </div>
  );
};
