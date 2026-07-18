import React, { useState } from 'react';
import { Key, Monitor, Smartphone, ShieldAlert, LogOut, Trash2, AlertTriangle, X } from 'lucide-react';

export const SecuritySettings = () => {
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const calculateStrength = (pass) => {
    let score = 0;
    if (pass.length > 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return score; // 0 to 4
  };

  const strength = calculateStrength(passwords.new);
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-emerald-500'];

  const handleDeleteSubmit = (e) => {
    e.preventDefault();
    if (deleteConfirmText === 'DELETE') {
      alert('Account deleted!'); // Mock action
      setShowDeleteModal(false);
    }
  };

  return (
    <div>
      <div className="p-6 border-b border-[var(--color-border)] bg-[var(--color-background)]">
        <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">Security & Password</h2>
        <p className="text-[var(--color-text-secondary)] mt-1">Manage your password, active sessions, and account status.</p>
      </div>

      <div className="p-6 md:p-8 space-y-10">
        
        {/* Password Update */}
        <section>
          <h3 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2 mb-6">
            <Key className="w-5 h-5 text-[var(--color-primary)]" /> Change Password
          </h3>
          <form className="space-y-5 max-w-xl">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[var(--color-text-primary)]">Current Password</label>
              <input 
                type="password" 
                value={passwords.current}
                onChange={(e) => setPasswords(prev => ({...prev, current: e.target.value}))}
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[var(--color-text-primary)]">New Password</label>
              <input 
                type="password" 
                value={passwords.new}
                onChange={(e) => setPasswords(prev => ({...prev, new: e.target.value}))}
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
              {/* Strength Indicator */}
              {passwords.new && (
                <div className="mt-2">
                  <div className="flex gap-1 h-1.5 w-full mb-1">
                    {[1, 2, 3, 4].map(level => (
                      <div key={level} className={`flex-1 rounded-full ${strength >= level ? strengthColors[strength] : 'bg-gray-200 dark:bg-gray-700'} transition-colors duration-300`}></div>
                    ))}
                  </div>
                  <p className={`text-xs font-bold ${strength === 0 ? 'text-red-500' : strength === 4 ? 'text-emerald-500' : 'text-gray-500'}`}>
                    {strengthLabels[strength]}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-[var(--color-text-primary)]">Confirm New Password</label>
              <input 
                type="password" 
                value={passwords.confirm}
                onChange={(e) => setPasswords(prev => ({...prev, confirm: e.target.value}))}
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
            </div>
            
            <button type="button" className="px-6 py-2.5 bg-[var(--color-primary)] text-white font-bold rounded-xl shadow-md hover:bg-[var(--color-primary-dark)] hover:-translate-y-0.5 transition-all">
              Update Password
            </button>
          </form>
        </section>

        <hr className="border-[var(--color-border)]" />

        {/* Active Sessions */}
        <section>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h3 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <Monitor className="w-5 h-5 text-[var(--color-primary)]" /> Active Sessions
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)] mt-1">Devices currently logged into your account.</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm">
              <LogOut className="w-4 h-4" /> Log out of all devices
            </button>
          </div>

          <div className="space-y-4">
            {/* Session 1 */}
            <div className="flex items-center justify-between p-4 rounded-xl border border-[var(--color-primary)] bg-[var(--color-primary)]/5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)] flex items-center justify-center">
                  <Monitor className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-[var(--color-text-primary)]">Windows PC - Chrome</p>
                  <p className="text-xs text-[var(--color-text-secondary)]">Cairo, Egypt • <span className="text-emerald-500 font-bold">Active Now</span></p>
                </div>
              </div>
            </div>
            {/* Session 2 */}
            <div className="flex items-center justify-between p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 text-[var(--color-text-secondary)] flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-[var(--color-text-primary)]">iPhone 15 - Safari</p>
                  <p className="text-xs text-[var(--color-text-secondary)]">Alexandria, Egypt • Last active 2 hours ago</p>
                </div>
              </div>
              <button className="text-[var(--color-text-secondary)] hover:text-red-500 transition-colors p-2" title="Log out device">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="border-2 border-red-500/20 rounded-2xl p-6 bg-red-50 dark:bg-red-950/10 relative overflow-hidden mt-8">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <ShieldAlert className="w-32 h-32 text-red-500" />
          </div>
          <div className="relative z-10">
            <h3 className="text-lg font-bold text-red-600 dark:text-red-400 flex items-center gap-2 mb-2">
              Danger Zone
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)] mb-6 max-w-2xl">
              Permanently delete your account and all of your content. This action is not reversible, so please continue with caution.
            </p>
            <button 
              onClick={() => setShowDeleteModal(true)}
              className="flex items-center gap-2 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg hover:shadow-red-500/30 transition-all"
            >
              <Trash2 className="w-4 h-4" /> Delete Account
            </button>
          </div>
        </section>

      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in-up">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl w-full max-w-md shadow-2xl overflow-hidden relative">
            <div className="absolute top-4 right-4">
              <button onClick={() => setShowDeleteModal(false)} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 md:p-8">
              <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-6 mx-auto">
                <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
              </div>
              <h2 className="text-2xl font-extrabold text-center text-[var(--color-text-primary)] mb-2">Delete Account</h2>
              <p className="text-center text-[var(--color-text-secondary)] text-sm mb-6">
                This will permanently delete your account and remove all data. Please type <strong className="text-red-500 select-all">DELETE</strong> to confirm.
              </p>

              <form onSubmit={handleDeleteSubmit} className="space-y-4">
                <input 
                  type="text" 
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="Type DELETE"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-red-300 dark:border-red-800 text-center font-mono font-bold tracking-widest text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
                <button 
                  type="submit" 
                  disabled={deleteConfirmText !== 'DELETE'}
                  className={`w-full py-3 rounded-xl font-bold text-white transition-all ${deleteConfirmText === 'DELETE' ? 'bg-red-600 hover:bg-red-700 shadow-lg' : 'bg-red-400 cursor-not-allowed opacity-50'}`}
                >
                  Yes, Delete My Account
                </button>
                <button 
                  type="button" 
                  onClick={() => setShowDeleteModal(false)}
                  className="w-full py-3 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] font-bold transition-colors"
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
