import React, { useState, useEffect } from 'react';

// Mock Data representing E-commerce statistics
const mockStats = {
  totalRevenue: 124500.50,
  ordersToday: 142,
  activeUsers: 890,
  topSelling: 'MacBook Pro 16"',
  growth: '+12.5%'
};

export const DashboardOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch delay
    const timer = setTimeout(() => {
      setStats(mockStats);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-background min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-primary">Admin Dashboard</h1>
          <p className="text-secondary mt-1">E-commerce Platform Overview</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Stat Card 1 */}
        <div className="card p-6 border-l-4 border-l-primary">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-secondary">Total Revenue</p>
              <h3 className="text-2xl font-bold text-primary mt-1">${stats.totalRevenue.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-primary/10 rounded-lg text-primary">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
          </div>
          <p className="text-xs text-success mt-4 font-medium flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
            {stats.growth} from last month
          </p>
        </div>

        {/* Stat Card 2 */}
        <div className="card p-6 border-l-4 border-l-secondary">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-secondary">Orders Today</p>
              <h3 className="text-2xl font-bold text-primary mt-1">{stats.ordersToday}</h3>
            </div>
            <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            </div>
          </div>
        </div>

        {/* Stat Card 3 */}
        <div className="card p-6 border-l-4 border-l-accent">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-secondary">Active Users</p>
              <h3 className="text-2xl font-bold text-primary mt-1">{stats.activeUsers}</h3>
            </div>
            <div className="p-3 bg-accent/10 rounded-lg text-accent">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            </div>
          </div>
        </div>

        {/* Stat Card 4 */}
        <div className="card p-6 border-l-4 border-l-success">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-secondary">Top Selling</p>
              <h3 className="text-lg font-bold text-primary mt-1 truncate max-w-[120px]">{stats.topSelling}</h3>
            </div>
            <div className="p-3 bg-success/10 rounded-lg text-success">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Recent Activity Table Skeleton for aesthetics */}
      <div className="card p-6">
        <h3 className="text-xl font-bold text-primary mb-4">Recent Transactions</h3>
        <div className="w-full h-10 bg-border/30 rounded mb-2"></div>
        <div className="w-full h-10 bg-border/20 rounded mb-2"></div>
        <div className="w-full h-10 bg-border/20 rounded mb-2"></div>
        <div className="w-full h-10 bg-border/20 rounded"></div>
      </div>
    </div>
  );
};
