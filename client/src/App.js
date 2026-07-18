import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/theme-colors.css';
import { configService } from './services/api';
import { toggleTheme } from './config/themeConfig';

// Layouts
import { StoreLayout } from './layouts/StoreLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Store Pages
import { HomePage } from './pages/store/HomePage';
import { LaptopsPage } from './pages/store/LaptopsPage';
import { MobilesPage } from './pages/store/MobilesPage';
import { AccessoriesPage } from './pages/store/AccessoriesPage';
import { OffersPage } from './pages/store/OffersPage';
import { ProductDetails } from './pages/store/ProductDetails';
import { CartCheckout } from './pages/store/CartCheckout';

// Auth Pages
import { Login } from './pages/auth/Login';
import { Signup } from './pages/auth/Signup';
import { AdminRoute } from './components/auth/AdminRoute';

// Admin Pages
import { DashboardOverview } from './pages/admin/DashboardOverview';
import { AppearanceSettings } from './pages/admin/AppearanceSettings';
import { AdminHub } from './pages/admin/AdminHub';
import { UsersManagement } from './pages/admin/UsersManagement';
import { AdvancedAnalytics } from './pages/admin/AdvancedAnalytics';
import { DynamicAddProduct } from './pages/admin/DynamicAddProduct';
import { SiteConfigKillSwitches } from './pages/admin/SiteConfigKillSwitches';
import { DeepAppearanceControl } from './pages/admin/DeepAppearanceControl';
import { OrdersManagement } from './pages/admin/OrdersManagement';

// Settings Pages
import { SettingsLayout } from './pages/settings/SettingsLayout';
import { ProfileSettings } from './pages/settings/ProfileSettings';
import { SecuritySettings } from './pages/settings/SecuritySettings';
import { AppearanceSettings as UserAppearanceSettings } from './pages/settings/AppearanceSettings';
import { Support } from './pages/settings/Support';

function App() {
  useEffect(() => {
    // 1. Restore dark mode preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      toggleTheme(true);
    } else {
      toggleTheme(false);
    }

    // 2. Fetch and apply custom DB theme colors
    const fetchTheme = async () => {
      try {
        const { data } = await configService.getConfig();
        if (data && data.theme) {
          Object.entries(data.theme).forEach(([key, val]) => {
            const cssKey = '--color-' + key.replace(/([A-Z])/g, '-$1').toLowerCase();
            document.documentElement.style.setProperty(cssKey, val);
          });
        }
      } catch (err) {
        console.error('Failed to load global theme:', err);
      }
    };
    fetchTheme();
  }, []);

  return (
    <Router>
      <Routes>
        
        {/* ============================== */}
        {/*           AUTH ROUTES          */}
        {/* ============================== */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />

        {/* ============================== */}
        {/*        STOREFRONT ROUTES       */}
        {/* ============================== */}
        <Route path="/" element={<StoreLayout><HomePage /></StoreLayout>} />
        <Route path="/laptops" element={<StoreLayout><LaptopsPage /></StoreLayout>} />
        <Route path="/mobiles" element={<StoreLayout><MobilesPage /></StoreLayout>} />
        <Route path="/accessories" element={<StoreLayout><AccessoriesPage /></StoreLayout>} />
        <Route path="/offers" element={<StoreLayout><OffersPage /></StoreLayout>} />
        <Route path="/products" element={<Navigate to="/laptops" replace />} />
        {/* You can add dynamic params like /product/:id */}
        <Route path="/product" element={<StoreLayout><ProductDetails /></StoreLayout>} />
        <Route path="/checkout" element={<StoreLayout><CartCheckout /></StoreLayout>} />

        {/* ============================== */}
        {/*        SETTINGS ROUTES         */}
        {/* ============================== */}
        <Route path="/settings" element={<StoreLayout><SettingsLayout /></StoreLayout>} />
        <Route path="/settings/profile" element={<StoreLayout><SettingsLayout><ProfileSettings /></SettingsLayout></StoreLayout>} />
        <Route path="/settings/security" element={<StoreLayout><SettingsLayout><SecuritySettings /></SettingsLayout></StoreLayout>} />
        <Route path="/settings/appearance" element={<StoreLayout><SettingsLayout><UserAppearanceSettings /></SettingsLayout></StoreLayout>} />
        <Route path="/settings/support" element={<StoreLayout><SettingsLayout><Support /></SettingsLayout></StoreLayout>} />
        
        {/* ============================== */}
        {/*          ADMIN ROUTES          */}
        {/* ============================== */}
        <Route path="/admin" element={<Navigate to="/admin/hub" replace />} />
        <Route path="/admin/hub" element={<AdminRoute><AdminLayout><AdminHub /></AdminLayout></AdminRoute>} />
        <Route path="/admin/users" element={<AdminRoute><AdminLayout><UsersManagement /></AdminLayout></AdminRoute>} />
        <Route path="/admin/analytics" element={<AdminRoute><AdminLayout><AdvancedAnalytics /></AdminLayout></AdminRoute>} />
        <Route path="/admin/products/add" element={<AdminRoute><AdminLayout><DynamicAddProduct /></AdminLayout></AdminRoute>} />
        <Route path="/admin/killswitches" element={<AdminRoute><AdminLayout><SiteConfigKillSwitches /></AdminLayout></AdminRoute>} />
        <Route path="/admin/theme" element={<AdminRoute><AdminLayout><DeepAppearanceControl /></AdminLayout></AdminRoute>} />
        <Route path="/admin/orders" element={<AdminRoute><AdminLayout><OrdersManagement /></AdminLayout></AdminRoute>} />
        
        <Route path="/admin/dashboard" element={<Navigate to="/admin/hub" replace />} />
        <Route path="/admin/appearance" element={<Navigate to="/admin/theme" replace />} />

        {/* Catch-all Route for 404s (Redirects to Home) */}
        <Route path="*" element={<Navigate to="/" replace />} />
        
      </Routes>
    </Router>
  );
}

export default App;
