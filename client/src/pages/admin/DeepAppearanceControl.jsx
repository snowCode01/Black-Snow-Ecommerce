import React, { useState, useEffect } from 'react';
import { Palette, RefreshCw, UploadCloud, MonitorSmartphone, Type } from 'lucide-react';
import { configService } from '../../services/api';

// Extract CSS variables to edit
const DEFAULT_THEME = {
  primary: '#0ea5e9', // Sky 500
  accent: '#f97316',  // Orange 500
  background: '#f8fafc',      // Slate 50
  surface: '#ffffff', // White
  textPrimary: '#0f172a', // Slate 900
  textSecondary: '#64748b' // Slate 500
};

export const DeepAppearanceControl = () => {
  const [themeTokens, setThemeTokens] = useState(DEFAULT_THEME);
  const [logoText, setLogoText] = useState(localStorage.getItem('site_logo_text') || 'Black Snow');
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const { data } = await configService.getConfig();
        if (data && data.theme) {
          setThemeTokens(prev => ({ ...prev, ...data.theme }));
          if (data.siteName) setLogoText(data.siteName);

          // Apply immediately on load in preview
          Object.entries(data.theme).forEach(([key, val]) => {
            const cssKey = '--color-' + key.replace(/([A-Z])/g, '-$1').toLowerCase();
            document.documentElement.style.setProperty(cssKey, val);
          });
        }
      } catch (err) {
        console.error('Failed to load theme from DB:', err);
      }
    };
    fetchConfig();
  }, []);

  const handleColorChange = (key, val) => {
    setThemeTokens(prev => ({ ...prev, [key]: val }));
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    try {
      await configService.updateConfig({ theme: themeTokens, siteName: logoText });
      
      // Apply CSS variables globally
      Object.entries(themeTokens).forEach(([key, val]) => {
        const cssKey = '--color-' + key.replace(/([A-Z])/g, '-$1').toLowerCase();
        document.documentElement.style.setProperty(cssKey, val);
      });

      // Update Logo
      localStorage.setItem('site_logo_text', logoText);
      window.dispatchEvent(new Event('logo-change'));

      alert('Theme and Logo successfully published to Live Site!');
    } catch (err) {
      alert('Failed to publish theme to DB');
    } finally {
      setIsPublishing(false);
    }
  };

  const resetTheme = () => {
    setThemeTokens(DEFAULT_THEME);
    setLogoText('Black Snow');
  };

  // Live Preview Wrapper Style
  const previewStyle = {
    '--preview-primary': themeTokens.primary,
    '--preview-accent': themeTokens.accent,
    '--preview-background': themeTokens.background,
    '--preview-surface': themeTokens.surface,
    '--preview-text-primary': themeTokens.textPrimary,
    '--preview-text-secondary': themeTokens.textSecondary,
    backgroundColor: 'var(--preview-background)',
    color: 'var(--preview-text-primary)',
  };

  return (
    <div className="animate-fade-in-up">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-[var(--color-text-primary)] flex items-center gap-3">
            <Palette className="w-8 h-8 text-[var(--color-primary)]" />
            Deep Theming Engine
          </h1>
          <p className="text-[var(--color-text-secondary)] mt-2">Micro-manage your storefront's color system in real-time.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={resetTheme} className="px-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] font-bold rounded-lg shadow-sm hover:bg-[var(--color-surface)] flex items-center gap-2 transition-colors">
            <RefreshCw className="w-4 h-4" /> Reset
          </button>
          <button onClick={handlePublish} disabled={isPublishing} className="px-6 py-2 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-white font-bold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2 disabled:opacity-50 disabled:scale-100">
            <UploadCloud className="w-5 h-5" /> {isPublishing ? 'Publishing...' : 'Publish to Live Site'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Editor Panel */}
        <div className="lg:col-span-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-6 shadow-sm flex flex-col">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6 border-b border-[var(--color-border)] pb-4">Appearance Tokens</h2>
          
          <div className="space-y-6 flex-1 overflow-y-auto pr-2">
            
            {/* Global Branding */}
            <div>
              <h3 className="text-sm font-bold text-[var(--color-text-secondary)] uppercase tracking-wider mb-4">Global Branding</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-semibold text-[var(--color-text-primary)] block">Store Logo Text</label>
                    <span className="text-xs text-[var(--color-text-secondary)]">Displayed in the Navbar.</span>
                  </div>
                  <div className="flex items-center gap-2 w-1/2">
                    <Type className="w-4 h-4 text-[var(--color-text-secondary)]" />
                    <input type="text" value={logoText} onChange={(e) => setLogoText(e.target.value)} className="w-full px-3 py-1.5 rounded bg-[var(--color-background)] border border-[var(--color-border)] text-sm outline-none focus:border-[var(--color-primary)]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="h-px bg-[var(--color-border)]"></div>

            {/* Primary & Accent */}
            <div>
              <h3 className="text-sm font-bold text-[var(--color-text-secondary)] uppercase tracking-wider mb-4">Brand Colors</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-semibold text-[var(--color-text-primary)] block">Primary Color</label>
                    <span className="text-xs text-[var(--color-text-secondary)]">Main branding, buttons, links.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase bg-[var(--color-background)] px-2 py-1 rounded">{themeTokens.primary}</span>
                    <input type="color" value={themeTokens.primary} onChange={(e) => handleColorChange('primary', e.target.value)} className="w-10 h-10 p-0 border-0 rounded cursor-pointer" />
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-semibold text-[var(--color-text-primary)] block">Accent Color</label>
                    <span className="text-xs text-[var(--color-text-secondary)]">Call to actions, badges, highlights.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase bg-[var(--color-background)] px-2 py-1 rounded">{themeTokens.accent}</span>
                    <input type="color" value={themeTokens.accent} onChange={(e) => handleColorChange('accent', e.target.value)} className="w-10 h-10 p-0 border-0 rounded cursor-pointer" />
                  </div>
                </div>
              </div>
            </div>

            <div className="h-px bg-[var(--color-border)]"></div>

            {/* Background & Surface */}
            <div>
              <h3 className="text-sm font-bold text-[var(--color-text-secondary)] uppercase tracking-wider mb-4">Layout Colors</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-semibold text-[var(--color-text-primary)] block">App Background</label>
                    <span className="text-xs text-[var(--color-text-secondary)]">The main body background color.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase bg-[var(--color-background)] px-2 py-1 rounded">{themeTokens.background}</span>
                    <input type="color" value={themeTokens.background} onChange={(e) => handleColorChange('background', e.target.value)} className="w-10 h-10 p-0 border-0 rounded cursor-pointer" />
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-semibold text-[var(--color-text-primary)] block">Surface Content</label>
                    <span className="text-xs text-[var(--color-text-secondary)]">Cards, sidebars, navbars.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase bg-[var(--color-background)] px-2 py-1 rounded">{themeTokens.surface}</span>
                    <input type="color" value={themeTokens.surface} onChange={(e) => handleColorChange('surface', e.target.value)} className="w-10 h-10 p-0 border-0 rounded cursor-pointer" />
                  </div>
                </div>
              </div>
            </div>

            <div className="h-px bg-[var(--color-border)]"></div>

            {/* Typography */}
            <div>
              <h3 className="text-sm font-bold text-[var(--color-text-secondary)] uppercase tracking-wider mb-4">Typography</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-semibold text-[var(--color-text-primary)] block">Primary Text</label>
                    <span className="text-xs text-[var(--color-text-secondary)]">Headings and main body text.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase bg-[var(--color-background)] px-2 py-1 rounded">{themeTokens.textPrimary}</span>
                    <input type="color" value={themeTokens.textPrimary} onChange={(e) => handleColorChange('textPrimary', e.target.value)} className="w-10 h-10 p-0 border-0 rounded cursor-pointer" />
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-semibold text-[var(--color-text-primary)] block">Secondary Text</label>
                    <span className="text-xs text-[var(--color-text-secondary)]">Subtitles, descriptions, muted text.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase bg-[var(--color-background)] px-2 py-1 rounded">{themeTokens.textSecondary}</span>
                    <input type="color" value={themeTokens.textSecondary} onChange={(e) => handleColorChange('textSecondary', e.target.value)} className="w-10 h-10 p-0 border-0 rounded cursor-pointer" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Live Preview Window */}
        <div className="lg:col-span-7 bg-gray-900 dark:bg-black border-4 border-gray-800 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col min-h-[600px]">
          {/* Mock Browser Header */}
          <div className="h-10 bg-gray-800 flex items-center px-4 gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
            <div className="mx-auto w-1/2 h-6 bg-gray-900 rounded-md flex items-center justify-center">
              <span className="text-[10px] text-gray-400 font-mono flex items-center gap-1"><MonitorSmartphone className="w-3 h-3"/> Live Preview</span>
            </div>
          </div>

          {/* Actual Scaled Down Live Preview of Storefront */}
          <div className="flex-1 w-full relative overflow-hidden flex flex-col" style={previewStyle}>
            {/* Mock Navbar */}
            <div className="h-16 border-b shadow-sm flex items-center justify-between px-6" style={{ backgroundColor: 'var(--preview-surface)', borderColor: 'var(--preview-background)' }}>
              <div className="font-black text-xl flex items-center gap-1">
                 <div className="w-6 h-6 rounded flex items-center justify-center" style={{ backgroundColor: 'var(--preview-primary)', color: 'white' }}>
                    <MonitorSmartphone className="w-3 h-3" />
                 </div>
                 <span style={{ color: 'var(--preview-text-primary)' }}>{logoText}</span>
              </div>
              <div className="flex gap-6 text-sm font-semibold">
                <span>Home</span>
                <span style={{ color: 'var(--preview-primary)' }}>Laptops</span>
                <span>Offers</span>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full" style={{ backgroundColor: 'var(--preview-background)' }}></div>
                <div className="w-8 h-8 rounded-full" style={{ backgroundColor: 'var(--preview-primary)' }}></div>
              </div>
            </div>

            {/* Mock Content */}
            <div className="p-8 flex-1 overflow-y-auto">
              {/* Hero */}
              <div className="w-full h-48 rounded-2xl flex flex-col justify-center px-8 shadow-lg relative overflow-hidden" style={{ backgroundColor: 'var(--preview-surface)' }}>
                <div className="absolute right-0 top-0 w-64 h-full" style={{ backgroundColor: 'var(--preview-primary)', opacity: 0.1, clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)' }}></div>
                <h2 className="text-3xl font-extrabold mb-2" style={{ color: 'var(--preview-text-primary)' }}>Discover the Future</h2>
                <p className="text-sm mb-4 max-w-sm" style={{ color: 'var(--preview-text-secondary)' }}>Get the latest and greatest tech gear with exclusive discounts today.</p>
                <button className="w-max px-6 py-2 rounded-lg font-bold text-white shadow-md hover:scale-105 transition-transform" style={{ backgroundColor: 'var(--preview-accent)' }}>
                  Shop Now
                </button>
              </div>

              <h3 className="text-xl font-bold mt-8 mb-4" style={{ color: 'var(--preview-text-primary)' }}>Featured Products</h3>
              
              {/* Product Grid */}
              <div className="grid grid-cols-3 gap-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="rounded-xl shadow-sm border p-4 flex flex-col" style={{ backgroundColor: 'var(--preview-surface)', borderColor: 'var(--preview-background)' }}>
                    <div className="w-full h-24 rounded-lg mb-4" style={{ backgroundColor: 'var(--preview-background)' }}></div>
                    <div className="w-16 h-3 rounded-full mb-2" style={{ backgroundColor: 'var(--preview-primary)', opacity: 0.8 }}></div>
                    <div className="w-full h-4 rounded-full mb-1" style={{ backgroundColor: 'var(--preview-text-primary)' }}></div>
                    <div className="w-3/4 h-4 rounded-full mb-4" style={{ backgroundColor: 'var(--preview-text-primary)' }}></div>
                    <div className="mt-auto flex justify-between items-center">
                      <span className="font-bold" style={{ color: 'var(--preview-text-primary)' }}>EGP 45k</span>
                      <button className="px-3 py-1 text-xs font-bold rounded-md text-white" style={{ backgroundColor: 'var(--preview-primary)' }}>Add</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
