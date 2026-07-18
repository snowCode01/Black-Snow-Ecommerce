import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, Package, Users, Activity, TrendingUp, TrendingDown, MoreHorizontal, Eye, Edit, Trash2 } from 'lucide-react';
import { analyticsService, orderService, productService } from '../../services/api';

// --- Mock Data ---
// Revenue data will be computed from orders and stored in state.

// Category distribution will be computed from products and stored in state.
const COLORS = ['#0284c7', '#0d9488', '#f97316', '#64748b']; // Matching brand theme roughly



export const DashboardOverview = () => {
  const [orders, setOrders] = useState([]);
  const [metrics, setMetrics] = useState({ totalRevenue: 0, totalOrders: 0, totalUsers: 0, totalProducts: 0 });
  const [actionMenuOpen, setActionMenuOpen] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);

  React.useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [analyticsRes, ordersRes, productsRes] = await Promise.all([
        analyticsService.getAnalytics(),
        orderService.getAllOrders(),
        productService.getProducts()
      ]);
      // Set metrics and recent orders as before
      setMetrics(analyticsRes.data);
      setOrders(ordersRes.data.slice(0, 5));

      // Assume analytics response includes a revenueData array for the chart
      setRevenueData(analyticsRes.data.revenueData || []);

      // Compute category distribution from fetched products
      const categoryCounts = {};
      (productsRes.data.products || productsRes.data).forEach(p => {
        const catName = p.category?.name || 'Uncategorized';
        categoryCounts[catName] = (categoryCounts[catName] || 0) + 1;
      });
      const catData = Object.entries(categoryCounts).map(([name, value]) => ({ name, value }));
      setCategoryData(catData);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  };

  const handleDeleteOrder = async (id) => {
    if(window.confirm('Are you sure?')) {
      try {
        await orderService.deleteOrder(id);
        setOrders(prev => prev.filter(o => o._id !== id));
      } catch (err) {
        alert('Failed to delete');
      }
    }
    setActionMenuOpen(null);
  };

  return (
    <div className="animate-fade-in-up">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[var(--color-text-primary)]">Dashboard Overview</h1>
        <p className="text-[var(--color-text-secondary)]">Welcome back, Super Admin! Here's what's happening with your store today.</p>
      </div>

      {/* 1. KPIs Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* KPI 1 */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 border-l-4 border-l-[var(--color-primary)] shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">Total Revenue</p>
              <h3 className="text-3xl font-extrabold text-[var(--color-text-primary)]">{metrics.totalRevenue.toLocaleString()} <span className="text-lg">EGP</span></h3>
            </div>
            <div className="p-3 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-xl">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="flex items-center text-green-500 font-bold bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded">
              <TrendingUp className="w-3 h-3 mr-1" />
              +0.0%
            </span>
            <span className="text-[var(--color-text-secondary)]">vs last month</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 border-l-4 border-l-blue-500 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">Total Orders</p>
              <h3 className="text-3xl font-extrabold text-[var(--color-text-primary)]">{metrics.totalOrders}</h3>
            </div>
            <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
              <Package className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="flex items-center text-green-500 font-bold bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded">
              <TrendingUp className="w-3 h-3 mr-1" />
              +0.0%
            </span>
            <span className="text-[var(--color-text-secondary)]">vs last month</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 border-l-4 border-l-[var(--color-accent)] shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">Total Customers</p>
              <h3 className="text-3xl font-extrabold text-[var(--color-text-primary)]">{metrics.totalUsers}</h3>
            </div>
            <div className="p-3 bg-[var(--color-accent)]/10 text-[var(--color-accent)] rounded-xl">
              <Users className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="flex items-center text-green-500 font-bold bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded">
              <TrendingUp className="w-3 h-3 mr-1" />
              +0.0%
            </span>
            <span className="text-[var(--color-text-secondary)]">vs last month</span>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 border-l-4 border-l-emerald-500 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">Total Products</p>
              <h3 className="text-3xl font-extrabold text-[var(--color-text-primary)]">{metrics.totalProducts}</h3>
            </div>
            <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
              <Activity className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm">
             <span className="flex items-center text-green-500 font-bold bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded">
              <TrendingUp className="w-3 h-3 mr-1" />
              +1.2%
            </span>
            <span className="text-[var(--color-text-secondary)]">vs last month</span>
          </div>
        </div>
      </div>

      {/* 2. Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Revenue Line Chart */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 lg:col-span-2 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)]">Revenue Overview (2024)</h3>
            <select className="bg-[var(--color-background)] border border-[var(--color-border)] text-sm rounded-lg px-3 py-1.5 text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
              <option>This Year</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px', color: 'var(--color-text-primary)' }}
                  itemStyle={{ color: 'var(--color-primary)', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Pie Chart */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-6">Sales by Category</h3>
          <div className="h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="var(--color-surface)"
                  strokeWidth={2}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-[var(--color-text-primary)]">4</span>
              <span className="text-xs text-[var(--color-text-secondary)] uppercase">Categories</span>
            </div>
          </div>
          {/* Legend */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            {CATEGORY_DATA.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                <span className="text-sm font-semibold text-[var(--color-text-secondary)]">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Recent Orders Table */}
      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl overflow-hidden shadow-sm min-h-[300px]">
        <div className="p-6 border-b border-[var(--color-border)] flex justify-between items-center bg-[var(--color-background)]">
          <h3 className="text-lg font-bold text-[var(--color-text-primary)]">Recent Orders</h3>
          <Link to="/admin/orders" className="text-sm font-bold text-[var(--color-primary)] hover:underline hover:text-[var(--color-primary-dark)] transition-colors">
            View All Orders &rarr;
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-[var(--color-text-secondary)]">
            <thead className="bg-[var(--color-surface)] border-b border-[var(--color-border)] text-xs uppercase font-extrabold text-[var(--color-text-primary)] tracking-wider">
              <tr>
                <th scope="col" className="px-6 py-4">Order ID</th>
                <th scope="col" className="px-6 py-4">Customer</th>
                <th scope="col" className="px-6 py-4">Date</th>
                <th scope="col" className="px-6 py-4">Total</th>
                <th scope="col" className="px-6 py-4">Status</th>
                <th scope="col" className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="bg-[var(--color-surface)] divide-y divide-[var(--color-border)]">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-[var(--color-text-secondary)]">No recent orders found.</td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order._id} className="hover:bg-[var(--color-background)] transition-colors group">
                    <td className="px-6 py-4 font-bold text-[var(--color-primary)]">{order.trackingNumber || order._id.substring(0,8)}</td>
                    <td className="px-6 py-4 font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">{order.user?.firstName} {order.user?.lastName}</td>
                    <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 font-extrabold text-[var(--color-text-primary)]">{order.totalPrice?.toLocaleString()} EGP</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold flex w-max items-center gap-1 ${
                        order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 
                        order.status === 'Shipped' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 
                        'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                      }`}>
                        {order.status === 'Delivered' && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>}
                        {order.status === 'Shipped' && <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>}
                        {order.status === 'Pending' && <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>}
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right relative">
                      <button 
                        onClick={() => setActionMenuOpen(actionMenuOpen === order._id ? null : order._id)}
                        className="p-1.5 text-[var(--color-text-secondary)] hover:bg-[var(--color-border)] rounded-md transition-colors"
                      >
                        <MoreHorizontal className="w-5 h-5 ml-auto" />
                      </button>

                      {/* Dropdown Menu */}
                      {actionMenuOpen === order._id && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setActionMenuOpen(null)}></div>
                          <div className="absolute right-8 top-10 w-40 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-xl z-20 overflow-hidden py-1 animate-fade-in-scale">
                            <Link to={`/admin/orders`} className="w-full text-left px-4 py-2 text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-background)] flex items-center gap-2">
                              <Eye className="w-4 h-4" /> View Details
                            </Link>
                            <div className="h-px bg-[var(--color-border)] my-1"></div>
                            <button 
                              onClick={() => handleDeleteOrder(order._id)}
                              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center gap-2 font-semibold"
                            >
                              <Trash2 className="w-4 h-4" /> Cancel Order
                            </button>
                          </div>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      
    </div>
  );
};
