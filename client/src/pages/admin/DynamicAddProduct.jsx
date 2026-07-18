import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, X, Plus, Save, CheckCircle2, Trash2, Edit2 } from 'lucide-react';
import { productService } from '../../services/api';

const ProductWizard = ({ initialProduct, onClose, onSaveSuccess, categories }) => {
  const [step, setStep] = useState(1);
  const [basicInfo, setBasicInfo] = useState({ 
    name: initialProduct?.name || '', 
    brand: initialProduct?.brand || '', 
    basePrice: initialProduct?.basePrice || 0,
    discountPercentage: initialProduct?.discountPercentage || 0,
    description: initialProduct?.description || '',
    category: initialProduct?.category?._id || (categories[0]?._id || ''),
    stock: initialProduct?.stock || 0,
    isFeatured: initialProduct?.isFeatured || false,
    weight: initialProduct?.weight || 0,
    seoTitle: initialProduct?.seoTitle || '',
    seoDescription: initialProduct?.seoDescription || '',
    tags: initialProduct?.tags?.join(', ') || ''
  });
  
  const [specs, setSpecs] = useState(initialProduct?.specs || [{ key: '', value: '' }]);
  // existingImages: URLs already saved in DB (for edit mode)
  const [existingImages, setExistingImages] = useState(initialProduct?.images || []);
  // newImageFiles: File objects selected by the user in this session
  const [newImageFiles, setNewImageFiles] = useState([]);
  // newImagePreviews: local blob URLs for immediate preview of newImageFiles
  const [newImagePreviews, setNewImagePreviews] = useState([]);
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handleNext = () => setStep(prev => prev + 1);
  const handlePrev = () => setStep(prev => prev - 1);

  const totalImages = existingImages.length + newImageFiles.length;

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    const remaining = 4 - totalImages;
    const selected = files.slice(0, remaining);
    if (selected.length === 0) return;

    // Generate local blob previews for instant feedback
    const previews = selected.map(f => URL.createObjectURL(f));
    setNewImageFiles(prev => [...prev, ...selected]);
    setNewImagePreviews(prev => [...prev, ...previews]);
    // Reset input so same file can be selected again
    e.target.value = '';
  };

  const removeExistingImage = (idx) => setExistingImages(prev => prev.filter((_, i) => i !== idx));
  const removeNewImage = (idx) => {
    URL.revokeObjectURL(newImagePreviews[idx]);
    setNewImageFiles(prev => prev.filter((_, i) => i !== idx));
    setNewImagePreviews(prev => prev.filter((_, i) => i !== idx));
  };

  const addSpec = () => setSpecs(prev => [...prev, { key: '', value: '' }]);
  const updateSpec = (index, field, value) => setSpecs(prev => prev.map((s, i) => i === index ? { ...s, [field]: value } : s));
  const removeSpec = (index) => setSpecs(prev => prev.filter((_, i) => i !== index));

  const handleSave = async () => {
    setLoading(true);
    try {
      let finalImages = [...existingImages];

      // Upload new files if any
      if (newImageFiles.length > 0) {
        const formData = new FormData();
        formData.append('productName', basicInfo.name || 'product');
        formData.append('description', basicInfo.description || '');
        newImageFiles.forEach(file => formData.append('images', file));
        const { data: uploadData } = await productService.uploadImages(formData);
        // uploadData.imageUrls contains server-relative paths like /images/Products/Name/image-xxx.jpg
        const serverBase = 'http://localhost:5000';
        finalImages = [...finalImages, ...uploadData.imageUrls.map(u => serverBase + u)];
      }

      const payload = {
        ...basicInfo,
        tags: basicInfo.tags.split(',').map(t => t.trim()).filter(t => t),
        specs: specs.filter(s => s.key.trim() && s.value.trim()),
        images: finalImages,
        slug: initialProduct?.slug || basicInfo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now()
      };

      if (initialProduct) {
        await productService.updateProduct(initialProduct._id, payload);
      } else {
        await productService.createProduct(payload);
      }
      onSaveSuccess();
    } catch (error) {
      alert('Error saving product: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in-up max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-[var(--color-text-primary)]">{initialProduct ? 'Edit Product' : 'Dynamic Product Entry'}</h1>
          <p className="text-[var(--color-text-secondary)] mt-2">Manage backend product data precisely mapped to the database schema.</p>
        </div>
        <button onClick={onClose} className="p-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl hover:bg-red-50 hover:text-red-500 transition-colors">
          <X className="w-6 h-6" />
        </button>
      </div>
        
      <div className="flex items-center mb-8 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-[var(--color-border)] rounded-full -z-10"></div>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[var(--color-primary)] rounded-full -z-10 transition-all duration-500" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex-1 flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-500 shadow-sm ${step >= s ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-surface)] border-2 border-[var(--color-border)] text-[var(--color-text-secondary)]'}`}>
              {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
            </div>
            <span className={`text-xs mt-2 font-bold ${step >= s ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}`}>
              {s === 1 ? 'Core & Pricing' : s === 2 ? 'Inventory & SEO' : 'Specs & Media'}
            </span>
          </div>
        ))}
      </div>

      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-6 md:p-8 shadow-sm min-h-[500px] flex flex-col">
        {step === 1 && (
          <div className="flex-1 animate-fade-in-scale">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">Core Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-[var(--color-text-primary)]">Product Name</label>
                <input type="text" value={basicInfo.name} onChange={e => setBasicInfo({...basicInfo, name: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[var(--color-text-primary)]">Brand</label>
                <input type="text" value={basicInfo.brand} onChange={e => setBasicInfo({...basicInfo, brand: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[var(--color-text-primary)]">Category</label>
                <select value={basicInfo.category} onChange={e => setBasicInfo({...basicInfo, category: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none">
                  {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  {categories.length === 0 && <option value="">Loading categories...</option>}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[var(--color-text-primary)]">Base Price (EGP)</label>
                <input type="number" min="0" value={basicInfo.basePrice} onChange={e => setBasicInfo({...basicInfo, basePrice: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[var(--color-text-primary)]">Discount Percentage (0-100)</label>
                <input type="number" min="0" max="100" value={basicInfo.discountPercentage} onChange={e => setBasicInfo({...basicInfo, discountPercentage: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-[var(--color-text-primary)]">Description</label>
                <textarea rows="4" value={basicInfo.description} onChange={e => setBasicInfo({...basicInfo, description: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none" />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 animate-fade-in-scale">
             <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">Inventory & SEO</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[var(--color-text-primary)]">Stock Available</label>
                  <input type="number" min="0" value={basicInfo.stock} onChange={e => setBasicInfo({...basicInfo, stock: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[var(--color-text-primary)]">Weight (kg)</label>
                  <input type="number" step="0.1" value={basicInfo.weight} onChange={e => setBasicInfo({...basicInfo, weight: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none" />
                </div>
                <div className="space-y-2 md:col-span-2 flex items-center gap-3">
                  <input type="checkbox" id="isFeatured" checked={basicInfo.isFeatured} onChange={e => setBasicInfo({...basicInfo, isFeatured: e.target.checked})} className="w-5 h-5 accent-[var(--color-primary)]" />
                  <label htmlFor="isFeatured" className="text-sm font-semibold text-[var(--color-text-primary)] cursor-pointer">Feature this product prominently on store views</label>
                </div>
                
                <div className="space-y-2 md:col-span-2 mt-4">
                  <label className="text-sm font-semibold text-[var(--color-text-primary)]">Search Tags (comma separated)</label>
                  <input type="text" placeholder="e.g. laptop, gaming, rtx" value={basicInfo.tags} onChange={e => setBasicInfo({...basicInfo, tags: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none" />
                </div>

                <div className="space-y-2 md:col-span-2 mt-4">
                  <label className="text-sm font-semibold text-[var(--color-text-primary)]">SEO Title</label>
                  <input type="text" value={basicInfo.seoTitle} onChange={e => setBasicInfo({...basicInfo, seoTitle: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-semibold text-[var(--color-text-primary)]">SEO Description</label>
                  <textarea rows="2" value={basicInfo.seoDescription} onChange={e => setBasicInfo({...basicInfo, seoDescription: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none" />
                </div>
             </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 animate-fade-in-scale">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">Technical Specs</h2>
            <div className="space-y-3 mb-8">
              {specs.map((s, index) => (
                <div key={index} className="flex gap-4 items-center">
                  <input type="text" placeholder="Key (e.g. Memory)" value={s.key} onChange={e => updateSpec(index, 'key', e.target.value)} className="w-1/3 px-4 py-2 rounded-lg bg-[var(--color-background)] border border-[var(--color-border)] outline-none text-sm" />
                  <input type="text" placeholder="Value (e.g. 16GB RAM)" value={s.value} onChange={e => updateSpec(index, 'value', e.target.value)} className="flex-1 px-4 py-2 rounded-lg bg-[var(--color-background)] border border-[var(--color-border)] outline-none text-sm" />
                  <button onClick={() => removeSpec(index)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
              <button onClick={addSpec} className="text-sm font-bold text-[var(--color-primary)] hover:underline flex items-center gap-1"><Plus className="w-4 h-4"/> Add Spec Row</button>
            </div>

            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6 border-t border-[var(--color-border)] pt-8">Image Gallery</h2>
            
            {/* Hidden real file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleImageSelect}
            />

            <div 
              className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-colors ${
                totalImages >= 4
                  ? 'bg-[var(--color-background)] border-[var(--color-border)] opacity-50 cursor-not-allowed'
                  : 'border-[var(--color-border)] hover:border-[var(--color-primary)] bg-[var(--color-background)] cursor-pointer'
              }`}
              onClick={() => { if (totalImages < 4) fileInputRef.current.click(); }}
            >
              <UploadCloud className={`w-8 h-8 mb-2 ${totalImages >= 4 ? 'text-[var(--color-text-secondary)]' : 'text-[var(--color-primary)]'}`} />
              <p className="text-sm font-bold text-[var(--color-text-primary)]">
                {totalImages >= 4 ? 'Limit reached (4 images max)' : 'Click to upload real images'}
              </p>
              <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                {totalImages < 4 ? `${4 - totalImages} slot(s) remaining · JPG, PNG, WebP up to 10MB` : ''}
              </p>
            </div>

            {(existingImages.length > 0 || newImagePreviews.length > 0) && (
              <div className="mt-6 grid grid-cols-4 gap-4">
                {/* Existing images saved in DB */}
                {existingImages.map((img, idx) => (
                  <div key={`existing-${idx}`} className="relative group aspect-square rounded-xl overflow-hidden border border-[var(--color-border)] shadow-sm">
                    <img src={img} alt={`Saved ${idx}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button onClick={() => removeExistingImage(idx)} className="p-1.5 bg-red-500 text-white rounded-lg">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="absolute bottom-1 left-1 bg-green-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">SAVED</span>
                  </div>
                ))}
                {/* New images — local preview before upload */}
                {newImagePreviews.map((preview, idx) => (
                  <div key={`new-${idx}`} className="relative group aspect-square rounded-xl overflow-hidden border-2 border-[var(--color-primary)]/50 shadow-sm">
                    <img src={preview} alt={`New ${idx}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button onClick={() => removeNewImage(idx)} className="p-1.5 bg-red-500 text-white rounded-lg">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="absolute bottom-1 left-1 bg-blue-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">NEW</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex justify-between items-center">
          {step > 1 ? (
            <button onClick={handlePrev} className="px-6 py-2.5 rounded-xl border border-[var(--color-border)] text-[var(--color-text-primary)] font-bold hover:bg-[var(--color-background)] transition-colors">Back</button>
          ) : <div></div>}
          
          {step < 3 ? (
            <button onClick={handleNext} disabled={!basicInfo.name || !basicInfo.basePrice || !basicInfo.category} className="px-6 py-2.5 rounded-xl bg-[var(--color-primary)] text-white font-bold hover:brightness-110 shadow-md transition-all">Continue</button>
          ) : (
            <button onClick={handleSave} disabled={loading} className="flex items-center gap-2 px-8 py-2.5 rounded-xl bg-[var(--color-accent)] text-white font-bold hover:brightness-110 shadow-lg transition-all">
              <Save className="w-5 h-5" /> {loading ? 'Saving...' : 'Publish Product'}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export const DynamicAddProduct = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid');
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await productService.getProducts();
      const fetchedProducts = data.products || data;
      setProducts(fetchedProducts);
      
      // Extract unique categories from products
      const catsMap = new Map();
      fetchedProducts.forEach(p => {
        if (p.category && p.category._id) {
          catsMap.set(p.category._id, p.category);
        }
      });
      setCategories(Array.from(catsMap.values()));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.deleteProduct(id);
        fetchProducts();
      } catch (err) {
        alert('Failed to delete product');
      }
    }
  };

  if (view === 'wizard') {
    return (
      <ProductWizard 
        initialProduct={editingProduct} 
        categories={categories}
        onClose={() => { setView('grid'); setEditingProduct(null); }} 
        onSaveSuccess={() => { setView('grid'); setEditingProduct(null); fetchProducts(); }} 
      />
    );
  }

  return (
    <div className="animate-fade-in-up">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-[var(--color-text-primary)]">Products Hub</h1>
          <p className="text-[var(--color-text-secondary)] mt-2">Manage your entire catalog mapped precisely to your MongoDB Schema.</p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary)]"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <button 
            onClick={() => { setEditingProduct(null); setView('wizard'); }}
            className="flex flex-col items-center justify-center p-8 bg-[var(--color-primary)]/5 border-2 border-dashed border-[var(--color-primary)]/30 rounded-2xl hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 transition-all group min-h-[300px]"
          >
            <div className="w-16 h-16 bg-[var(--color-primary)] text-white rounded-full flex items-center justify-center mb-4 group-hover:scale-110 shadow-lg transition-transform">
              <Plus className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-text-primary)]">Add New Product</h3>
          </button>

          {products.map((product) => (
            <div key={product._id} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col group">
              <div className="relative h-48 bg-white dark:bg-gray-800 flex items-center justify-center p-4 border-b border-[var(--color-border)] overflow-hidden">
                <img 
                  src={product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=60'} 
                  alt={product.name} 
                  className="object-contain h-full group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { setEditingProduct(product); setView('wizard'); }} className="p-2 bg-white text-[var(--color-primary)] rounded-lg shadow-md hover:scale-110">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(product._id)} className="p-2 bg-white text-red-500 rounded-lg shadow-md hover:scale-110">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="text-[10px] font-bold tracking-wider text-[var(--color-primary)] uppercase mb-1">{product.category?.name || 'Uncategorized'} - {product.brand || 'No Brand'}</div>
                <h3 className="font-bold text-[var(--color-text-primary)] text-base mb-2 line-clamp-2 leading-tight flex-1">{product.name}</h3>
                <div className="flex justify-between items-end mt-4 border-t border-[var(--color-border)] pt-3">
                  <span className="font-extrabold text-lg text-[var(--color-text-primary)]">{product.basePrice?.toLocaleString()} EGP</span>
                  <span className="text-xs font-bold px-2 py-1 bg-[var(--color-background)] rounded-md text-[var(--color-text-secondary)]">Stock: {product.stock || 0}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
