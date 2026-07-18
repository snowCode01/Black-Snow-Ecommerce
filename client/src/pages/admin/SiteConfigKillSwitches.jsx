import React, { useState } from 'react';
import { Power, AlertOctagon, Globe, ShoppingCart, CreditCard, User, Layout, ShieldAlert } from 'lucide-react';

import { configService } from '../../services/api';

export const SiteConfigKillSwitches = () => {
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [pageStates, setPageStates] = useState({
    home: true, products: true, cart: true, checkout: true, profile: true
  });
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      const { data } = await configService.getConfig();
      if (data) {
        setMaintenanceMode(data.maintenanceMode || false);
        if (data.killSwitches) {
          setPageStates(prev => ({ ...prev, ...data.killSwitches }));
        }
      }
    } catch (error) {
      console.error('Error fetching config:', error);
    } finally {
      setLoading(false);
    }
  };

  const PAGE_CONFIG = {
    home: { icon: Globe, label: 'Store Homepage', desc: 'The main landing page and hero section.' },
    products: { icon: Layout, label: 'Product Listings', desc: 'All category pages and individual product details.' },
    cart: { icon: ShoppingCart, label: 'Shopping Cart', desc: 'Ability for users to view and manage cart items.' },
    checkout: { icon: CreditCard, label: 'Checkout Wizard', desc: 'Payment and shipping processing pipeline.' },
    profile: { icon: User, label: 'User Profiles', desc: 'Customer account settings and order history.' },
  };

  const handleToggle = async (key) => {
    if (maintenanceMode) return;
    const newStates = {
      ...pageStates,
      [key]: !pageStates[key]
    };
    setPageStates(newStates);
    try {
      await configService.updateConfig({ killSwitches: newStates });
    } catch (err) {
      alert('Failed to update configuration');
    }
  };

  const handleMaintenanceToggle = async () => {
    const newMode = !maintenanceMode;
    setMaintenanceMode(newMode);
    try {
      await configService.updateConfig({ maintenanceMode: newMode });
    } catch (err) {
      alert('Failed to update configuration');
    }
  };

  const Switch = ({ checked, onChange, disabled }) => (
    <button 
      onClick={onChange}
      disabled={disabled}
      className={`relative w-14 h-8 rounded-full transition-colors duration-300 focus:outline-none shadow-inner ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${checked ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-gray-600'}`}
    >
      <div className={`absolute left-1 top-1 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${checked ? 'translate-x-6' : 'translate-x-0'}`}></div>
    </button>
  );

  return (
    <div className="animate-fade-in-up max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[var(--color-text-primary)] flex items-center gap-3">
          <Power className="w-8 h-8 text-red-500" />
          Page Kill Switches
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-2">Emergency controls to disable storefront routes or activate maintenance mode.</p>
      </div>

      {/* Master Switch - Maintenance Mode */}
      <div className={`border-2 rounded-2xl p-6 md:p-8 mb-8 transition-all duration-500 relative overflow-hidden ${maintenanceMode ? 'border-red-500 bg-red-50 dark:bg-red-950/20' : 'border-[var(--color-border)] bg-[var(--color-surface)]'}`}>
        {maintenanceMode && <div className="absolute top-0 right-0 w-64 h-64 bg-red-500 opacity-5 rounded-full blur-3xl -mr-20 -mt-20 animate-pulse"></div>}
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg ${maintenanceMode ? 'bg-red-500 text-white animate-pulse' : 'bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-secondary)]'}`}>
              <AlertOctagon className="w-7 h-7" />
            </div>
            <div>
              <h2 className={`text-xl font-black ${maintenanceMode ? 'text-red-600 dark:text-red-400' : 'text-[var(--color-text-primary)]'}`}>Master Maintenance Mode</h2>
              <p className="text-sm font-medium mt-1 max-w-lg text-[var(--color-text-secondary)]">
                Takes the entire storefront offline immediately. All non-admin traffic will be redirected to a "Down for Maintenance" page.
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Switch checked={maintenanceMode} onChange={handleMaintenanceToggle} />
            <span className={`text-xs font-bold uppercase tracking-wider ${maintenanceMode ? 'text-red-500' : 'text-[var(--color-text-secondary)]'}`}>
              {maintenanceMode ? 'Offline' : 'Live'}
            </span>
          </div>
        </div>
      </div>

      {/* Individual Page Toggles */}
      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-[var(--color-border)] bg-[var(--color-background)] flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-[var(--color-primary)]" />
          <h3 className="text-lg font-bold text-[var(--color-text-primary)]">Individual Route Controls</h3>
        </div>
        
        <div className="divide-y divide-[var(--color-border)]">
          {Object.entries(PAGE_CONFIG).map(([key, page]) => {
            const isActive = pageStates[key];
            const isOff = !isActive || maintenanceMode;
            return (
              <div key={key} className={`p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors ${isOff ? 'bg-[var(--color-background)]/50' : 'hover:bg-[var(--color-background)]'}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${isOff ? 'bg-gray-100 text-gray-400 dark:bg-gray-800' : 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]'}`}>
                    <page.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className={`font-bold text-lg ${isOff ? 'text-[var(--color-text-secondary)] line-through opacity-70' : 'text-[var(--color-text-primary)]'}`}>
                        {page.label}
                      </h4>
                      {!isActive && !maintenanceMode && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">Disabled</span>
                      )}
                    </div>
                    <p className={`text-sm ${isOff ? 'text-[var(--color-text-secondary)] opacity-50' : 'text-[var(--color-text-secondary)]'}`}>{page.desc}</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-center gap-1 min-w-[80px]">
                  <Switch 
                    checked={isActive && !maintenanceMode} 
                    onChange={() => handleToggle(key)} 
                    disabled={maintenanceMode}
                  />
                  <span className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${isActive && !maintenanceMode ? 'text-emerald-500' : 'text-[var(--color-text-secondary)]'}`}>
                    {isActive && !maintenanceMode ? 'Active' : 'Killed'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
