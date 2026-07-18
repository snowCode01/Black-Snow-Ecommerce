import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, Shield, Palette, LifeBuoy, Settings, ChevronRight } from 'lucide-react';

const SETTINGS_LINKS = [
  { path: '/settings/profile', label: 'Profile Information', icon: User, description: 'Update your name, email, phone number, and avatar.' },
  { path: '/settings/security', label: 'Security & Password', icon: Shield, description: 'Manage passwords, active sessions, and account deletion.' },
  { path: '/settings/appearance', label: 'Appearance & Language', icon: Palette, description: 'Toggle Light/Dark mode and set your language preference.' },
  { path: '/settings/support', label: 'Help & Support', icon: LifeBuoy, description: 'Contact support, view previous tickets, and live chat.' },
];

export const SettingsLayout = ({ children }) => {
  const location = useLocation();
  const isRoot = location.pathname === '/settings' || location.pathname === '/settings/';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in-up min-h-[80vh]">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[var(--color-text-primary)] flex items-center gap-3">
          <Settings className="w-8 h-8 text-[var(--color-primary)]" />
          User Settings Hub
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-2">Manage your account preferences, security, and support tickets.</p>
      </div>

      {isRoot ? (
        /* The Hub - Grid of Cards */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SETTINGS_LINKS.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col items-start relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary)] opacity-5 rounded-full blur-3xl group-hover:opacity-20 transition-opacity"></div>
              
              <div className="w-14 h-14 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary)] group-hover:scale-110 group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all duration-300 mb-6 shadow-sm">
                <link.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-primary)] transition-colors">{link.label}</h3>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed flex-grow">{link.description}</p>
              <div className="mt-6 flex items-center text-[var(--color-primary)] font-semibold text-sm opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                Manage Settings <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        /* No Sidebar Layout for Inner Pages */
        <div className="flex flex-col">
          <div className="mb-6">
            <Link to="/settings" className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg text-sm font-bold text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all shadow-sm hover:shadow-md">
              <ChevronRight className="w-4 h-4 rotate-180" /> Back to Settings Hub
            </Link>
          </div>
          <main className="w-full max-w-4xl mx-auto">
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-sm overflow-hidden animate-slide-in-right">
              {children}
            </div>
          </main>
        </div>
      )}
    </div>
  );
};
