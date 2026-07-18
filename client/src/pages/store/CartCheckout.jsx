import React, { useState, useEffect } from 'react';
import { orderService, cartService } from '../../services/api';

export const CartCheckout = () => {
  const [step, setStep] = useState(1); // 1: Cart, 2: Shipping, 3: Payment
  
  // Cart State
  const [cartItems, setCartItems] = useState([]);
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);

  // Shipping State
  const [shippingDetails, setShippingDetails] = useState({ fullName: '', address: '', city: '', phone: '' });
  const [shippingErrors, setShippingErrors] = useState({});

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'cod'
  const [cardDetails, setCardDetails] = useState({ number: '', name: '', expiry: '', cvc: '' });
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  
  // Order Success State
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [createdOrderToken, setCreatedOrderToken] = useState(null);

  // Fetch cart on mount
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const { data } = await cartService.getCart();
        if (data && data.items) setCartItems(data.items);
      } catch (err) {
        console.error("Failed to load cart", err);
      }
    };
    if (localStorage.getItem('token')) fetchCart();
  }, []);

  const syncCartWithServer = async (newItems) => {
    try {
      await cartService.syncCart(newItems);
      window.dispatchEvent(new Event('cart-updated'));
    } catch (err) {
      console.error("Failed to sync cart", err);
    }
  };

  // Math
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const tax = subtotal * 0.14; // 14% VAT in Egypt
  const shippingCost = subtotal > 0 ? 100 : 0;
  const total = subtotal + tax + shippingCost - discount;

  // --- Handlers ---
  // --- Handlers ---
  const handleQtyChange = (id, delta) => {
    const newItems = cartItems.map(item => {
      if (item._id === id || item.product === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    });
    setCartItems(newItems);
    syncCartWithServer(newItems);
  };

  const handleRemove = (id) => {
    const newItems = cartItems.filter(item => item._id !== id && item.product !== id);
    setCartItems(newItems);
    syncCartWithServer(newItems);
  };

  const applyCoupon = (e) => {
    e.preventDefault();
    if (coupon.toUpperCase() === 'BLACKSNOW10') {
      setDiscount(subtotal * 0.10);
    } else {
      alert('Invalid coupon code');
      setDiscount(0);
    }
  };

  const validateShipping = (e) => {
    e.preventDefault();
    const errors = {};
    if (!shippingDetails.fullName.trim()) errors.fullName = 'Full Name is required';
    if (!shippingDetails.address.trim()) errors.address = 'Address is required';
    if (!shippingDetails.city.trim()) errors.city = 'City is required';
    if (!shippingDetails.phone.trim() || shippingDetails.phone.length < 11) errors.phone = 'Valid Phone number is required';
    
    if (Object.keys(errors).length === 0) {
      setShippingErrors({});
      setStep(3);
      window.scrollTo(0, 0);
    } else {
      setShippingErrors(errors);
    }
  };

  const processPayment = async (e) => {
    e.preventDefault();
    try {
      // Map frontend cart format to backend order schema
      const orderItems = cartItems.map(item => ({
        product: item.product,
        name: item.name,
        qty: item.qty,
        image: item.image,
        price: item.price
      }));

      const { data } = await orderService.createOrder({
        orderItems,
        shippingAddress: {
          address: shippingDetails.address,
          city: shippingDetails.city,
          postalCode: '11111', // default mock
          country: 'Egypt'
        },
        paymentMethod: paymentMethod === 'card' ? 'Credit Card' : 'Cash On Delivery',
        itemsPrice: subtotal,
        taxPrice: tax,
        shippingPrice: shippingCost,
        totalPrice: total
      });
      
      
      // Store the generated order token to show user
      setCreatedOrderToken(data.trackingNumber);
      
      // Clear Cart
      setCartItems([]);
      await cartService.syncCart([]);
      window.dispatchEvent(new Event('cart-updated'));

      setShowSuccessModal(true);
    } catch (error) {
      alert('Failed to place order: ' + (error.response?.data?.message || error.message));
    }
  };

  // --- Sub-components (Renderers) ---
  const renderStepper = () => (
    <div className="flex items-center justify-center mb-12">
      {['Cart Review', 'Shipping Details', 'Payment'].map((label, idx) => {
        const stepNumber = idx + 1;
        const isActive = step >= stepNumber;
        const isCurrent = step === stepNumber;
        return (
          <React.Fragment key={label}>
            <div className={`flex flex-col items-center relative ${isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-all duration-300 ${isCurrent ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-primary/30 scale-110' : isActive ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-border)] text-[var(--color-text-secondary)]'}`}>
                {isActive && !isCurrent ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> : stepNumber}
              </div>
              <span className={`text-xs sm:text-sm font-semibold absolute -bottom-6 w-24 text-center ${isCurrent ? 'text-[var(--color-text-primary)]' : ''}`}>{label}</span>
            </div>
            {stepNumber < 3 && (
              <div className={`flex-1 h-1 mx-2 sm:mx-4 rounded-full max-w-[100px] sm:max-w-[150px] transition-all duration-500 ${step > stepNumber ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-border)]'}`}></div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );

  const renderCart = () => (
    <div className="flex flex-col lg:flex-row gap-8 animate-fade-in-up">
      <div className="w-full lg:w-2/3">
        <div className="card p-6">
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6">Shopping Cart ({cartItems.length} items)</h2>
          
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              <p className="text-xl text-[var(--color-text-secondary)] font-medium">Your cart is empty.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map(item => (
                <div key={item._id || item.product} className="flex flex-col sm:flex-row items-center gap-6 p-4 border border-[var(--color-border)] rounded-xl hover:shadow-md transition-shadow">
                  <div className="w-24 h-24 flex-shrink-0 bg-white dark:bg-gray-800 rounded-lg p-2 border border-[var(--color-border)] flex items-center justify-center">
                    <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-wider">{item.brand || 'Store'}</span>
                    <h3 className="text-lg font-bold text-[var(--color-text-primary)] line-clamp-2">{item.name}</h3>
                    <p className="text-[var(--color-text-secondary)] font-medium mt-1">{item.price.toLocaleString()} EGP</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg h-10">
                      <button onClick={() => handleQtyChange(item._id || item.product, -1)} className="px-3 hover:text-[var(--color-primary)] transition-colors">−</button>
                      <span className="w-8 text-center font-bold text-[var(--color-text-primary)]">{item.qty}</span>
                      <button onClick={() => handleQtyChange(item._id || item.product, 1)} className="px-3 hover:text-[var(--color-primary)] transition-colors">+</button>
                    </div>
                    <button onClick={() => handleRemove(item._id || item.product)} className="p-2 text-[var(--color-text-secondary)] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Remove item">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <div className="w-full lg:w-1/3">
        <div className="card p-6 sticky top-24">
          <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-6">Order Summary</h3>
          
          <form onSubmit={applyCoupon} className="flex gap-2 mb-6 pb-6 border-b border-[var(--color-border)]">
            <input 
              type="text" 
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Promo code" 
              className="flex-1 bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--color-primary)] text-sm"
            />
            <button type="submit" className="bg-[var(--color-text-primary)] hover:bg-black dark:hover:bg-gray-700 text-[var(--color-background)] px-4 py-2 rounded-lg font-bold text-sm transition-colors">Apply</button>
          </form>

          <div className="space-y-3 mb-6 text-sm">
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <span>Subtotal</span>
              <span className="font-bold text-[var(--color-text-primary)]">{subtotal.toLocaleString()} EGP</span>
            </div>
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <span>VAT (14%)</span>
              <span className="font-bold text-[var(--color-text-primary)]">{tax.toLocaleString()} EGP</span>
            </div>
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <span>Shipping</span>
              <span className="font-bold text-[var(--color-text-primary)]">{shippingCost === 0 ? 'Free' : `${shippingCost.toLocaleString()} EGP`}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[var(--color-success)] font-bold">
                <span>Discount</span>
                <span>-{discount.toLocaleString()} EGP</span>
              </div>
            )}
          </div>

          <div className="border-t border-[var(--color-border)] pt-4 mb-6">
            <div className="flex justify-between items-end">
              <span className="text-base font-bold text-[var(--color-text-primary)]">Total</span>
              <span className="text-2xl font-extrabold text-[var(--color-primary)]">{total.toLocaleString()} EGP</span>
            </div>
          </div>

          <button 
            onClick={() => { if(cartItems.length > 0) setStep(2); window.scrollTo(0,0); }}
            disabled={cartItems.length === 0}
            className="w-full btn-primary py-3 flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Proceed to Checkout
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </button>
        </div>
      </div>
    </div>
  );

  const renderShipping = () => (
    <div className="max-w-2xl mx-auto animate-fade-in-up">
      <div className="card p-6 md:p-8">
        <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
          <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          Shipping Address
        </h2>
        
        <form onSubmit={validateShipping} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-2">Full Name</label>
            <input 
              type="text" 
              value={shippingDetails.fullName}
              onChange={(e) => setShippingDetails({...shippingDetails, fullName: e.target.value})}
              className={`w-full px-4 py-3 bg-[var(--color-background)] border ${shippingErrors.fullName ? 'border-red-500 focus:ring-red-500' : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-[var(--color-primary)]'} rounded-xl text-[var(--color-text-primary)] focus:outline-none focus:ring-1 transition-all`}
              placeholder="e.g. Youssef Ahmed"
            />
            {shippingErrors.fullName && <p className="text-red-500 text-xs mt-1 font-medium">{shippingErrors.fullName}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-2">Detailed Address</label>
            <textarea 
              rows="3"
              value={shippingDetails.address}
              onChange={(e) => setShippingDetails({...shippingDetails, address: e.target.value})}
              className={`w-full px-4 py-3 bg-[var(--color-background)] border ${shippingErrors.address ? 'border-red-500 focus:ring-red-500' : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-[var(--color-primary)]'} rounded-xl text-[var(--color-text-primary)] focus:outline-none focus:ring-1 transition-all resize-none`}
              placeholder="Building, Street, Area"
            ></textarea>
            {shippingErrors.address && <p className="text-red-500 text-xs mt-1 font-medium">{shippingErrors.address}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-2">City / Governorate</label>
              <select 
                value={shippingDetails.city}
                onChange={(e) => setShippingDetails({...shippingDetails, city: e.target.value})}
                className={`w-full px-4 py-3 bg-[var(--color-background)] border ${shippingErrors.city ? 'border-red-500 focus:ring-red-500' : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-[var(--color-primary)]'} rounded-xl text-[var(--color-text-primary)] focus:outline-none focus:ring-1 transition-all appearance-none cursor-pointer`}
              >
                <option value="">Select a city</option>
                <option value="Cairo">Cairo</option>
                <option value="Giza">Giza</option>
                <option value="Alexandria">Alexandria</option>
                <option value="Mansoura">Mansoura</option>
              </select>
              {shippingErrors.city && <p className="text-red-500 text-xs mt-1 font-medium">{shippingErrors.city}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-2">Phone Number</label>
              <input 
                type="tel" 
                value={shippingDetails.phone}
                onChange={(e) => setShippingDetails({...shippingDetails, phone: e.target.value})}
                className={`w-full px-4 py-3 bg-[var(--color-background)] border ${shippingErrors.phone ? 'border-red-500 focus:ring-red-500' : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-[var(--color-primary)]'} rounded-xl text-[var(--color-text-primary)] focus:outline-none focus:ring-1 transition-all`}
                placeholder="01xxxxxxxxx"
              />
              {shippingErrors.phone && <p className="text-red-500 text-xs mt-1 font-medium">{shippingErrors.phone}</p>}
            </div>
          </div>

          <div className="flex justify-between items-center pt-6 mt-6 border-t border-[var(--color-border)]">
            <button type="button" onClick={() => setStep(1)} className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] font-semibold transition-colors">
              &larr; Back to Cart
            </button>
            <button type="submit" className="btn-primary py-3 px-8 shadow-lg">
              Continue to Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const renderPayment = () => (
    <div className="flex flex-col lg:flex-row gap-8 animate-fade-in-up max-w-5xl mx-auto">
      <div className="w-full lg:w-2/3">
        <div className="card p-6 md:p-8">
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
            <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
            Payment Method
          </h2>
          
          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => setPaymentMethod('card')}
              className={`flex-1 py-4 border-2 rounded-xl font-bold transition-all flex flex-col items-center justify-center gap-2 ${paymentMethod === 'card' ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5 text-[var(--color-primary)]' : 'border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-secondary)]'}`}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              Credit Card
            </button>
            <button 
              onClick={() => setPaymentMethod('cod')}
              className={`flex-1 py-4 border-2 rounded-xl font-bold transition-all flex flex-col items-center justify-center gap-2 ${paymentMethod === 'cod' ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5 text-[var(--color-primary)]' : 'border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-secondary)]'}`}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              Cash on Delivery
            </button>
          </div>

          <form onSubmit={processPayment}>
            {paymentMethod === 'card' && (
              <div className="space-y-6">
                {/* 3D Card Animation Wrapper */}
                <div className="perspective-1000 w-full max-w-sm mx-auto mb-8 h-56 relative cursor-pointer" onClick={() => setIsCardFlipped(!isCardFlipped)}>
                  <div className={`w-full h-full absolute transform-style-preserve-3d transition-transform duration-700 ease-in-out ${isCardFlipped ? 'rotate-y-180' : ''}`}>
                    {/* Front of card */}
                    <div className="absolute w-full h-full backface-hidden bg-gradient-to-tr from-gray-900 to-gray-700 rounded-2xl p-6 text-white shadow-xl flex flex-col justify-between overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                      <div className="flex justify-between items-center relative z-10">
                        <svg className="w-10 h-10 opacity-80" viewBox="0 0 48 48" fill="none"><path d="M45 35c0 2.209-1.791 4-4 4H7c-2.209 0-4-1.791-4-4V13c0-2.209 1.791-4 4-4h34c2.209 0 4 1.791 4 4v22z" fill="#ff9800"/><path d="M15 24h18v4H15v-4z" fill="#fff"/></svg>
                        <span className="font-bold text-lg italic opacity-80">VISA</span>
                      </div>
                      <div className="relative z-10">
                        <p className="font-mono text-xl tracking-widest mb-2 opacity-90">{cardDetails.number || '#### #### #### ####'}</p>
                        <div className="flex justify-between font-mono text-sm opacity-70 uppercase">
                          <span>{cardDetails.name || 'Card Holder'}</span>
                          <span>{cardDetails.expiry || 'MM/YY'}</span>
                        </div>
                      </div>
                    </div>
                    {/* Back of card */}
                    <div className="absolute w-full h-full backface-hidden bg-gradient-to-tr from-gray-800 to-gray-900 rounded-2xl shadow-xl flex flex-col rotate-y-180 overflow-hidden">
                      <div className="w-full h-12 bg-black mt-6"></div>
                      <div className="p-4">
                        <div className="w-full h-8 bg-gray-300 rounded flex items-center justify-end px-4 text-black font-mono italic">
                          {cardDetails.cvc || '***'}
                        </div>
                      </div>
                      <p className="text-[10px] text-gray-400 px-4 text-center mt-auto mb-4 opacity-50">This card is issued by Mock Bank. Use for testing purposes only.</p>
                    </div>
                  </div>
                </div>

                {/* Form Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">Card Number</label>
                    <input 
                      type="text" 
                      maxLength="19"
                      value={cardDetails.number}
                      onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                      onFocus={() => setIsCardFlipped(false)}
                      className="w-full px-4 py-3 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary)] font-mono"
                      placeholder="0000 0000 0000 0000"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">Cardholder Name</label>
                    <input 
                      type="text" 
                      value={cardDetails.name}
                      onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                      onFocus={() => setIsCardFlipped(false)}
                      className="w-full px-4 py-3 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary)] uppercase"
                      placeholder="JOHN DOE"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">Expiry Date</label>
                    <input 
                      type="text" 
                      maxLength="5"
                      value={cardDetails.expiry}
                      onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                      onFocus={() => setIsCardFlipped(false)}
                      className="w-full px-4 py-3 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary)] font-mono"
                      placeholder="MM/YY"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">CVC / CVV</label>
                    <input 
                      type="text" 
                      maxLength="3"
                      value={cardDetails.cvc}
                      onChange={(e) => setCardDetails({...cardDetails, cvc: e.target.value})}
                      onFocus={() => setIsCardFlipped(true)}
                      className="w-full px-4 py-3 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary)] font-mono"
                      placeholder="123"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6 text-center">
                <svg className="w-12 h-12 text-blue-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">Pay in cash upon delivery</h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">Please prepare the exact amount of <span className="font-bold">{total.toLocaleString()} EGP</span> when the courier arrives.</p>
              </div>
            )}

            <div className="flex justify-between items-center pt-8 mt-8 border-t border-[var(--color-border)]">
              <button type="button" onClick={() => setStep(2)} className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] font-semibold transition-colors">
                &larr; Back to Shipping
              </button>
              <button type="submit" className="btn-primary py-3 px-8 shadow-lg flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Confirm Order
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="w-full lg:w-1/3">
        <div className="card p-6 sticky top-24 bg-[var(--color-background)]/50 backdrop-blur-md border-[var(--color-primary)]/20">
          <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4 border-b border-[var(--color-border)] pb-4">Final Summary</h3>
          <div className="space-y-4 mb-6">
            {cartItems.map(item => (
              <div key={item._id || item.product} className="flex justify-between items-start text-sm">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-[var(--color-primary)]">{item.qty}x</span>
                  <span className="text-[var(--color-text-secondary)] line-clamp-2 pr-4">{item.name}</span>
                </div>
                <span className="font-bold text-[var(--color-text-primary)] whitespace-nowrap">{(item.price * item.qty).toLocaleString()} EGP</span>
              </div>
            ))}
          </div>
          <div className="border-t border-[var(--color-border)] pt-4 flex justify-between items-end">
             <span className="text-base font-bold text-[var(--color-text-primary)]">Total to Pay</span>
             <span className="text-2xl font-extrabold text-[var(--color-primary)]">{total.toLocaleString()} EGP</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-24 lg:mb-0 animate-fade-in-up">
      
      {/* Required CSS for 3D Card Animation */}
      <style dangerouslySetInnerHTML={{__html: `
        .perspective-1000 { perspective: 1000px; }
        .transform-style-preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}} />

      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl lg:text-4xl font-extrabold text-[var(--color-text-primary)] mb-2">Checkout</h1>
        <p className="text-[var(--color-text-secondary)]">Complete your order safely and securely.</p>
      </div>

      {/* Stepper */}
      {renderStepper()}

      {/* Step Content */}
      <div className="mt-8 transition-all duration-500">
        {step === 1 && renderCart()}
        {step === 2 && renderShipping()}
        {step === 3 && renderPayment()}
      </div>

      {/* Order Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-[var(--color-surface)] rounded-3xl p-8 max-w-md w-full shadow-2xl transform scale-100 animate-fade-in-up text-center border border-[var(--color-border)]">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-2xl font-extrabold text-[var(--color-text-primary)] mb-2">Order Confirmed!</h2>
            <p className="text-[var(--color-text-secondary)] mb-6">Thank you for shopping with Black Snow. Your order token <span className="font-bold text-[var(--color-primary)]">{createdOrderToken || '#BS-789210'}</span> has been placed successfully.</p>
            <div className="bg-[var(--color-background)] rounded-xl p-4 mb-8 border border-[var(--color-border)]">
              <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-1">We've sent a confirmation email to:</p>
              <p className="font-bold text-[var(--color-text-primary)]">youssef@blacksnow.com</p>
            </div>
            <button onClick={() => window.location.href = '/'} className="w-full btn-primary py-3">
              Continue Shopping
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
