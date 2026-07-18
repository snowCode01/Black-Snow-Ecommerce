import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toggleTheme } from '../../config/themeConfig';
import { userService, cartService } from '../../services/api';

const LogoText = () => {
  const [text, setText] = useState(localStorage.getItem('site_logo_text') || 'Black Snow');

  useEffect(() => {
    const handleLogoChange = () => {
      setText(localStorage.getItem('site_logo_text') || 'Black Snow');
    };
    window.addEventListener('logo-change', handleLogoChange);
    return () => window.removeEventListener('logo-change', handleLogoChange);
  }, []);

  const parts = text.split(' ');
  const firstPart = parts[0] || 'Black';
  const rest = parts.slice(1).join(' ') || 'Snow';

  return (
    <span className="text-2xl font-extrabold tracking-tight text-[var(--color-text-primary)]">
      {firstPart} <span className="text-[var(--color-primary)]">{rest}</span>
    </span>
  );
};

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  // Fetch user profile and cart on mount
  useEffect(() => {
    const fetchUserAndCart = async () => {
      if (localStorage.getItem('token')) {
        try {
          const { data } = await userService.getProfile();
          setUser(data);
          const cartRes = await cartService.getCart();
          if (cartRes.data && cartRes.data.items) {
            setCartItems(cartRes.data.items);
          }
        } catch (error) {
          console.error('Error fetching user/cart:', error);
          localStorage.removeItem('token');
        }
      }
    };
    fetchUserAndCart();
  }, []);

  // Listen for cart updates across the app
  useEffect(() => {
    const handleCartUpdate = async () => {
      if (localStorage.getItem('token')) {
        try {
          const cartRes = await cartService.getCart();
          setCartItems(cartRes.data?.items || []);
        } catch (error) {
          console.error('Error updating cart:', error);
        }
      }
    };
    window.addEventListener('cart-updated', handleCartUpdate);
    return () => window.removeEventListener('cart-updated', handleCartUpdate);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsProfileOpen(false);
    navigate('/');
  };

  // Close menus on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
    setIsCartOpen(false);
  }, [location.pathname]);



  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      toggleTheme(true);
    }
  }, []);

  const handleThemeToggle = () => {
    const newThemeMode = !isDarkMode;
    setIsDarkMode(newThemeMode);
    toggleTheme(newThemeMode);
  };

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
    setIsCartOpen(false); // قفل السلة لو مفتوحة
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
    setIsProfileOpen(false); // قفل البروفايل لو مفتوح
  };

  return (
    <nav className="bg-[var(--color-surface)] border-b border-[var(--color-border)] sticky top-0 z-50 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <svg className="w-6 h-6 text-white dark:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01" />
                </svg>
              </div>
              <LogoText />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/" className={`font-semibold transition-colors ${location.pathname === '/' ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-primary)] hover:text-[var(--color-primary)]'}`}>Home</Link>
            <Link to="/laptops" className={`font-medium transition-colors ${location.pathname.includes('/laptop') || location.pathname === '/product' ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]'}`}>Laptops</Link>
            <Link to="/mobiles" className={`font-medium transition-colors ${location.pathname.includes('/mobile') ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]'}`}>Mobiles</Link>
            <Link to="/accessories" className={`font-medium transition-colors ${location.pathname.includes('/accessories') ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]'}`}>Accessories</Link>
            <Link to="/offers" className="text-[var(--color-accent)] hover:brightness-110 font-bold flex items-center gap-1 transition-all hover:scale-105">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
              </svg>
              Offers
            </Link>
          </div>

          {/* Right Side Icons & Actions */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Search */}
            <button className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-transform hover:scale-110">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Theme Toggle */}
            <button 
              onClick={handleThemeToggle}
              className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-transform hover:scale-110 p-1 rounded-full bg-[var(--color-background)] border border-[var(--color-border)]"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? (
                <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Language Toggle */}
            <button className="text-sm font-bold text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">
              AR
            </button>

            {/* Cart Dropdown */}
            <div className="relative">
              <button 
                onClick={toggleCart}
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-transform hover:scale-110 relative"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[var(--color-surface)]">
                  {cartItems.length}
                </span>
              </button>

              {/* Cart Dropdown Menu */}
              {isCartOpen && (
                <div className="absolute right-0 mt-4 w-80 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-2xl z-50 overflow-hidden">
                  <div className="px-4 py-3 bg-[var(--color-background)] border-b border-[var(--color-border)] flex justify-between items-center">
                    <span className="font-bold text-[var(--color-text-primary)]">Shopping Cart</span>
                    <span className="text-sm text-[var(--color-text-secondary)]">{cartItems.length} Items</span>
                  </div>
                  
                  <div className="max-h-64 overflow-y-auto p-2">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-2 hover:bg-[var(--color-background)] rounded-lg transition-colors">
                        <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-md flex items-center justify-center p-1 border border-[var(--color-border)]">
                          <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-[var(--color-text-primary)] truncate">{item.name}</h4>
                          <p className="text-xs text-[var(--color-text-secondary)]">Qty: {item.qty}</p>
                        </div>
                        <div className="text-sm font-bold text-[var(--color-primary)] whitespace-nowrap ml-2">
                          {item.price.toLocaleString()} EGP
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 border-t border-[var(--color-border)] bg-[var(--color-background)]">
                    <div className="flex justify-between mb-4">
                      <span className="text-sm font-semibold text-[var(--color-text-secondary)]">Subtotal</span>
                      <span className="text-base font-bold text-[var(--color-text-primary)]">
                        {cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0).toLocaleString()} EGP
                      </span>
                    </div>
                    <Link to="/checkout" onClick={() => setIsCartOpen(false)} className="w-full py-2.5 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white text-sm font-bold rounded-lg transition-colors flex justify-center items-center gap-2">
                      Open Cart
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Dropdown */}
            <div className="relative">
              {user ? (
                <>
                  <button 
                    onClick={toggleProfile}
                    className="flex items-center focus:outline-none transition-transform hover:scale-105"
                  >
                    <img 
                      src={user.avatar || "https://ui-avatars.com/api/?name=" + user.firstName + "&background=random"} 
                      alt="User avatar" 
                      className="w-9 h-9 rounded-full border-2 border-[var(--color-primary)] object-cover"
                    />
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-4 w-56 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-2xl py-2 z-50">
                      <div className="px-4 py-3 border-b border-[var(--color-border)] mb-2 bg-[var(--color-background)]">
                        <p className="text-sm text-[var(--color-text-primary)] font-bold">{user.firstName} {user.lastName}</p>
                        <p className="text-xs text-[var(--color-text-secondary)] truncate mt-1">{user.email}</p>
                      </div>
                      <Link to="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-[var(--color-primary)] transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        My Profile
                      </Link>
                      <Link to="/orders" className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-[var(--color-primary)] transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                        My Orders
                      </Link>
                      {user.role === 'admin' && (
                        <Link to="/admin" className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-[var(--color-primary)] transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                          Admin Dashboard
                        </Link>
                      )}
                      <Link to="/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-[var(--color-primary)] transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
                        Settings
                      </Link>
                      <div className="border-t border-[var(--color-border)] my-2"></div>
                      <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                        Logout
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login" className="text-sm font-bold text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors">Login</Link>
                  <Link to="/register" className="text-sm font-bold bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg hover:bg-[var(--color-primary-dark)] transition-colors">Sign up</Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <button onClick={handleThemeToggle} className="text-[var(--color-text-secondary)]">
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] focus:outline-none"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isMenuOpen && (
        <div className="md:hidden bg-[var(--color-surface)] border-t border-[var(--color-border)] px-4 pt-2 pb-6 space-y-1 shadow-inner absolute w-full left-0">
          <Link to="/" className="block px-3 py-3 rounded-md text-base font-bold text-[var(--color-primary)] bg-[var(--color-primary)]/10">Home</Link>
          <Link to="/laptops" className={`block px-3 py-3 rounded-md text-base font-medium ${location.pathname.includes('/laptop') ? 'text-[var(--color-primary)] bg-[var(--color-primary)]/10' : 'text-[var(--color-text-primary)] hover:bg-[var(--color-background)]'}`}>Laptops</Link>
          <Link to="/mobiles" className={`block px-3 py-3 rounded-md text-base font-medium ${location.pathname.includes('/mobile') ? 'text-[var(--color-primary)] bg-[var(--color-primary)]/10' : 'text-[var(--color-text-primary)] hover:bg-[var(--color-background)]'}`}>Mobiles</Link>
          <Link to="/accessories" className={`block px-3 py-3 rounded-md text-base font-medium ${location.pathname.includes('/accessories') ? 'text-[var(--color-primary)] bg-[var(--color-primary)]/10' : 'text-[var(--color-text-primary)] hover:bg-[var(--color-background)]'}`}>Accessories</Link>
          <Link to="/offers" className="block px-3 py-3 rounded-md text-base font-bold text-[var(--color-accent)]">Offers & Deals</Link>
          
          <div className="border-t border-[var(--color-border)] mt-4 pt-4">
            {user ? (
              <>
                <div className="flex items-center px-3 mb-4">
                  <img src={user.avatar || "https://ui-avatars.com/api/?name=" + user.firstName + "&background=random"} alt="User" className="w-10 h-10 rounded-full border border-[var(--color-primary)]" />
                  <div className="ml-3">
                    <div className="text-base font-bold text-[var(--color-text-primary)]">{user.firstName} {user.lastName}</div>
                    <div className="text-sm text-[var(--color-text-secondary)]">{user.email}</div>
                  </div>
                </div>
                <Link to="/checkout" className="flex items-center justify-between px-3 py-3 rounded-md text-base font-medium text-[var(--color-text-secondary)] hover:bg-gray-100 dark:hover:bg-gray-800">
                  <span>My Cart</span>
                  <span className="bg-[var(--color-primary)] text-white px-2 py-0.5 rounded-full text-xs font-bold">{cartItems.length}</span>
                </Link>
                <Link to="/orders" className="block px-3 py-3 rounded-md text-base font-medium text-[var(--color-text-secondary)] hover:bg-gray-100 dark:hover:bg-gray-800">My Orders</Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="block px-3 py-3 rounded-md text-base font-medium text-[var(--color-text-secondary)] hover:bg-gray-100 dark:hover:bg-gray-800">Admin Dashboard</Link>
                )}
                <button onClick={handleLogout} className="block w-full text-left px-3 py-3 rounded-md text-base font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 mt-2">Log out</button>
              </>
            ) : (
              <div className="px-3 py-2 flex flex-col gap-3">
                <Link to="/login" className="block w-full text-center px-4 py-2 bg-gray-100 dark:bg-gray-800 text-[var(--color-text-primary)] font-bold rounded-lg">Login</Link>
                <Link to="/register" className="block w-full text-center px-4 py-2 bg-[var(--color-primary)] text-white font-bold rounded-lg">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};