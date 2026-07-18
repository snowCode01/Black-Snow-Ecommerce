import React, { useState, useEffect } from 'react';
import { configService } from '../../services/api';

export const AppearanceSettings = () => {
  const [colors, setColors] = useState({
    primary: '#0284c7',
    accent: '#f97316',
    background: '#f8fafc',
    surface: '#ffffff',
  });

  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const { data } = await configService.getConfig();
        if (data && data.theme) {
          setColors({
            primary: data.theme.primary || '#0284c7',
            accent: data.theme.accent || '#f97316',
            background: data.theme.background || '#f8fafc',
            surface: data.theme.surface || '#ffffff',
          });
        }
      } catch (err) {
        console.error('Failed to fetch theme', err);
      }
    };
    fetchConfig();
  }, []);

  // Function to instantly update CSS variables
  const updateBrandColors = (key, value) => {
    setColors(prev => ({ ...prev, [key]: value }));
    document.documentElement.style.setProperty(`--color-${key}`, value);
    
    // Also generate hover state for primary roughly
    if (key === 'primary') {
      document.documentElement.style.setProperty('--color-primary-hover', value); // In a real app, you'd use a color library to darken it
    }
  };

  const handleSave = async () => {
    try {
      await configService.updateConfig({ theme: colors });
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (error) {
      alert('Failed to save appearance settings to DB');
    }
  };

  return (
    <div className="animate-fade-in-up max-w-6xl mx-auto">
      
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-[var(--color-text-primary)]">Appearance Settings</h1>
          <p className="text-[var(--color-text-secondary)] mt-1">Customize the global brand colors for the Storefront and Admin panel instantly.</p>
        </div>
        <button 
          onClick={handleSave}
          className={`px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-all shadow-lg ${isSaved ? 'bg-green-500 text-white' : 'btn-primary'}`}
        >
          {isSaved ? (
            <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Saved to Server!</>
          ) : (
            <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg> Save Changes</>
          )}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* 1. Controls Panel */}
        <div className="w-full lg:w-1/3 space-y-6">
          <div className="card p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
              Theme Colors
            </h2>
            
            <div className="space-y-6">
              {/* Primary Color */}
              <div>
                <label className="flex justify-between text-sm font-bold text-[var(--color-text-primary)] mb-2">
                  <span>Primary Brand Color</span>
                  <span className="text-[var(--color-text-secondary)] font-mono">{colors.primary}</span>
                </label>
                <div className="flex items-center gap-4">
                  <input 
                    type="color" 
                    value={colors.primary}
                    onChange={(e) => updateBrandColors('primary', e.target.value)}
                    className="w-12 h-12 rounded cursor-pointer border-0 p-0 bg-transparent"
                  />
                  <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">Used for buttons, links, active states, and main accents.</p>
                </div>
              </div>

              <div className="border-t border-[var(--color-border)]"></div>

              {/* Accent Color */}
              <div>
                <label className="flex justify-between text-sm font-bold text-[var(--color-text-primary)] mb-2">
                  <span>Accent Color</span>
                  <span className="text-[var(--color-text-secondary)] font-mono">{colors.accent}</span>
                </label>
                <div className="flex items-center gap-4">
                  <input 
                    type="color" 
                    value={colors.accent}
                    onChange={(e) => updateBrandColors('accent', e.target.value)}
                    className="w-12 h-12 rounded cursor-pointer border-0 p-0 bg-transparent"
                  />
                  <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">Used for call-to-actions, badges, and highlighting deals.</p>
                </div>
              </div>

              <div className="border-t border-[var(--color-border)]"></div>

              {/* Background Color */}
              <div>
                <label className="flex justify-between text-sm font-bold text-[var(--color-text-primary)] mb-2">
                  <span>App Background</span>
                  <span className="text-[var(--color-text-secondary)] font-mono">{colors.background}</span>
                </label>
                <div className="flex items-center gap-4">
                  <input 
                    type="color" 
                    value={colors.background}
                    onChange={(e) => updateBrandColors('background', e.target.value)}
                    className="w-12 h-12 rounded cursor-pointer border-0 p-0 bg-transparent"
                  />
                  <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">The main canvas color for the entire application.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 text-sm text-blue-800 dark:text-blue-300 flex gap-3 shadow-sm">
            <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <p><strong>Note:</strong> Changes made here reflect instantly using native CSS Variables (<code>var(--color-name)</code>). If you refresh without saving, changes will be lost.</p>
          </div>
        </div>

        {/* 2. Live Preview Window */}
        <div className="w-full lg:w-2/3">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-4 px-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> Live Preview
          </h2>
          
          {/* Mockup Container using the actual CSS variables */}
          <div className="bg-[var(--color-background)] border-4 border-gray-300 dark:border-gray-700 rounded-3xl overflow-hidden shadow-2xl relative h-[600px] flex flex-col transition-colors duration-300">
            {/* Mock Browser Header */}
            <div className="bg-gray-200 dark:bg-gray-800 h-10 w-full flex items-center px-4 gap-2 flex-shrink-0">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <div className="mx-auto bg-white/50 dark:bg-black/20 text-xs px-4 py-1 rounded text-gray-500 font-mono">storefront.blacksnow.com</div>
            </div>

            {/* Mock Navbar */}
            <div className="h-16 bg-[var(--color-surface)] border-b border-[var(--color-border)] px-6 flex items-center justify-between flex-shrink-0 transition-colors duration-300">
              <div className="font-extrabold text-xl text-[var(--color-text-primary)]">Black <span className="text-[var(--color-primary)]">Snow</span></div>
              <div className="hidden sm:flex gap-4">
                <div className="w-16 h-3 rounded bg-gray-200 dark:bg-gray-700"></div>
                <div className="w-16 h-3 rounded bg-gray-200 dark:bg-gray-700"></div>
                <div className="w-16 h-3 rounded bg-gray-200 dark:bg-gray-700"></div>
              </div>
              <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center font-bold">U</div>
            </div>

            {/* Mock Content */}
            <div className="p-8 flex-1 overflow-y-auto">
              {/* Mock Hero Banner */}
              <div className="w-full h-40 rounded-2xl bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 mb-8 flex flex-col items-center justify-center p-6 text-center transition-colors duration-300">
                <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">Summer Sale is Live</h3>
                <button className="bg-[var(--color-primary)] text-white px-6 py-2 rounded-lg font-bold shadow-lg mt-2 hover:opacity-90 transition-opacity">
                  Shop Now
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Mock Product Card 1 */}
                <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden shadow-sm transition-colors duration-300 relative">
                  <div className="absolute top-3 left-3 bg-[var(--color-accent)] text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">NEW</div>
                  <div className="h-32 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-4xl">💻</div>
                  <div className="p-4">
                    <h4 className="font-bold text-[var(--color-text-primary)] mb-1">Premium Laptop</h4>
                    <p className="text-[var(--color-primary)] font-bold text-lg mb-3">45,000 EGP</p>
                    <button className="w-full bg-[var(--color-primary)] text-white py-2 rounded-lg text-sm font-bold shadow-md hover:opacity-90 transition-opacity">
                      Add to Cart
                    </button>
                  </div>
                </div>

                {/* Mock Product Card 2 */}
                <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden shadow-sm transition-colors duration-300 relative">
                  <div className="absolute top-3 left-3 bg-[var(--color-danger)] text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">-20% OFF</div>
                  <div className="h-32 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-4xl">🎧</div>
                  <div className="p-4">
                    <h4 className="font-bold text-[var(--color-text-primary)] mb-1">Wireless Headphones</h4>
                    <p className="text-[var(--color-primary)] font-bold text-lg mb-3">12,000 EGP</p>
                    <button className="w-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] py-1.5 rounded-lg text-sm font-bold hover:bg-[var(--color-primary)]/5 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
