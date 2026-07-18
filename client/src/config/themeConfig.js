// src/config/themeConfig.js
export const themeConfig = {
  // We manage the active theme by toggling the 'dark' class on the document root
  themes: {
    LIGHT: 'light',
    DARK: 'dark',
  },
  
  defaultTheme: 'light',
  
  // You can extend this configuration to support multiple brand themes
  // by mapping them to specific CSS classes in theme-colors.css
  brandThemes: {
    DEFAULT: 'default-theme',
    HOLIDAY: 'holiday-theme', // Could activate red/green variables
    CYBER_MONDAY: 'cyber-theme', // Could activate neon variables
  },
};

// Helper function to initialize or toggle theme
export const toggleTheme = (isDark) => {
  const root = window.document.documentElement;
  if (isDark) {
    root.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    root.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
};
