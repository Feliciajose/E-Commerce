import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { Users, Package, ShoppingBag, DollarSign, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/admin/analytics');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="loading-state">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen" data-testid="admin-dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-heading font-bold text-5xl text-gray-800 mb-12" data-testid="dashboard-title">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="glass-card rounded-2xl p-6" data-testid="stat-users">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-10 h-10 text-primary" />
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-800 mb-1" data-testid="total-users">
              {analytics?.total_users || 0}
            </p>
            <p className="text-gray-600 text-sm">Total Users</p>
          </div>

          <div className="glass-card rounded-2xl p-6" data-testid="stat-products">
            <div className="flex items-center justify-between mb-4">
              <Package className="w-10 h-10 text-secondary" />
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-800 mb-1" data-testid="total-products">
              {analytics?.total_products || 0}
            </p>
            <p className="text-gray-600 text-sm">Total Products</p>
          </div>

          <div className="glass-card rounded-2xl p-6" data-testid="stat-orders">
            <div className="flex items-center justify-between mb-4">
              <ShoppingBag className="w-10 h-10 text-accent" />
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-800 mb-1" data-testid="total-orders">
              {analytics?.total_orders || 0}
            </p>
            <p className="text-gray-600 text-sm">Total Orders</p>
          </div>

          <div className="glass-card rounded-2xl p-6" data-testid="stat-revenue">
            <div className="flex items-center justify-between mb-4">
              <DollarSign className="w-10 h-10 text-primary" />
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-800 mb-1" data-testid="total-revenue">
              ${analytics?.total_revenue || 0}
            </p>
            <p className="text-gray-600 text-sm">Total Revenue</p>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-8 mb-8" data-testid="order-stats">
          <h2 className="font-heading font-bold text-2xl text-gray-800 mb-6">
            Order Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-2xl font-bold text-yellow-600 mb-1" data-testid="pending-orders">
                {analytics?.order_stats?.pending || 0}
              </p>
              <p className="text-gray-600 text-sm">Pending</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600 mb-1" data-testid="processing-orders">
                {analytics?.order_stats?.processing || 0}
              </p>
              <p className="text-gray-600 text-sm">Processing</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-600 mb-1" data-testid="shipped-orders">
                {analytics?.order_stats?.shipped || 0}
              </p>
              <p className="text-gray-600 text-sm">Shipped</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600 mb-1" data-testid="delivered-orders">
                {analytics?.order_stats?.delivered || 0}
              </p>
              <p className="text-gray-600 text-sm">Delivered</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/admin/products"
            className="glass-card rounded-2xl p-8 hover:border-primary/30 transition-all group"
            data-testid="manage-products-link"
          >
            <Package className="w-10 h-10 text-primary mb-4" />
            <h3 className="font-heading font-semibold text-xl text-gray-800 mb-2">
              Manage Products
            </h3>
            <p className="text-gray-600 text-sm">
              Add, edit, or remove products from your catalog
            </p>
          </Link>

          <Link
            to="/admin/orders"
            className="glass-card rounded-2xl p-8 hover:border-primary/30 transition-all group"
            data-testid="manage-orders-link"
          >
            <ShoppingBag className="w-10 h-10 text-secondary mb-4" />
            <h3 className="font-heading font-semibold text-xl text-gray-800 mb-2">
              Manage Orders
            </h3>
            <p className="text-gray-600 text-sm">
              View and update order status
            </p>
          </Link>

          <Link
            to="/admin/users"
            className="glass-card rounded-2xl p-8 hover:border-primary/30 transition-all group"
            data-testid="manage-users-link"
          >
            <Users className="w-10 h-10 text-accent mb-4" />
            <h3 className="font-heading font-semibold text-xl text-gray-800 mb-2">
              Manage Users
            </h3>
            <p className="text-gray-600 text-sm">
              View and manage user accounts
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}