import React from 'react';
import { Link } from 'react-router-dom';
import { Users, BarChart3, PackagePlus, Power, Palette, ShoppingBag, ArrowRight } from 'lucide-react';

export const AdminHub = () => {
  const HUB_CARDS = [
    {
      title: 'Users Management',
      path: '/admin/users',
      icon: Users,
      desc: 'Manage roles, permissions, and ban users.',
      badge: '5 New Users',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      title: 'Advanced Analytics',
      path: '/admin/analytics',
      icon: BarChart3,
      desc: 'Deep dive into revenue, CAC, and conversion data.',
      badge: '+12% Rev',
      color: 'from-emerald-500 to-green-400'
    },
    {
      title: 'Dynamic Product Entry',
      path: '/admin/products/add',
      icon: PackagePlus,
      desc: 'Intelligent wizard for adding complex products.',
      badge: 'Action Needed',
      color: 'from-purple-500 to-fuchsia-400'
    },
    {
      title: 'Orders Management',
      path: '/admin/orders',
      icon: ShoppingBag,
      desc: 'Kanban tracking for all store orders.',
      badge: '12 Pending',
      color: 'from-orange-500 to-amber-400'
    },
    {
      title: 'Deep Theming',
      path: '/admin/theme',
      icon: Palette,
      desc: 'Live real-time storefront color editor.',
      color: 'from-pink-500 to-rose-400'
    },
    {
      title: 'Page Kill Switches',
      path: '/admin/killswitches',
      icon: Power,
      desc: 'Emergency toggles to disable storefront routes.',
      badge: 'High Security',
      color: 'from-red-600 to-red-400'
    }
  ];

  return (
    <div className="animate-fade-in-up">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[var(--color-text-primary)]">Admin Control Hub</h1>
        <p className="text-[var(--color-text-secondary)] mt-2">Welcome back, Super Admin. Select a module below to begin.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {HUB_CARDS.map((card, idx) => (
          <Link 
            key={idx} 
            to={card.path}
            className="group relative bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-6 overflow-hidden hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-2xl flex flex-col"
          >
            {/* Background Glow */}
            <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${card.color} opacity-5 group-hover:opacity-10 rounded-full blur-3xl -mr-12 -mt-12 transition-opacity duration-500`}></div>
            
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <card.icon className="w-7 h-7" />
              </div>
              {card.badge && (
                <span className="px-3 py-1 bg-[var(--color-background)] border border-[var(--color-border)] rounded-full text-xs font-bold text-[var(--color-text-secondary)] group-hover:border-[var(--color-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                  {card.badge}
                </span>
              )}
            </div>

            <div className="relative z-10 flex-grow">
              <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-primary)] transition-colors">{card.title}</h3>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{card.desc}</p>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors relative z-10">
              Access Module <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
