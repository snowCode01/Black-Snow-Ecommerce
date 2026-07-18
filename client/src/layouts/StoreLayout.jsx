import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export const StoreLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)] transition-colors duration-300">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <Footer />
    </div>
  );
};
