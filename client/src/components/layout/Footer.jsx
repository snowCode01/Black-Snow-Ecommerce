import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-[var(--color-surface)] border-t border-[var(--color-border)] pt-12 pb-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Info */}
          <div className="md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-[var(--color-primary)] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-[var(--color-text-primary)]">ElectroStore</span>
            </a>
            <p className="text-[var(--color-text-secondary)] text-sm mb-4">
              Your ultimate destination for premium laptops, smartphones, and cutting-edge electronic accessories in Egypt.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-[var(--color-text-primary)] uppercase tracking-wider mb-4">Shop</h3>
            <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
              <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">Laptops & PCs</a></li>
              <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">Smartphones</a></li>
              <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">Audio & Accessories</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors">Special Offers</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold text-[var(--color-text-primary)] uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
              <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold text-[var(--color-text-primary)] uppercase tracking-wider mb-4">Stay Updated</h3>
            <p className="text-sm text-[var(--color-text-secondary)] mb-4">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] rounded-l-lg focus:outline-none focus:border-[var(--color-primary)] text-sm"
              />
              <button 
                type="submit"
                className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-4 py-2 rounded-r-lg transition-colors text-sm font-semibold"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-[var(--color-border)] pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-[var(--color-text-secondary)] mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} ElectroStore. All rights reserved.
          </p>
          <div className="flex space-x-6 text-[var(--color-text-secondary)]">
            {/* Social Icons Mock */}
            <a href="#" className="hover:text-[var(--color-primary)] transition-colors"><span className="sr-only">Facebook</span>FB</a>
            <a href="#" className="hover:text-[var(--color-primary)] transition-colors"><span className="sr-only">Twitter</span>TW</a>
            <a href="#" className="hover:text-[var(--color-primary)] transition-colors"><span className="sr-only">Instagram</span>IG</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
