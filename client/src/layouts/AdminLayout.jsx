import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, Bell, MonitorSmartphone } from 'lucide-react';

export const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHub = location.pathname === '/admin/hub' || location.pathname === '/admin';

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col">
      
      {/* Topbar */}
      <header className="h-20 bg-[var(--color-surface)] border-b border-[var(--color-border)] px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-4">
          {!isHub ? (
            <button 
              onClick={() => navigate('/admin/hub')}
              className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 p-2 rounded-lg transition-colors flex items-center gap-1 font-bold"
            >
              <ChevronLeft className="w-5 h-5" /> Back to Hub
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center flex-shrink-0 shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" /></svg>
              </div>
              <h2 className="text-xl font-extrabold text-[var(--color-text-primary)]">Admin Control Center</h2>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="hidden md:flex relative group">
            <input type="text" placeholder="Search..." className="w-64 pl-10 pr-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] rounded-full text-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 text-[var(--color-text-primary)] transition-all" />
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)] group-focus-within:text-[var(--color-primary)] transition-colors" />
          </div>

          {/* Notifications */}
          <button className="relative p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-background)] rounded-full transition-all">
            <Bell className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-[var(--color-surface)] rounded-full animate-pulse"></span>
          </button>
          
          {/* View Store Button */}
          <Link to="/" className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg text-sm font-bold text-[var(--color-text-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all shadow-sm hover:shadow-md">
            <MonitorSmartphone className="w-4 h-4" />
            View Storefront
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-6 shadow-sm min-h-full">
          {children}
        </div>
      </main>

    </div>
  );
};
