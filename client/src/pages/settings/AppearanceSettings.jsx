import React, { useState, useEffect } from 'react';
import { Sun, Moon, Monitor, Languages, Check } from 'lucide-react';

export const AppearanceSettings = () => {
  const [theme, setTheme] = useState('system');
  const [language, setLanguage] = useState('en');

  // Mock apply theme effect
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (systemDark) root.classList.add('dark');
      else root.classList.remove('dark');
    }
  }, [theme]);

  // Mock apply language effect
  useEffect(() => {
    const root = document.documentElement;
    if (language === 'ar') {
      root.dir = 'rtl';
      root.lang = 'ar';
    } else {
      root.dir = 'ltr';
      root.lang = 'en';
    }
  }, [language]);

  const THEMES = [
    { id: 'light', label: 'Light Mode', icon: Sun, previewBg: 'bg-gray-100', previewWindow: 'bg-white', previewText: 'bg-gray-200' },
    { id: 'dark', label: 'Dark Mode', icon: Moon, previewBg: 'bg-gray-900', previewWindow: 'bg-gray-800', previewText: 'bg-gray-600' },
    { id: 'system', label: 'System Default', icon: Monitor, previewBg: 'bg-gradient-to-br from-gray-100 to-gray-900', previewWindow: 'bg-gradient-to-br from-white to-gray-800', previewText: 'bg-gradient-to-r from-gray-200 to-gray-600' }
  ];

  const LANGUAGES = [
    { id: 'en', label: 'English (LTR)', flag: '🇬🇧' },
    { id: 'ar', label: 'العربية (RTL)', flag: '🇪🇬' },
  ];

  return (
    <div>
      <div className="p-6 border-b border-[var(--color-border)] bg-[var(--color-background)]">
        <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">Appearance & Language</h2>
        <p className="text-[var(--color-text-secondary)] mt-1">Customize how Black Snow looks and feels on your device.</p>
      </div>

      <div className="p-6 md:p-8 space-y-12">
        
        {/* Theme Settings */}
        <section>
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
              <PaletteIcon className="w-5 h-5 text-[var(--color-primary)]" /> Theme Preference
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">Choose between light and dark mode or sync with your system.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {THEMES.map((t) => (
              <div 
                key={t.id} 
                onClick={() => setTheme(t.id)}
                className={`cursor-pointer rounded-2xl border-2 transition-all duration-300 relative overflow-hidden group ${theme === t.id ? 'border-[var(--color-primary)] shadow-lg shadow-[var(--color-primary)]/20 scale-[1.02]' : 'border-[var(--color-border)] hover:border-gray-400 dark:hover:border-gray-500'}`}
              >
                {theme === t.id && (
                  <div className="absolute top-3 right-3 z-20 bg-[var(--color-primary)] text-white p-1 rounded-full shadow-md">
                    <Check className="w-4 h-4" />
                  </div>
                )}
                
                {/* Visual Mockup */}
                <div className={`h-32 ${t.previewBg} relative p-4 flex items-center justify-center z-10 transition-colors`}>
                  <div className={`w-full h-full rounded-lg shadow-md ${t.previewWindow} p-3 flex flex-col gap-2`}>
                    <div className="flex justify-between items-center">
                      <div className={`w-8 h-8 rounded-full ${t.previewText}`}></div>
                      <div className={`w-16 h-3 rounded ${t.previewText}`}></div>
                    </div>
                    <div className={`w-full h-12 rounded ${t.previewText} opacity-50 mt-2`}></div>
                  </div>
                </div>
                
                <div className="p-4 bg-[var(--color-surface)] border-t border-[var(--color-border)] flex items-center justify-center gap-2 z-10 relative">
                  <t.icon className={`w-5 h-5 ${theme === t.id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}`} />
                  <span className={`font-bold ${theme === t.id ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'}`}>{t.label}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Language Settings */}
        <section>
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
              <Languages className="w-5 h-5 text-[var(--color-primary)]" /> Language Preference
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">Select your preferred language. Layouts will automatically adjust to LTR or RTL.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
            {LANGUAGES.map((lang) => (
              <div 
                key={lang.id}
                onClick={() => setLanguage(lang.id)}
                className={`cursor-pointer rounded-2xl border-2 p-5 flex items-center justify-between transition-all duration-300 ${language === lang.id ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5 shadow-md scale-[1.02]' : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-gray-400'}`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl shadow-sm rounded-full overflow-hidden leading-none">{lang.flag}</span>
                  <span className={`text-lg font-bold ${language === lang.id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-primary)]'}`}>{lang.label}</span>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${language === lang.id ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white' : 'border-gray-300'}`}>
                  {language === lang.id && <Check className="w-4 h-4" />}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

// Extracted small icon for palette since it wasn't imported at top
const PaletteIcon = (props) => (
  <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
  </svg>
);
