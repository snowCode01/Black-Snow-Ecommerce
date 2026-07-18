import React, { useState, useMemo } from 'react';
import { Search, Filter, MoreVertical, ShieldAlert, Eye, Edit, Trash2, X, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';

import { userService } from '../../services/api';

export const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [actionMenuOpen, setActionMenuOpen] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(null);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  React.useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await userService.getAllUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateAge = (dob) => {
    if (!dob) return 'N/A';
    const diff_ms = Date.now() - new Date(dob).getTime();
    const age_dt = new Date(diff_ms); 
    return Math.abs(age_dt.getUTCFullYear() - 1970);
  };

  const isUserOnline = (lastSeen) => {
    if (!lastSeen) return false;
    const diffInMinutes = (new Date() - new Date(lastSeen)) / 1000 / 60;
    return diffInMinutes < 5; // Active if seen in the last 5 minutes
  };

  const timeAgo = (date) => {
    if (!date) return 'Never';
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
  };

  const filteredUsers = useMemo(() => {
    return users.filter(u => 
      `${u.firstName} ${u.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, users]);

  const handleDelete = async (e) => {
    e.preventDefault();
    if (deleteConfirmText === 'BAN USER' && deleteModalOpen) {
      try {
        await userService.deleteUser(deleteModalOpen._id);
        alert(`User ${deleteModalOpen.firstName} has been deleted/banned.`);
        fetchUsers();
      } catch (error) {
        alert('Failed to delete user');
      } finally {
        setDeleteModalOpen(null);
        setDeleteConfirmText('');
      }
    }
  };

  return (
    <div className="animate-fade-in-up">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)]">Users Management</h1>
          <p className="text-[var(--color-text-secondary)] mt-1">Manage customer accounts, roles, and access.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2 hover:bg-[var(--color-surface)] shadow-sm">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg text-sm font-bold shadow-md hover:bg-[var(--color-primary-dark)]">
            + Add User
          </button>
        </div>
      </div>

      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-[600px]">
        {/* Toolbar */}
        <div className="p-4 border-b border-[var(--color-border)] bg-[var(--color-background)] flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <input 
              type="text" 
              placeholder="Search users by name or email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary)] text-[var(--color-text-primary)] transition-colors"
            />
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]" />
          </div>
          <div className="text-sm text-[var(--color-text-secondary)] font-medium">
            Total: {filteredUsers.length} Users
          </div>
        </div>

        {/* Data Table */}
        <div className="flex-1 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-[var(--color-background)] border-b border-[var(--color-border)]">
                <th className="py-3 px-4 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">User</th>
                <th className="py-3 px-4 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Age</th>
                <th className="py-3 px-4 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Join Date</th>
                <th className="py-3 px-4 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Orders</th>
                <th className="py-3 px-4 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {loading ? (
                <tr><td colSpan="6" className="text-center py-8">Loading users...</td></tr>
              ) : filteredUsers.map((user) => {
                const online = isUserOnline(user.lastSeen);
                return (
                <tr key={user._id} className="hover:bg-[var(--color-background)] transition-colors group relative">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center font-bold text-lg">
                          {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
                        </div>
                        {online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[var(--color-surface)] rounded-full animate-pulse"></span>}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                          {user.firstName} {user.lastName} {user.role === 'admin' && <span className="ml-1 text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded-md">Admin</span>}
                        </div>
                        <div className="text-xs text-[var(--color-text-secondary)]">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-[var(--color-text-secondary)] font-medium">N/A</td>
                  <td className="py-3 px-4 text-sm text-[var(--color-text-secondary)] font-medium">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="py-3 px-4 text-sm font-bold text-[var(--color-text-primary)]">-</td>
                  <td className="py-3 px-4">
                    {online ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Online Now
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span> Offline ({timeAgo(user.lastSeen)})
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right relative">
                    <button 
                      onClick={() => setActionMenuOpen(actionMenuOpen === user._id ? null : user._id)}
                      className="p-1.5 text-[var(--color-text-secondary)] hover:bg-[var(--color-border)] rounded-md transition-colors"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>

                    {/* Action Dropdown */}
                    {actionMenuOpen === user._id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setActionMenuOpen(null)}></div>
                        <div className="absolute right-8 top-10 w-48 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-xl z-20 overflow-hidden py-1 animate-fade-in-scale">
                          <button 
                            onClick={() => { alert('Edit Permissions mode activated'); setActionMenuOpen(null); }}
                            className="w-full text-left px-4 py-2 text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-background)] flex items-center gap-2"
                          >
                            <Edit className="w-4 h-4" /> Edit Permissions
                          </button>
                          <div className="h-px bg-[var(--color-border)] my-1"></div>
                          <button 
                            onClick={() => { setDeleteModalOpen(user); setActionMenuOpen(null); }}
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center gap-2 font-semibold"
                          >
                            <Trash2 className="w-4 h-4" /> Delete Account
                          </button>
                          <button 
                            onClick={() => { alert('IP Banned successfully'); setActionMenuOpen(null); }}
                            className="w-full text-left px-4 py-2 text-sm text-red-700 hover:bg-red-100 dark:hover:bg-red-900/20 flex items-center gap-2 font-black"
                          >
                            <AlertTriangle className="w-4 h-4" /> Ban IP Address
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              )})}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-[var(--color-border)] bg-[var(--color-background)] flex items-center justify-between">
          <span className="text-sm text-[var(--color-text-secondary)]">Showing 1 to 5 of 5 entries</span>
          <div className="flex gap-1">
            <button className="p-1.5 rounded-lg border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)] disabled:opacity-50"><ChevronLeft className="w-5 h-5"/></button>
            <button className="px-3 py-1.5 rounded-lg border border-[var(--color-primary)] bg-[var(--color-primary)] text-white text-sm font-bold">1</button>
            <button className="p-1.5 rounded-lg border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)] disabled:opacity-50"><ChevronRight className="w-5 h-5"/></button>
          </div>
        </div>
      </div>

      {/* Delete/Ban Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in-up">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl w-full max-w-md shadow-2xl overflow-hidden relative">
            <div className="absolute top-4 right-4">
              <button onClick={() => setDeleteModalOpen(null)} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 md:p-8">
              <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-6 mx-auto relative">
                <ShieldAlert className="w-8 h-8 text-red-600 dark:text-red-400 relative z-10" />
                <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-20"></div>
              </div>
              <h2 className="text-2xl font-extrabold text-center text-[var(--color-text-primary)] mb-2">Ban User</h2>
              <p className="text-center text-[var(--color-text-secondary)] text-sm mb-6">
                You are about to permanently ban <strong>{deleteModalOpen.firstName} {deleteModalOpen.lastName}</strong> ({deleteModalOpen.email}). They will lose all access. Type <strong className="text-red-500">BAN USER</strong> to confirm.
              </p>

              <form onSubmit={handleDelete} className="space-y-4">
                <input 
                  type="text" 
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="Type BAN USER"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-red-300 dark:border-red-800 text-center font-mono font-bold tracking-widest text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
                <button 
                  type="submit" 
                  disabled={deleteConfirmText !== 'BAN USER'}
                  className={`w-full py-3 rounded-xl font-bold text-white transition-all ${deleteConfirmText === 'BAN USER' ? 'bg-red-600 hover:bg-red-700 shadow-lg' : 'bg-red-400 cursor-not-allowed opacity-50'}`}
                >
                  Yes, Ban User
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
