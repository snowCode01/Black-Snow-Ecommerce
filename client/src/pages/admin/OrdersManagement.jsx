import React, { useState } from 'react';
import { Package, Truck, CheckCircle2, XCircle, Clock, MoreVertical, FileText, FileDown, Eye, Edit, Trash2 } from 'lucide-react';

import { orderService } from '../../services/api';

const STATUS_MAP = {
  'Pending': { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400' },
  'Processing': { icon: Package, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400' },
  'Shipped': { icon: Truck, color: 'text-purple-600', bg: 'bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400' },
  'Delivered': { icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400' },
  'Cancelled': { icon: XCircle, color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/30 dark:text-red-400' },
};

export const OrdersManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDropdown, setOpenDropdown] = useState(null);

  React.useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await orderService.getAllOrders();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = () => {
    const headers = ['Order ID', 'Customer', 'Date', 'Items', 'Total Amount', 'Payment Method', 'Status'];
    const rows = orders.map(o => [o.id, o.customer, o.date, o.items, o.amount, o.method, o.status]);
    
    let csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "orders.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadPDF = () => {
    // Uses browser print to PDF as a fallback if no library is installed
    window.print();
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
    } catch (error) {
      alert('Failed to update status');
    }
    setOpenDropdown(null);
  };

  const deleteOrder = async (orderId) => {
    if(window.confirm('Are you sure you want to delete this order?')) {
      try {
        await orderService.deleteOrder(orderId);
        setOrders(prev => prev.filter(o => o._id !== orderId));
      } catch (error) {
        alert('Failed to delete order');
      }
    }
    setOpenDropdown(null);
  }

  return (
    <div className="animate-fade-in-up min-h-screen print:bg-white print:text-black">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-3xl font-extrabold text-[var(--color-text-primary)]">Orders Management</h1>
          <p className="text-[var(--color-text-secondary)] mt-1">Detailed list of all customer orders.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={downloadCSV} className="px-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg text-sm font-bold text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] shadow-sm flex items-center gap-2 transition-colors">
            <FileText className="w-4 h-4" /> Export CSV
          </button>
          <button onClick={downloadPDF} className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg text-sm font-bold hover:bg-[var(--color-primary-dark)] shadow-sm flex items-center gap-2 transition-colors">
            <FileDown className="w-4 h-4" /> Export PDF
          </button>
        </div>
      </div>

      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--color-background)] border-b border-[var(--color-border)]">
                <th className="py-4 px-6 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Order ID</th>
                <th className="py-4 px-6 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Customer</th>
                <th className="py-4 px-6 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Date</th>
                <th className="py-4 px-6 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Items</th>
                <th className="py-4 px-6 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Total</th>
                <th className="py-4 px-6 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Payment</th>
                <th className="py-4 px-6 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider text-right print:hidden">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {loading ? (
                <tr><td colSpan="8" className="py-12 text-center text-[var(--color-text-secondary)]">Loading orders...</td></tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-12 text-center text-[var(--color-text-secondary)]">No orders found.</td>
                </tr>
              ) : (
                orders.map(order => {
                  const statusInfo = STATUS_MAP[order.status] || STATUS_MAP['Pending'];
                  const StatusIcon = statusInfo.icon;
                  return (
                    <tr key={order._id} className="hover:bg-[var(--color-background)] transition-colors group">
                      <td className="py-4 px-6 font-bold font-mono text-[var(--color-primary)]">{order.trackingNumber || order._id.substring(0, 8)}</td>
                      <td className="py-4 px-6 font-semibold text-[var(--color-text-primary)]">{order.user?.firstName} {order.user?.lastName}</td>
                      <td className="py-4 px-6 text-sm text-[var(--color-text-secondary)]">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="py-4 px-6 font-medium text-[var(--color-text-primary)]">{order.orderItems?.length || 0}</td>
                      <td className="py-4 px-6 font-extrabold text-[var(--color-text-primary)]">{order.totalPrice?.toLocaleString() || 0} EGP</td>
                      <td className="py-4 px-6">
                        <span className="text-[10px] font-bold uppercase px-2.5 py-1 bg-[var(--color-background)] border border-[var(--color-border)] rounded-md text-[var(--color-text-secondary)]">
                          {order.paymentMethod}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${statusInfo.bg} ${statusInfo.color}`}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right relative print:hidden">
                        <button 
                          onClick={() => setOpenDropdown(openDropdown === order._id ? null : order._id)}
                          className="p-2 text-[var(--color-text-secondary)] hover:bg-[var(--color-border)] rounded-md transition-colors"
                        >
                          <MoreVertical className="w-5 h-5" />
                        </button>
                        
                        {/* Dropdown */}
                        {openDropdown === order._id && (
                          <>
                            <div className="fixed inset-0 z-20" onClick={() => setOpenDropdown(null)}></div>
                            <div className="absolute right-8 top-12 w-48 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-xl z-30 overflow-hidden py-1 animate-fade-in-scale text-left">
                              <button className="w-full px-4 py-2 text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-background)] flex items-center gap-2">
                                <Eye className="w-4 h-4" /> View Details
                              </button>
                              
                              <div className="px-4 py-1.5 text-[10px] font-bold text-[var(--color-text-secondary)] uppercase tracking-wider mt-1 border-t border-[var(--color-border)]">Change Status</div>
                              {Object.keys(STATUS_MAP).map(s => {
                                const SIco = STATUS_MAP[s].icon;
                                return (
                                  <button 
                                    key={s}
                                    onClick={() => handleStatusChange(order._id, s)}
                                    disabled={s === order.status}
                                    className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 ${s === order.status ? 'bg-[var(--color-background)] text-[var(--color-text-secondary)] opacity-50 cursor-not-allowed' : 'hover:bg-[var(--color-background)] text-[var(--color-text-primary)]'}`}
                                  >
                                    <SIco className={`w-4 h-4 ${STATUS_MAP[s].color}`} /> {s}
                                  </button>
                                )
                              })}
                              
                              <div className="h-px bg-[var(--color-border)] my-1"></div>
                              <button 
                                onClick={() => deleteOrder(order._id)}
                                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center gap-2 font-semibold"
                              >
                                <Trash2 className="w-4 h-4" /> Delete Order
                              </button>
                            </div>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
