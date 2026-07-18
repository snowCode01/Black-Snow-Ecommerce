import React, { useState, useRef } from 'react';
import { Camera, CheckCircle2, Loader2, Save } from 'lucide-react';

export const ProfileSettings = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState('https://i.pravatar.cc/150?img=11');
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    firstName: 'Youssef',
    lastName: 'Ahmed',
    email: 'youssef@blacksnow.com',
    phone: '+20 123 456 7890'
  });

  const handleInputChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API Call
    setTimeout(() => {
      setIsSaving(false);
    }, 1500);
  };

  return (
    <div>
      <div className="p-6 border-b border-[var(--color-border)] bg-[var(--color-background)]">
        <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">Profile Information</h2>
        <p className="text-[var(--color-text-secondary)] mt-1">Update your personal details and public avatar.</p>
      </div>

      <form onSubmit={handleSave} className="p-6 md:p-8 space-y-8">
        
        {/* Avatar Upload Section */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[var(--color-background)] shadow-lg relative">
              <img src={avatarPreview} alt="Profile Avatar" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="absolute bottom-0 right-0 bg-[var(--color-primary)] text-white p-1.5 rounded-full border-2 border-white dark:border-gray-800 shadow-md">
              <Camera className="w-4 h-4" />
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleAvatarChange} 
              accept="image/*" 
              className="hidden" 
            />
          </div>
          <div>
            <h3 className="font-bold text-[var(--color-text-primary)] text-lg">Profile Avatar</h3>
            <p className="text-[var(--color-text-secondary)] text-sm mt-1 mb-3">JPG, GIF or PNG. Max size of 2MB.</p>
            <div className="flex gap-3">
              <button type="button" onClick={() => fileInputRef.current?.click()} className="px-4 py-2 bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-semibold rounded-lg text-sm hover:bg-[var(--color-primary)] hover:text-white transition-colors">
                Upload New
              </button>
              <button type="button" onClick={() => setAvatarPreview('https://i.pravatar.cc/150?img=11')} className="px-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-secondary)] font-semibold rounded-lg text-sm hover:text-red-500 hover:border-red-500 transition-colors">
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-[var(--color-text-primary)]">First Name</label>
            <input 
              type="text" 
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-[var(--color-text-primary)]">Last Name</label>
            <input 
              type="text" 
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all"
              required
            />
          </div>
          <div className="space-y-2 md:col-span-2 relative">
            <label className="text-sm font-semibold text-[var(--color-text-primary)]">Email Address</label>
            <div className="relative">
              <input 
                type="email" 
                name="email"
                value={formData.email}
                disabled
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-secondary)] opacity-70 cursor-not-allowed transition-all"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified
              </div>
            </div>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1">Email cannot be changed directly. Contact support if needed.</p>
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-semibold text-[var(--color-text-primary)]">Phone Number</label>
            <input 
              type="tel" 
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-4 border-t border-[var(--color-border)]">
          <button 
            type="submit" 
            disabled={isSaving}
            className={`flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-bold text-white transition-all shadow-lg ${isSaving ? 'bg-[var(--color-primary)]/70 cursor-not-allowed' : 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] hover:shadow-xl hover:-translate-y-0.5'}`}
          >
            {isSaving ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Save Changes
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};
