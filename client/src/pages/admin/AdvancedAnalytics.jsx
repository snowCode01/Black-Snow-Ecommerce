import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, FunnelChart, Funnel, LabelList, PieChart, Pie, Cell } from 'recharts';
import { Calendar, TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Percent, Layers, Box } from 'lucide-react';
import { analyticsService } from '../../services/api';

const REVENUE_DATA = [
  { month: 'Jan', volume: 4000, margin: 24 }, { month: 'Feb', volume: 3000, margin: 22 },
  { month: 'Mar', volume: 5000, margin: 28 }, { month: 'Apr', volume: 2780, margin: 20 },
  { month: 'May', volume: 6890, margin: 32 }, { month: 'Jun', volume: 8390, margin: 35 },
  { month: 'Jul', volume: 9490, margin: 38 }, { month: 'Aug', volume: 11000, margin: 40 },
  { month: 'Sep', volume: 10500, margin: 39 }, { month: 'Oct', volume: 13000, margin: 42 },
];

const TOP_PRODUCTS = [
  { name: 'iPhone 15 Pro', revenue: 125000 }, { name: 'MacBook M3', revenue: 98000 },
  { name: 'Galaxy S24', revenue: 75000 }, { name: 'AirPods Pro', revenue: 45000 },
  { name: 'Sony WH-1000XM5', revenue: 32000 }, { name: 'iPad Pro', revenue: 29000 },
];

const CATEGORY_DISTRIBUTION = [
  { subject: 'Smartphones', A: 120, fullMark: 150 }, { subject: 'Laptops', A: 98, fullMark: 150 },
  { subject: 'Audio', A: 86, fullMark: 150 }, { subject: 'Wearables', A: 45, fullMark: 150 },
  { subject: 'Gaming', A: 65, fullMark: 150 }, { subject: 'Accessories', A: 110, fullMark: 150 },
];

const FUNNEL_DATA = [
  { value: 100000, name: 'Store Visitors', fill: '#3b82f6' },
  { value: 75000, name: 'Product Views', fill: '#6366f1' },
  { value: 40000, name: 'Add to Cart', fill: '#8b5cf6' },
  { value: 15000, name: 'Checkout Initiated', fill: '#ec4899' },
  { value: 5000, name: 'Successful Purchases', fill: '#10b981' }
];

const PIE_DATA = [
  { name: 'Electronics', value: 400 },
  { name: 'Accessories', value: 300 },
  { name: 'Software', value: 300 },
  { name: 'Services', value: 200 }
];
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export const AdvancedAnalytics = () => {
  const [dateRange, setDateRange] = useState('This Month');
  const [metrics, setMetrics] = useState({ totalRevenue: 0, totalOrders: 0, totalUsers: 0, totalProducts: 0 });

  React.useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const { data } = await analyticsService.getAnalytics();
        setMetrics(data);
      } catch (err) {
        console.error('Error fetching analytics:', err);
      }
    };
    fetchAnalytics();
  }, []);

  const KPICard = ({ title, value, change, isPositive, icon: Icon, prefix = '' }) => (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${isPositive ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {change}%
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-[var(--color-text-secondary)] mb-1">{title}</p>
        <h3 className="text-3xl font-black text-[var(--color-text-primary)]">{prefix}{value}</h3>
      </div>
    </div>
  );

  return (
    <div className="animate-fade-in-up">
      {/* Topbar */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)]">Advanced Analytics</h1>
          <p className="text-[var(--color-text-secondary)] mt-1">Deep dive into revenue, acquisition, and performance metrics.</p>
        </div>
        <div className="relative">
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="pl-10 pr-8 py-2.5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl text-sm font-bold text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary)] cursor-pointer appearance-none shadow-sm"
          >
            <option>Today</option>
            <option>Last 7 Days</option>
            <option>This Month</option>
            <option>Year-to-Date</option>
          </select>
          <Calendar className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-primary)]" />
        </div>
      </div>

      {/* KPI Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard title="Net Revenue" value={metrics.totalRevenue.toLocaleString()} change="0.0" isPositive={true} icon={DollarSign} prefix="EGP " />
        <KPICard title="Total Orders" value={metrics.totalOrders} change="0.0" isPositive={true} icon={ShoppingCart} prefix="" />
        <KPICard title="Total Users" value={metrics.totalUsers} change="0.0" isPositive={true} icon={Users} prefix="" />
        <KPICard title="Total Products" value={metrics.totalProducts} change="0.0" isPositive={true} icon={Box} prefix="" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Dual Axis Line Chart */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 shadow-sm lg:col-span-2">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)]">Sales Volume vs. Profit Margin</h3>
            <p className="text-sm text-[var(--color-text-secondary)]">Tracking total units sold against average margin percentage.</p>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                <YAxis yAxisId="right" orientation="right" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)', borderRadius: '12px' }} itemStyle={{ color: 'var(--color-text-primary)', fontWeight: 'bold' }} />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Area yAxisId="left" type="monotone" dataKey="volume" name="Sales Volume" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorVolume)" />
                <Line yAxisId="right" type="monotone" dataKey="margin" name="Profit Margin (%)" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Funnel Chart */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 shadow-sm">
          <div className="mb-2 text-center">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)]">Sales Funnel</h3>
            <p className="text-sm text-[var(--color-text-secondary)]">Drop-off rate from view to purchase.</p>
          </div>
          <div className="h-72 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)', borderRadius: '8px', color: 'var(--color-text-primary)' }} />
                <Funnel dataKey="value" data={FUNNEL_DATA} isAnimationActive>
                  <LabelList position="right" fill="var(--color-text-primary)" stroke="none" dataKey="name" fontSize={12} />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Radar Chart */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 shadow-sm">
          <div className="mb-2 text-center">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)]">Category Distribution</h3>
            <p className="text-sm text-[var(--color-text-secondary)]">Sales density across categories.</p>
          </div>
          <div className="h-72 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={CATEGORY_DISTRIBUTION}>
                <PolarGrid stroke="var(--color-border)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--color-text-secondary)', fontSize: 11, fontWeight: 'bold' }} />
                <Radar name="Sales" dataKey="A" stroke="#8b5cf6" strokeWidth={2} fill="#8b5cf6" fillOpacity={0.5} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)', borderRadius: '8px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 shadow-sm">
          <div className="mb-2 text-center">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)]">Product Segments</h3>
            <p className="text-sm text-[var(--color-text-secondary)]">Revenue by overarching segments.</p>
          </div>
          <div className="h-72 w-full mt-4 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)', borderRadius: '8px' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)]">Top Products</h3>
            <p className="text-sm text-[var(--color-text-secondary)]">Highest performing single SKUs.</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TOP_PRODUCTS} layout="vertical" margin={{ top: 0, right: 0, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="var(--color-border)" />
                <XAxis type="number" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `£${val/1000}k`} />
                <YAxis dataKey="name" type="category" stroke="var(--color-text-primary)" fontSize={12} fontWeight="bold" tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: 'var(--color-primary)', opacity: 0.05 }} contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)', borderRadius: '12px' }} formatter={(value) => [`£${value.toLocaleString()}`, 'Revenue']} />
                <Bar dataKey="revenue" fill="var(--color-primary)" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

    </div>
  );
};
